'use client';

import type {
  AttemptRecord,
  ExamCategory,
  ExamMode,
} from '@/types/exam';
import type { VocabAttemptRecord, VocabTestDefinition } from '@/types/vocab';
import type { ClerkUserResource } from './clerk-user';
import {
  getAttemptDisplayScore,
  getScoreTier,
  isBetterScoreCandidate,
  type AttemptScoreDisplay,
} from './scoring';
import { getCategorySpec, normalizeExamCategory } from './exam-categories';
import {
  listLocalUserAttempts,
  reassignLocalAttemptsUser,
} from './local-attempts';
import {
  getVocabAttemptDisplayScore,
  listLocalUserVocabAttempts,
} from './vocab-attempts';
import { getVocabTestById } from './vocab-bank';
import { safeReadJson } from './local-store-utils';

/**
 * Compact mark summary stored in Clerk `user.unsafeMetadata.telcMarks`.
 * Short keys keep 40+ exam marks comfortably under Clerk's 8 KB metadata limit.
 */
export interface CompactSyncedMark {
  a: string; // attemptId
  c: ExamCategory; // category
  p: number; // points earned
  m: number; // maxPoints
  t: number; // passThreshold
  s: string; // submittedAt ISO
  d: ExamMode; // mode
  /** Compact 1-char-per-item answer choices for items in category range ('-' = blank). */
  k?: string;
}

/**
 * Compact mark summary stored in Clerk `user.unsafeMetadata.vocabMarks`.
 */
export interface CompactSyncedVocabMark {
  a: string; // attemptId
  p: number; // scorePoints
  m: number; // maxPoints
  t: number; // passThreshold
  s: string; // submittedAt ISO
  d: ExamMode; // mode
  /** Compact 1-char-per-question choices ordered by test.questions ('-' = blank). */
  k?: string;
}

const LEGACY_USERS_KEY = 'telc_local_users_v1';
const MAX_METADATA_BYTES = 6500;

function getCategoryItemRange(category: ExamCategory): [number, number] | null {
  if (category === 'lesen') return [1, 20];
  if (category === 'grammar') return [21, 40];
  if (category === 'listening') return [41, 60];
  if (category === 'writing') return null;
  return [1, 60];
}

export function encodeCompactAnswers(
  answers: Record<string, string>,
  category: ExamCategory
): string | undefined {
  const range = getCategoryItemRange(category);
  if (!range) return undefined;
  const [start, end] = range;
  let out = '';
  let hasAny = false;
  for (let n = start; n <= end; n++) {
    const raw = (answers[String(n)] ?? '').trim().toLowerCase();
    if (/^[a-z0-9]$/.test(raw)) {
      out += raw;
      hasAny = true;
    } else {
      out += '-';
    }
  }
  return hasAny ? out : undefined;
}

export function decodeCompactAnswers(
  encoded: string | undefined,
  category: ExamCategory
): Record<string, string> {
  const out: Record<string, string> = {};
  if (!encoded || typeof encoded !== 'string') return out;
  const range = getCategoryItemRange(category);
  if (!range) return out;
  const [start, end] = range;
  const spec = getCategorySpec(category);
  const maxLen = Math.min(encoded.length, end - start + 1);
  if (maxLen <= 0 || spec.parts.length === 0) return out;
  for (let i = 0; i < maxLen; i++) {
    const ch = encoded[i];
    if (ch && ch !== '-') {
      out[String(start + i)] = ch.toLowerCase();
    }
  }
  return out;
}

function isCompactMark(value: unknown): value is CompactSyncedMark {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.a === 'string' &&
    typeof v.p === 'number' &&
    typeof v.m === 'number' &&
    typeof v.t === 'number' &&
    typeof v.s === 'string'
  );
}

export function readSyncedMarksFromClerk(
  clerkUser: ClerkUserResource | null | undefined
): Record<string, CompactSyncedMark> {
  if (!clerkUser) return {};
  const unsafe = clerkUser.unsafeMetadata as Record<string, unknown> | undefined;
  const raw = unsafe?.telcMarks;
  if (!raw || typeof raw !== 'object') return {};

  const out: Record<string, CompactSyncedMark> = {};
  for (const [examId, val] of Object.entries(raw as Record<string, unknown>)) {
    if (isCompactMark(val)) {
      out[examId] = {
        ...val,
        c: normalizeExamCategory(val.c),
        d: val.d === 'practice' ? 'practice' : 'strict',
        k: typeof val.k === 'string' ? val.k : undefined,
      };
    }
  }
  return out;
}

export function readSyncedVocabMarksFromClerk(
  clerkUser: ClerkUserResource | null | undefined
): Record<string, CompactSyncedVocabMark> {
  if (!clerkUser) return {};
  const unsafe = clerkUser.unsafeMetadata as Record<string, unknown> | undefined;
  const raw = unsafe?.vocabMarks;
  if (!raw || typeof raw !== 'object') return {};

  const out: Record<string, CompactSyncedVocabMark> = {};
  for (const [testId, val] of Object.entries(raw as Record<string, unknown>)) {
    if (isCompactMark(val)) {
      out[testId] = {
        a: val.a,
        p: val.p,
        m: val.m,
        t: val.t,
        s: val.s,
        d: val.d === 'practice' ? 'practice' : 'strict',
        k: typeof val.k === 'string' ? val.k : undefined,
      };
    }
  }
  return out;
}

export function encodeCompactVocabAnswers(
  answers: Record<string, string>,
  test: VocabTestDefinition
): string | undefined {
  let out = '';
  let hasAny = false;
  for (const q of test.questions) {
    const raw = (answers[q.id] ?? '').trim().toLowerCase();
    if (/^[a-d]$/.test(raw)) {
      out += raw;
      hasAny = true;
    } else {
      out += '-';
    }
  }
  return hasAny ? out : undefined;
}

export function decodeCompactVocabAnswers(
  encoded: string | undefined,
  test: VocabTestDefinition
): Record<string, string> {
  const out: Record<string, string> = {};
  if (!encoded || typeof encoded !== 'string') return out;
  const maxLen = Math.min(encoded.length, test.questions.length);
  for (let i = 0; i < maxLen; i++) {
    const ch = encoded[i];
    if (ch && ch !== '-') {
      out[test.questions[i].id] = ch.toLowerCase();
    }
  }
  return out;
}

export function findSyncedMarkByAttemptId(
  clerkUser: ClerkUserResource | null | undefined,
  attemptId: string
): { examId: string; mark: CompactSyncedMark } | null {
  const marks = readSyncedMarksFromClerk(clerkUser);
  for (const [examId, mark] of Object.entries(marks)) {
    if (mark.a === attemptId) {
      return { examId, mark };
    }
  }
  return null;
}

export function findSyncedVocabMarkByAttemptId(
  clerkUser: ClerkUserResource | null | undefined,
  attemptId: string
): { testId: string; mark: CompactSyncedVocabMark } | null {
  const marks = readSyncedVocabMarksFromClerk(clerkUser);
  for (const [testId, mark] of Object.entries(marks)) {
    if (mark.a === attemptId) {
      return { testId, mark };
    }
  }
  return null;
}

export function getDisplayScoreFromSyncedMark(
  mark: Pick<CompactSyncedMark, 'p' | 'm' | 't'>
): AttemptScoreDisplay {
  return {
    points: mark.p,
    maxPoints: mark.m,
    passThreshold: mark.t,
    tierInfo: getScoreTier(mark.p, mark.m, mark.t),
  };
}

function buildCompactMark(attempt: AttemptRecord): CompactSyncedMark | null {
  if (attempt.status !== 'submitted' || !attempt.scoreSummary) return null;
  const cat = normalizeExamCategory(
    attempt.examCategory ?? attempt.scoreSummary.category
  );
  const disp = getAttemptDisplayScore(attempt, cat);
  if (!disp) return null;
  const encodedAnswers = encodeCompactAnswers(attempt.answers, cat);
  return {
    a: attempt.id,
    c: cat,
    p: disp.points,
    m: disp.maxPoints,
    t: disp.passThreshold,
    s: attempt.submittedAt ?? attempt.updatedAt ?? attempt.startedAt,
    d: attempt.mode,
    ...(encodedAnswers ? { k: encodedAnswers } : {}),
  };
}

function buildCompactVocabMark(
  attempt: VocabAttemptRecord
): CompactSyncedVocabMark | null {
  if (attempt.status !== 'submitted') return null;
  const disp = getVocabAttemptDisplayScore(attempt);
  const test = getVocabTestById(attempt.testId);
  if (!disp || !test) return null;
  const encodedAnswers = encodeCompactVocabAnswers(attempt.answers, test);
  return {
    a: attempt.id,
    p: disp.points,
    m: disp.maxPoints,
    t: disp.passThreshold,
    s: attempt.submittedAt ?? attempt.startedAt,
    d: attempt.mode,
    ...(encodedAnswers ? { k: encodedAnswers } : {}),
  };
}

function measureUnsafeMetaBytes(meta: Record<string, unknown>): number {
  return new TextEncoder().encode(JSON.stringify(meta)).length;
}

function pruneMapFieldToSizeLimit<T extends { s: string; k?: string }>(
  baseUnsafeMeta: Record<string, unknown>,
  fieldKey: 'telcMarks' | 'vocabMarks',
  marks: Record<string, T>
): Record<string, T> {
  const next: Record<string, T> = { ...marks };
  const stripKeysDesc = Object.keys(next).sort(
    (a, b) => (Date.parse(next[a].s) || 0) - (Date.parse(next[b].s) || 0)
  );

  // First drop optional compact answers (`k`) from oldest entries before dropping scores
  for (const id of stripKeysDesc) {
    if (
      measureUnsafeMetaBytes({ ...baseUnsafeMeta, [fieldKey]: next }) <=
      MAX_METADATA_BYTES
    ) {
      return next;
    }
    if (next[id].k !== undefined) {
      const copy = { ...next[id] };
      delete copy.k;
      next[id] = copy;
    }
  }

  for (const id of stripKeysDesc) {
    if (
      measureUnsafeMetaBytes({ ...baseUnsafeMeta, [fieldKey]: next }) <=
      MAX_METADATA_BYTES
    ) {
      return next;
    }
    delete next[id];
  }

  return next;
}

/**
 * Sync one or more submitted attempts to Clerk `unsafeMetadata.telcMarks`
 * so marks stay synced across devices on Vercel without a database server.
 */
export async function syncAttemptMarksToClerk(
  clerkUser: ClerkUserResource | null | undefined,
  attempts: AttemptRecord[]
): Promise<void> {
  if (!clerkUser || attempts.length === 0) return;

  const existingUnsafe = {
    ...((clerkUser.unsafeMetadata as Record<string, unknown> | undefined) ?? {}),
  };
  const currentMarks = readSyncedMarksFromClerk(clerkUser);
  let dirty = false;

  for (const att of attempts) {
    const compact = buildCompactMark(att);
    if (!compact) continue;
    const prev = currentMarks[att.examId];
    const prevTs = prev ? Date.parse(prev.s) || 0 : -1;
    const nextTs = Date.parse(compact.s) || 0;
    const shouldReplace =
      !prev ||
      prev.a === compact.a ||
      isBetterScoreCandidate(compact.p, nextTs, prev.p, prevTs);

    if (shouldReplace) {
      if (
        !prev ||
        prev.a !== compact.a ||
        prev.p !== compact.p ||
        prev.m !== compact.m ||
        prev.t !== compact.t ||
        prev.s !== compact.s ||
        prev.k !== compact.k
      ) {
        currentMarks[att.examId] = compact;
        dirty = true;
      }
    }
  }

  if (!dirty) return;

  const safeMarks = pruneMapFieldToSizeLimit(
    existingUnsafe,
    'telcMarks',
    currentMarks
  );
  try {
    await clerkUser.update({
      unsafeMetadata: {
        ...existingUnsafe,
        telcMarks: safeMarks,
      },
    });
  } catch {
    // Keep local device storage intact even if offline or rate-limited
  }
}

export async function syncAttemptMarkToClerk(
  clerkUser: ClerkUserResource | null | undefined,
  attempt: AttemptRecord
): Promise<void> {
  return syncAttemptMarksToClerk(clerkUser, [attempt]);
}

export async function syncVocabMarksToClerk(
  clerkUser: ClerkUserResource | null | undefined,
  attempts: VocabAttemptRecord[]
): Promise<void> {
  if (!clerkUser || attempts.length === 0) return;

  const existingUnsafe = {
    ...((clerkUser.unsafeMetadata as Record<string, unknown> | undefined) ?? {}),
  };
  const currentVocab = readSyncedVocabMarksFromClerk(clerkUser);
  let dirty = false;

  for (const att of attempts) {
    const compact = buildCompactVocabMark(att);
    if (!compact) continue;
    const prev = currentVocab[att.testId];
    const prevTs = prev ? Date.parse(prev.s) || 0 : -1;
    const nextTs = Date.parse(compact.s) || 0;
    const shouldReplace =
      !prev ||
      prev.a === compact.a ||
      isBetterScoreCandidate(compact.p, nextTs, prev.p, prevTs);

    if (shouldReplace) {
      if (
        !prev ||
        prev.a !== compact.a ||
        prev.p !== compact.p ||
        prev.m !== compact.m ||
        prev.t !== compact.t ||
        prev.s !== compact.s ||
        prev.k !== compact.k
      ) {
        currentVocab[att.testId] = compact;
        dirty = true;
      }
    }
  }

  if (!dirty) return;

  const safeVocab = pruneMapFieldToSizeLimit(
    existingUnsafe,
    'vocabMarks',
    currentVocab
  );
  try {
    await clerkUser.update({
      unsafeMetadata: {
        ...existingUnsafe,
        vocabMarks: safeVocab,
      },
    });
  } catch {
    // Keep local device storage intact even if offline or rate-limited
  }
}

export async function syncVocabMarkToClerk(
  clerkUser: ClerkUserResource | null | undefined,
  attempt: VocabAttemptRecord
): Promise<void> {
  return syncVocabMarksToClerk(clerkUser, [attempt]);
}

/**
 * On first Clerk sign-in on a device, re-assign any pre-Clerk local attempts
 * matching the signed-in user's email and push unsynced marks to Clerk metadata.
 */
export async function migrateAndSyncLocalMarksForClerkUser(
  clerkUser: ClerkUserResource | null | undefined
): Promise<void> {
  if (!clerkUser || typeof window === 'undefined') return;

  const email = (
    clerkUser.primaryEmailAddress?.emailAddress ??
    clerkUser.emailAddresses[0]?.emailAddress ??
    ''
  )
    .trim()
    .toLowerCase();

  if (email) {
    const legacyUsers = safeReadJson<Array<{ id?: string; email?: string }>>(
      LEGACY_USERS_KEY,
      []
    );
    for (const legacy of legacyUsers) {
      if (
        typeof legacy?.id === 'string' &&
        typeof legacy?.email === 'string' &&
        legacy.email.trim().toLowerCase() === email
      ) {
        reassignLocalAttemptsUser(legacy.id, clerkUser.id);
      }
    }
  }

  const localSubmitted = listLocalUserAttempts(clerkUser.id).filter(
    (a) => a.status === 'submitted' && Boolean(a.scoreSummary)
  );
  if (localSubmitted.length > 0) {
    await syncAttemptMarksToClerk(clerkUser, localSubmitted);
  }

  const localSubmittedVocab = listLocalUserVocabAttempts(clerkUser.id).filter(
    (a) => a.status === 'submitted' && a.scorePoints !== null
  );
  if (localSubmittedVocab.length > 0) {
    await syncVocabMarksToClerk(clerkUser, localSubmittedVocab);
  }
}
