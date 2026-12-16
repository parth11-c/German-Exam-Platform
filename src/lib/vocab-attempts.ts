import { useSyncExternalStore } from 'react';
import type { ExamMode } from '@/types/exam';
import type { VocabAttemptRecord, VocabTestDefinition } from '@/types/vocab';
import {
  emitStorageEvent,
  generateLocalId,
  safeReadJson,
  safeWriteJson,
  subscribeStorageEvent,
} from './local-store-utils';
import {
  getScoreTier,
  isBetterScoreCandidate,
  type AttemptScoreDisplay,
} from './scoring';
import { evaluateVocabAnswers, getVocabTestById } from './vocab-bank';

const VOCAB_ATTEMPTS_KEY = 'telc_vocab_attempts_v1';
const VOCAB_ATTEMPTS_EVENT = 'telc-vocab-attempts-change';
const EMPTY_VOCAB_ATTEMPTS: VocabAttemptRecord[] = [];

let cachedRaw: string | undefined;
let cachedSorted: VocabAttemptRecord[] = EMPTY_VOCAB_ATTEMPTS;
const cachedByUser = new Map<string, VocabAttemptRecord[]>();

function readAllVocabAttemptsSorted(): VocabAttemptRecord[] {
  if (typeof window === 'undefined') return EMPTY_VOCAB_ATTEMPTS;
  try {
    const raw = window.localStorage.getItem(VOCAB_ATTEMPTS_KEY) ?? '';
    if (raw === cachedRaw) {
      return cachedSorted;
    }
    cachedRaw = raw;
    cachedByUser.clear();
    if (!raw) {
      cachedSorted = EMPTY_VOCAB_ATTEMPTS;
      return cachedSorted;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      cachedSorted = EMPTY_VOCAB_ATTEMPTS;
      return cachedSorted;
    }
    cachedSorted = (parsed as VocabAttemptRecord[])
      .slice()
      .sort(
        (a, b) =>
          (Date.parse(b.startedAt) || 0) - (Date.parse(a.startedAt) || 0)
      );
    return cachedSorted;
  } catch {
    return EMPTY_VOCAB_ATTEMPTS;
  }
}

function writeAllVocabAttempts(records: VocabAttemptRecord[]): boolean {
  const ok = safeWriteJson(VOCAB_ATTEMPTS_KEY, records);
  if (ok) {
    emitStorageEvent(VOCAB_ATTEMPTS_EVENT);
  }
  return ok;
}

export function listLocalUserVocabAttempts(
  userId?: string | null
): VocabAttemptRecord[] {
  if (!userId || typeof window === 'undefined') return EMPTY_VOCAB_ATTEMPTS;
  const all = readAllVocabAttemptsSorted();
  const hit = cachedByUser.get(userId);
  if (hit) return hit;
  const filtered = all.filter((a) => a.userId === userId);
  cachedByUser.set(userId, filtered);
  return filtered;
}

function subscribeVocabAttempts(callback: () => void): () => void {
  return subscribeStorageEvent(VOCAB_ATTEMPTS_EVENT, callback);
}

export function useLocalUserVocabAttempts(
  userId?: string | null
): VocabAttemptRecord[] {
  return useSyncExternalStore(
    subscribeVocabAttempts,
    () => listLocalUserVocabAttempts(userId),
    () => EMPTY_VOCAB_ATTEMPTS
  );
}

export function getLocalVocabAttemptById(
  attemptId: string
): VocabAttemptRecord | null {
  const all = readAllVocabAttemptsSorted();
  return all.find((a) => a.id === attemptId) ?? null;
}

export const VOCAB_RETAKE_STORAGE_KEY = 'telc_vocab_retake_test_id';
export const VOCAB_RETAKE_EVENT = 'telc-vocab-retake-reset';

export function clearUserInProgressVocabAttempts(userId?: string | null): void {
  if (!userId || typeof window === 'undefined') return;
  const existing = safeReadJson<VocabAttemptRecord[]>(VOCAB_ATTEMPTS_KEY, []);
  const remaining = existing.filter(
    (rec) => !(rec.userId === userId && rec.status === 'in_progress')
  );
  if (remaining.length !== existing.length) {
    writeAllVocabAttempts(remaining);
  }
}

/**
 * Prepares a clean vocabulary test retake by clearing stale in-progress
 * attempts and signaling VocabExamClient to discard any cached answers/state.
 */
export function prepareVocabRetake(
  userId: string | null | undefined,
  testId: string
): void {
  clearUserInProgressVocabAttempts(userId);
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(VOCAB_RETAKE_STORAGE_KEY, testId);
    window.dispatchEvent(
      new CustomEvent(VOCAB_RETAKE_EVENT, { detail: { testId } })
    );
  } catch {
    // Ignore storage restrictions
  }
}

/**
 * Creates a fresh vocabulary test attempt and removes any stale in-progress
 * vocabulary attempts so tests always restart cleanly without Resume prompts.
 */
export function createLocalVocabAttempt(
  userId: string,
  test: VocabTestDefinition,
  mode: ExamMode
): { attempt?: VocabAttemptRecord; error?: string } {
  const now = new Date().toISOString();
  const attempt: VocabAttemptRecord = {
    id: generateLocalId('vatt'),
    userId,
    testId: test.id,
    testTitleDe: test.titleDe,
    testTitleEn: test.titleEn,
    cefrLevel: test.cefrLevel,
    mode,
    status: 'in_progress',
    startedAt: now,
    submittedAt: null,
    answers: {},
    flaggedQuestionIds: [],
    scorePoints: null,
    maxPoints: test.questions.length,
    passThreshold: test.passThreshold,
    passed: null,
  };

  const existing = safeReadJson<VocabAttemptRecord[]>(VOCAB_ATTEMPTS_KEY, []);
  const remaining = existing.filter(
    (rec) => !(rec.userId === userId && rec.status === 'in_progress')
  );

  if (!writeAllVocabAttempts([attempt, ...remaining])) {
    return {
      error: 'Wortschatz-Test konnte nicht lokal gespeichert werden.',
    };
  }
  return { attempt };
}

export function saveLocalVocabAttemptProgress(
  attemptId: string,
  patch: {
    answers?: Record<string, string>;
    flaggedQuestionIds?: string[];
  }
): VocabAttemptRecord | null {
  const all = safeReadJson<VocabAttemptRecord[]>(VOCAB_ATTEMPTS_KEY, []);
  const idx = all.findIndex((a) => a.id === attemptId);
  if (idx === -1) return null;
  if (all[idx].status === 'submitted') return all[idx];

  const updated: VocabAttemptRecord = {
    ...all[idx],
    ...(patch.answers !== undefined ? { answers: patch.answers } : {}),
    ...(patch.flaggedQuestionIds !== undefined
      ? { flaggedQuestionIds: patch.flaggedQuestionIds }
      : {}),
  };

  const next = [...all];
  next[idx] = updated;
  writeAllVocabAttempts(next);
  return updated;
}

export function submitLocalVocabAttempt(
  attemptId: string,
  finalAnswers?: Record<string, string>,
  finalFlaggedQuestionIds?: string[]
): VocabAttemptRecord | null {
  const all = safeReadJson<VocabAttemptRecord[]>(VOCAB_ATTEMPTS_KEY, []);
  const idx = all.findIndex((a) => a.id === attemptId);
  if (idx === -1) return null;

  const current = all[idx];
  if (current.status === 'submitted') return current;

  const test = getVocabTestById(current.testId);
  if (!test) return null;

  const answers = finalAnswers ?? current.answers;
  const flaggedQuestionIds =
    finalFlaggedQuestionIds ?? current.flaggedQuestionIds;
  const evalResult = evaluateVocabAnswers(test, answers);
  const now = new Date().toISOString();

  const updated: VocabAttemptRecord = {
    ...current,
    status: 'submitted',
    submittedAt: now,
    answers,
    flaggedQuestionIds,
    scorePoints: evalResult.scorePoints,
    maxPoints: evalResult.maxPoints,
    passThreshold: test.passThreshold,
    passed: evalResult.passed,
    categoryBreakdown: evalResult.categoryBreakdown,
  };

  const next = [...all];
  next[idx] = updated;
  writeAllVocabAttempts(next);
  return updated;
}

export function getVocabAttemptDisplayScore(
  attempt: VocabAttemptRecord
): AttemptScoreDisplay | null {
  if (attempt.status !== 'submitted' || attempt.scorePoints === null) {
    return null;
  }
  return {
    points: attempt.scorePoints,
    maxPoints: attempt.maxPoints,
    passThreshold: attempt.passThreshold,
    tierInfo: getScoreTier(
      attempt.scorePoints,
      attempt.maxPoints,
      attempt.passThreshold
    ),
  };
}

export function getVocabAttemptTimestamp(attempt: VocabAttemptRecord): number {
  return Date.parse(attempt.submittedAt ?? attempt.startedAt) || 0;
}

export function getBestSubmittedVocabAttemptForTest(
  attempts: VocabAttemptRecord[],
  testId: string
): VocabAttemptRecord | null {
  let best: VocabAttemptRecord | null = null;
  let bestPoints = -1;
  let bestTs = -1;

  for (const att of attempts) {
    if (att.testId !== testId || att.status !== 'submitted') continue;
    if (att.scorePoints === null) continue;
    const ts = getVocabAttemptTimestamp(att);
    if (!best || isBetterScoreCandidate(att.scorePoints, ts, bestPoints, bestTs)) {
      best = att;
      bestPoints = att.scorePoints;
      bestTs = ts;
    }
  }
  return best;
}
