import { useSyncExternalStore } from 'react';
import { getCategorySpec } from './exam-categories';
import { computeTelcB1Score } from './scoring';
import {
  emitStorageEvent,
  generateLocalId,
  safeReadJson,
  safeWriteJson,
  subscribeStorageEvent,
} from './local-store-utils';
import type {
  AttemptRecord,
  ExamMode,
  ExamModuleId,
  ExamRecord,
  HighlightSpan,
  ModuleTimers,
  OralScoreInput,
  WritingRubric,
} from '@/types/exam';

const ATTEMPTS_KEY = 'telc_local_attempts_v1';
const ATTEMPTS_EVENT = 'telc-local-attempts-change';
const EMPTY_ATTEMPTS: AttemptRecord[] = [];

let cachedAttemptsRaw: string | undefined;
let cachedSortedAttempts: AttemptRecord[] = EMPTY_ATTEMPTS;
const cachedByUser = new Map<string, AttemptRecord[]>();

function readAllAttemptsSorted(): AttemptRecord[] {
  if (typeof window === 'undefined') return EMPTY_ATTEMPTS;
  try {
    const raw = window.localStorage.getItem(ATTEMPTS_KEY) ?? '';
    if (raw === cachedAttemptsRaw) {
      return cachedSortedAttempts;
    }
    cachedAttemptsRaw = raw;
    cachedByUser.clear();
    if (!raw) {
      cachedSortedAttempts = EMPTY_ATTEMPTS;
      return cachedSortedAttempts;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      cachedSortedAttempts = EMPTY_ATTEMPTS;
      return cachedSortedAttempts;
    }
    cachedSortedAttempts = (parsed as AttemptRecord[])
      .slice()
      .sort(
        (a, b) =>
          (Date.parse(b.startedAt) || 0) - (Date.parse(a.startedAt) || 0)
      );
    return cachedSortedAttempts;
  } catch {
    return EMPTY_ATTEMPTS;
  }
}

function writeAllAttempts(attempts: AttemptRecord[]): boolean {
  const ok = safeWriteJson(ATTEMPTS_KEY, attempts);
  if (ok) {
    emitStorageEvent(ATTEMPTS_EVENT);
  }
  return ok;
}

export function listLocalUserAttempts(userId?: string | null): AttemptRecord[] {
  if (!userId || typeof window === 'undefined') return EMPTY_ATTEMPTS;
  const all = readAllAttemptsSorted();
  const cached = cachedByUser.get(userId);
  if (cached) return cached;
  const filtered = all.filter((a) => a.userId === userId);
  cachedByUser.set(userId, filtered);
  return filtered;
}

function subscribeLocalAttempts(callback: () => void): () => void {
  return subscribeStorageEvent(ATTEMPTS_EVENT, callback);
}

export function useLocalUserAttempts(userId?: string | null): AttemptRecord[] {
  return useSyncExternalStore(
    subscribeLocalAttempts,
    () => listLocalUserAttempts(userId),
    () => EMPTY_ATTEMPTS
  );
}

export function getLocalAttemptById(attemptId: string): AttemptRecord | null {
  const all = readAllAttemptsSorted();
  return all.find((a) => a.id === attemptId) ?? null;
}

export function createLocalAttempt(
  userId: string,
  exam: ExamRecord,
  mode: ExamMode
): { attempt?: AttemptRecord; error?: string } {
  const spec = getCategorySpec(exam.category);
  const now = new Date().toISOString();
  const attempt: AttemptRecord = {
    id: generateLocalId('att'),
    userId,
    examId: exam.id,
    examTitle: exam.title,
    examCategory: exam.category,
    mode,
    status: 'in_progress',
    currentModule: spec.initialModule,
    moduleTimers: { ...spec.timers },
    answers: {},
    flagged: [],
    strikethroughs: {},
    highlights: [],
    notesText: '',
    writingText: '',
    audioPlayCounts: {},
    writingRubric: null,
    oralScore: null,
    scoreSummary: null,
    startedAt: now,
    submittedAt: null,
    updatedAt: now,
  };

  const all = safeReadJson<AttemptRecord[]>(ATTEMPTS_KEY, []);
  const remaining: AttemptRecord[] = [];
  for (const existing of all) {
    if (existing.userId === userId && existing.status === 'in_progress') {
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.removeItem(`telc_attempt_draft_${existing.id}`);
        } catch {
          // Ignore storage restrictions
        }
      }
      continue;
    }
    remaining.push(existing);
  }

  if (!writeAllAttempts([attempt, ...remaining])) {
    return {
      error: 'Prüfungsversuch konnte auf dem Gerät nicht gespeichert werden.',
    };
  }
  return { attempt };
}

export function saveLocalAttemptProgress(
  attemptId: string,
  patch: Partial<{
    currentModule: ExamModuleId;
    moduleTimers: ModuleTimers;
    answers: Record<string, string>;
    flagged: number[];
    strikethroughs: Record<string, string[]>;
    highlights: HighlightSpan[];
    notesText: string;
    writingText: string;
    audioPlayCounts: Record<string, number>;
  }>
): { attempt?: AttemptRecord; error?: string } {
  const all = safeReadJson<AttemptRecord[]>(ATTEMPTS_KEY, []);
  const idx = all.findIndex((a) => a.id === attemptId);
  if (idx < 0) {
    return { error: 'Versuch nicht gefunden.' };
  }
  const existing = all[idx];
  if (existing.status === 'submitted') {
    return { attempt: existing };
  }

  const updated: AttemptRecord = {
    ...existing,
    currentModule: patch.currentModule ?? existing.currentModule,
    moduleTimers: patch.moduleTimers ?? existing.moduleTimers,
    answers: patch.answers ?? existing.answers,
    flagged: patch.flagged ?? existing.flagged,
    strikethroughs: patch.strikethroughs ?? existing.strikethroughs,
    highlights: patch.highlights ?? existing.highlights,
    notesText: patch.notesText ?? existing.notesText,
    writingText: patch.writingText ?? existing.writingText,
    audioPlayCounts: patch.audioPlayCounts ?? existing.audioPlayCounts,
    updatedAt: new Date().toISOString(),
  };

  const next = [...all];
  next[idx] = updated;
  if (!writeAllAttempts(next)) {
    return { error: 'Speichern auf dem Gerät fehlgeschlagen (Speicher voll).' };
  }
  return { attempt: updated };
}

export function submitLocalAttempt(
  attemptId: string,
  exam: ExamRecord
): { attempt?: AttemptRecord; error?: string } {
  const all = safeReadJson<AttemptRecord[]>(ATTEMPTS_KEY, []);
  const idx = all.findIndex((a) => a.id === attemptId);
  if (idx < 0) {
    return { error: 'Versuch nicht gefunden.' };
  }
  const existing = all[idx];
  const summary = computeTelcB1Score(
    exam.content,
    existing.answers,
    existing.writingText,
    existing.writingRubric,
    existing.oralScore,
    exam.category
  );

  const now = new Date().toISOString();
  const updated: AttemptRecord = {
    ...existing,
    status: 'submitted',
    writingRubric: existing.writingRubric ?? summary.writingAnalysis.suggestedRubric,
    scoreSummary: summary,
    submittedAt: existing.submittedAt ?? now,
    updatedAt: now,
  };

  const next = [...all];
  next[idx] = updated;
  if (!writeAllAttempts(next)) {
    return { error: 'Ergebnis konnte auf dem Gerät nicht gespeichert werden.' };
  }
  return { attempt: updated };
}

export function updateLocalAttemptEvaluation(
  attemptId: string,
  exam: ExamRecord,
  writingRubric: WritingRubric | null,
  oralScore: OralScoreInput | null
): { attempt?: AttemptRecord; error?: string } {
  const all = safeReadJson<AttemptRecord[]>(ATTEMPTS_KEY, []);
  const idx = all.findIndex((a) => a.id === attemptId);
  if (idx < 0) {
    return { error: 'Versuch nicht gefunden.' };
  }
  const existing = all[idx];
  const nextRubric = writingRubric ?? existing.writingRubric;
  const nextOral = oralScore !== undefined ? oralScore : existing.oralScore;

  const summary = computeTelcB1Score(
    exam.content,
    existing.answers,
    existing.writingText,
    nextRubric,
    nextOral,
    exam.category
  );

  const updated: AttemptRecord = {
    ...existing,
    writingRubric: nextRubric,
    oralScore: nextOral,
    scoreSummary: summary,
    updatedAt: new Date().toISOString(),
  };

  const next = [...all];
  next[idx] = updated;
  if (!writeAllAttempts(next)) {
    return { error: 'Bewertung konnte lokal nicht gespeichert werden.' };
  }
  return { attempt: updated };
}

/**
 * Reassign locally stored attempts from a legacy local-auth user ID to a Clerk user ID.
 */
export function reassignLocalAttemptsUser(
  fromUserId: string,
  toUserId: string
): number {
  if (!fromUserId || !toUserId || fromUserId === toUserId) return 0;
  const all = safeReadJson<AttemptRecord[]>(ATTEMPTS_KEY, []);
  let changed = 0;
  const next = all.map((att) => {
    if (att.userId !== fromUserId) return att;
    changed += 1;
    return { ...att, userId: toUserId };
  });
  if (changed > 0) {
    writeAllAttempts(next);
  }
  return changed;
}
