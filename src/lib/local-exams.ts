import { useSyncExternalStore } from 'react';
import { SEED_EXAMS } from './seed-data';
import { normalizeExamCategory } from './exam-categories';
import {
  emitStorageEvent,
  generateLocalId,
  safeReadJson,
  safeWriteJson,
  subscribeStorageEvent,
} from './local-store-utils';
import type {
  ExamCategory,
  ExamRecord,
  ExamSummary,
  TelcB1ExamContent,
} from '@/types/exam';

const EXAM_OVERRIDES_KEY = 'telc_local_exam_overrides_v1';
const DELETED_EXAM_IDS_KEY = 'telc_local_deleted_exam_ids_v1';
const EXAMS_EVENT = 'telc-local-exams-change';

const SEED_RECORDS: ExamRecord[] = SEED_EXAMS.map((exam, idx) => {
  const ts = new Date(Date.UTC(2026, 0, 1, 0, 0, idx + 1)).toISOString();
  return {
    id: exam.id,
    slug: exam.slug,
    title: exam.title,
    level: 'B1',
    source: exam.source ?? 'petra',
    category: normalizeExamCategory(exam.category),
    subtitle: exam.subtitle,
    description: exam.description,
    isPublished: exam.isPublished,
    createdAt: ts,
    updatedAt: '2026-01-01T00:00:00.000Z',
    content: exam.content,
  };
});

function toExamSummary(exam: ExamRecord): ExamSummary {
  return {
    id: exam.id,
    slug: exam.slug,
    title: exam.title,
    level: exam.level,
    source: exam.source ?? 'petra',
    category: normalizeExamCategory(exam.category),
    subtitle: exam.subtitle,
    description: exam.description,
    isPublished: exam.isPublished,
    createdAt: exam.createdAt,
    updatedAt: exam.updatedAt,
  };
}

const DEFAULT_PUBLISHED_SUMMARIES: ExamSummary[] = SEED_RECORDS.filter(
  (e) => e.isPublished
).map(toExamSummary);
const DEFAULT_ALL_SUMMARIES: ExamSummary[] = SEED_RECORDS.map(toExamSummary);

function getMergedExamRecords(): ExamRecord[] {
  const overrides = safeReadJson<Record<string, ExamRecord>>(EXAM_OVERRIDES_KEY, {});
  const deletedSet = new Set(safeReadJson<string[]>(DELETED_EXAM_IDS_KEY, []));
  const seedIds = new Set(SEED_RECORDS.map((s) => s.id));
  const result: ExamRecord[] = [];

  for (const seed of SEED_RECORDS) {
    if (deletedSet.has(seed.id)) continue;
    const override = overrides[seed.id];
    result.push(
      override
        ? { ...override, category: normalizeExamCategory(override.category) }
        : seed
    );
  }

  for (const custom of Object.values(overrides)) {
    if (!custom || seedIds.has(custom.id) || deletedSet.has(custom.id)) continue;
    result.push({
      ...custom,
      category: normalizeExamCategory(custom.category),
    });
  }

  return result;
}

let cachedExamsKey: string | undefined;
let cachedPublishedSnapshot: ExamSummary[] = DEFAULT_PUBLISHED_SUMMARIES;
let cachedAllSnapshot: ExamSummary[] = DEFAULT_ALL_SUMMARIES;

function refreshExamsCacheIfNeeded() {
  if (typeof window === 'undefined') return;
  try {
    const overridesRaw = window.localStorage.getItem(EXAM_OVERRIDES_KEY) ?? '';
    const deletedRaw = window.localStorage.getItem(DELETED_EXAM_IDS_KEY) ?? '';
    const cacheKey = `${overridesRaw}::${deletedRaw}`;
    if (cacheKey === cachedExamsKey) return;
    cachedExamsKey = cacheKey;
    const merged = getMergedExamRecords();
    cachedAllSnapshot = merged.map(toExamSummary);
    cachedPublishedSnapshot = merged.filter((e) => e.isPublished).map(toExamSummary);
  } catch {
    cachedAllSnapshot = DEFAULT_ALL_SUMMARIES;
    cachedPublishedSnapshot = DEFAULT_PUBLISHED_SUMMARIES;
  }
}

export function listLocalExams(includeUnpublished = false): ExamSummary[] {
  if (typeof window === 'undefined') {
    return includeUnpublished ? DEFAULT_ALL_SUMMARIES : DEFAULT_PUBLISHED_SUMMARIES;
  }
  refreshExamsCacheIfNeeded();
  return includeUnpublished ? cachedAllSnapshot : cachedPublishedSnapshot;
}

function subscribeLocalExams(callback: () => void): () => void {
  return subscribeStorageEvent(EXAMS_EVENT, callback);
}

export function useLocalExams(includeUnpublished = false): ExamSummary[] {
  return useSyncExternalStore(
    subscribeLocalExams,
    () => listLocalExams(includeUnpublished),
    () => (includeUnpublished ? DEFAULT_ALL_SUMMARIES : DEFAULT_PUBLISHED_SUMMARIES)
  );
}

export function getLocalExamById(idOrSlug: string): ExamRecord | null {
  const records =
    typeof window === 'undefined' ? SEED_RECORDS : getMergedExamRecords();
  return (
    records.find((e) => e.id === idOrSlug || e.slug === idOrSlug) ?? null
  );
}

export function createLocalExam(input: {
  title: string;
  category?: ExamCategory;
  subtitle: string;
  description: string;
  isPublished: boolean;
  content: TelcB1ExamContent;
}): { exam?: ExamRecord; error?: string } {
  const id = generateLocalId('exam');
  const baseSlug =
    input.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'telc-b1-test';
  const slug = `${baseSlug}-${id.slice(-4)}`;
  const now = new Date().toISOString();

  const created: ExamRecord = {
    id,
    slug,
    title: input.title,
    level: 'B1',
    category: normalizeExamCategory(input.category),
    subtitle: input.subtitle,
    description: input.description,
    isPublished: input.isPublished,
    createdAt: now,
    updatedAt: now,
    content: input.content,
  };

  const overrides = safeReadJson<Record<string, ExamRecord>>(EXAM_OVERRIDES_KEY, {});
  overrides[id] = created;
  if (!safeWriteJson(EXAM_OVERRIDES_KEY, overrides)) {
    return { error: 'Prüfung konnte lokal nicht gespeichert werden (Speicher voll).' };
  }

  emitStorageEvent(EXAMS_EVENT);
  return { exam: created };
}

export function updateLocalExam(
  id: string,
  input: {
    title?: string;
    category?: ExamCategory;
    subtitle?: string;
    description?: string;
    isPublished?: boolean;
    content?: TelcB1ExamContent;
  }
): { exam?: ExamRecord; error?: string } {
  const existing = getLocalExamById(id);
  if (!existing) {
    return { error: 'Prüfung nicht gefunden.' };
  }

  const updated: ExamRecord = {
    ...existing,
    title: input.title ?? existing.title,
    category: input.category
      ? normalizeExamCategory(input.category)
      : existing.category,
    subtitle: input.subtitle ?? existing.subtitle,
    description: input.description ?? existing.description,
    isPublished:
      input.isPublished !== undefined ? input.isPublished : existing.isPublished,
    updatedAt: new Date().toISOString(),
    content: input.content ?? existing.content,
  };

  const overrides = safeReadJson<Record<string, ExamRecord>>(EXAM_OVERRIDES_KEY, {});
  overrides[existing.id] = updated;
  if (!safeWriteJson(EXAM_OVERRIDES_KEY, overrides)) {
    return { error: 'Änderungen konnten lokal nicht gespeichert werden (Speicher voll).' };
  }

  emitStorageEvent(EXAMS_EVENT);
  return { exam: updated };
}

export function deleteLocalExam(id: string): boolean {
  const existing = getLocalExamById(id);
  if (!existing) return false;

  const overrides = safeReadJson<Record<string, ExamRecord>>(EXAM_OVERRIDES_KEY, {});
  if (existing.id in overrides) {
    delete overrides[existing.id];
    safeWriteJson(EXAM_OVERRIDES_KEY, overrides);
  }

  if (SEED_RECORDS.some((s) => s.id === existing.id)) {
    const deleted = safeReadJson<string[]>(DELETED_EXAM_IDS_KEY, []);
    if (!deleted.includes(existing.id)) {
      safeWriteJson(DELETED_EXAM_IDS_KEY, [...deleted, existing.id]);
    }
  }

  emitStorageEvent(EXAMS_EVENT);
  return true;
}
