'use client';

import type {
  AttemptRecord,
  ExamCategory,
  ExamMode,
} from '@/types/exam';
import type { ClerkUserResource } from './clerk-user';
import {
  getAttemptDisplayScore,
  getScoreTier,
  type AttemptScoreDisplay,
} from './scoring';
import { normalizeExamCategory } from './exam-categories';
import {
  listLocalUserAttempts,
  reassignLocalAttemptsUser,
} from './local-attempts';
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
}

const LEGACY_USERS_KEY = 'telc_local_users_v1';
const MAX_METADATA_BYTES = 6500;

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
      };
    }
  }
  return out;
}

export function getDisplayScoreFromSyncedMark(
  mark: CompactSyncedMark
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
  return {
    a: attempt.id,
    c: cat,
    p: disp.points,
    m: disp.maxPoints,
    t: disp.passThreshold,
    s: attempt.submittedAt ?? attempt.updatedAt ?? attempt.startedAt,
    d: attempt.mode,
  };
}

function pruneMarksToSizeLimit(
  baseUnsafeMeta: Record<string, unknown>,
  marks: Record<string, CompactSyncedMark>
): Record<string, CompactSyncedMark> {
  const entries = Object.entries(marks).sort(
    ([, a], [, b]) => (Date.parse(b.s) || 0) - (Date.parse(a.s) || 0)
  );
  const next: Record<string, CompactSyncedMark> = {};
  for (const [examId, mark] of entries) {
    next[examId] = mark;
    const payloadSize = new TextEncoder().encode(
      JSON.stringify({ ...baseUnsafeMeta, telcMarks: next })
    ).length;
    if (payloadSize > MAX_METADATA_BYTES) {
      delete next[examId];
      break;
    }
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
    if (!prev || prev.a === compact.a || nextTs >= prevTs) {
      if (
        !prev ||
        prev.a !== compact.a ||
        prev.p !== compact.p ||
        prev.m !== compact.m ||
        prev.t !== compact.t ||
        prev.s !== compact.s
      ) {
        currentMarks[att.examId] = compact;
        dirty = true;
      }
    }
  }

  if (!dirty) return;

  const safeMarks = pruneMarksToSizeLimit(existingUnsafe, currentMarks);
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
}
