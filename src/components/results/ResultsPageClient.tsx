'use client';

import React, { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import type { AttemptRecord, ScoreSummary } from '@/types/exam';
import { getCategorySpec } from '@/lib/exam-categories';
import {
  decodeCompactAnswers,
  findSyncedMarkByAttemptId,
} from '@/lib/clerk-marks-sync';
import { useClerkAppUser } from '@/lib/clerk-user';
import { getLocalAttemptById } from '@/lib/local-attempts';
import { getLocalExamById } from '@/lib/local-exams';
import { useIsHydrated } from '@/lib/local-store-utils';
import { computeTelcB1Score } from '@/lib/scoring';
import { ResultsReviewClient } from './ResultsReviewClient';

interface ResultsPageClientProps {
  attemptId: string;
}

function getGradeLabelFromSyncedMark(
  points: number,
  maxPoints: number,
  threshold: number,
  isStandalone: boolean
): ScoreSummary['gradeLabel'] {
  if (points < threshold) return 'nicht bestanden';
  if (!isStandalone) return 'vorläufig (Schriftlich bestanden)';
  const pct = maxPoints > 0 ? points / maxPoints : 0;
  if (pct >= 0.9) return 'sehr gut';
  if (pct >= 0.8) return 'gut';
  if (pct >= 0.7) return 'befriedigend';
  return 'ausreichend';
}

export function ResultsPageClient({ attemptId }: ResultsPageClientProps) {
  const router = useRouter();
  const hydrated = useIsHydrated();
  const { isLoaded, user, clerkUser } = useClerkAppUser();

  const localAttempt = useMemo(
    () => (hydrated ? getLocalAttemptById(attemptId) : null),
    [attemptId, hydrated]
  );

  const syncedEntry = useMemo(
    () =>
      !localAttempt && hydrated && isLoaded && clerkUser
        ? findSyncedMarkByAttemptId(clerkUser, attemptId)
        : null,
    [attemptId, clerkUser, hydrated, isLoaded, localAttempt]
  );

  const exam = useMemo(() => {
    const targetExamId = localAttempt?.examId ?? syncedEntry?.examId;
    return targetExamId ? getLocalExamById(targetExamId) : null;
  }, [localAttempt, syncedEntry]);

  const resolvedAttempt: AttemptRecord | null = useMemo(() => {
    if (localAttempt) return localAttempt;
    if (!syncedEntry || !exam || !user) return null;

    const { mark } = syncedEntry;
    const decodedAnswers = decodeCompactAnswers(mark.k, exam.category);
    const hasSyncedAnswers = Boolean(mark.k);
    const spec = getCategorySpec(exam.category);
    const baseSummary = computeTelcB1Score(
      exam.content,
      decodedAnswers,
      '',
      null,
      null,
      exam.category
    );

    const scoreSummary: ScoreSummary = hasSyncedAnswers
      ? baseSummary
      : {
          ...baseSummary,
          ...(exam.category === 'writing'
            ? { schriftlicherAusdruckPoints: mark.p }
            : {}),
          focusTotalPoints: mark.p,
          focusMaxPoints: mark.m,
          focusPassThreshold: mark.t,
          writtenTotalPoints: mark.p,
          writtenPassed: mark.p >= mark.t,
          overallPassed: mark.p >= mark.t,
          gradeLabel: getGradeLabelFromSyncedMark(
            mark.p,
            mark.m,
            mark.t,
            exam.category !== 'mock'
          ),
        };

    return {
      id: mark.a,
      userId: user.id,
      examId: exam.id,
      examTitle: exam.title,
      examCategory: exam.category,
      mode: mark.d,
      status: 'submitted',
      currentModule: spec.initialModule,
      moduleTimers: { ...spec.timers },
      answers: decodedAnswers,
      flagged: [],
      strikethroughs: {},
      highlights: [],
      notesText: '',
      writingText: '',
      audioPlayCounts: {},
      writingRubric: null,
      oralScore: null,
      scoreSummary,
      startedAt: mark.s,
      submittedAt: mark.s,
      updatedAt: mark.s,
    };
  }, [exam, localAttempt, syncedEntry, user]);

  const hasUserAnswers = Boolean(localAttempt) || Boolean(syncedEntry?.mark.k);
  const isSyncedFallback = Boolean(!localAttempt && resolvedAttempt);

  const isAuthorized = Boolean(
    user &&
      resolvedAttempt &&
      (resolvedAttempt.userId === user.id || user.role === 'admin')
  );

  useEffect(() => {
    if (!hydrated || !isLoaded) return;
    if (!user) {
      router.replace(
        `/sign-in?redirect_url=${encodeURIComponent(`/results/${attemptId}`)}`
      );
      return;
    }
    if (!resolvedAttempt || !isAuthorized || !exam) {
      router.replace('/telc');
      return;
    }
    if (resolvedAttempt.status !== 'submitted' || !resolvedAttempt.scoreSummary) {
      router.replace(`/attempt/${resolvedAttempt.id}`);
    }
  }, [
    attemptId,
    exam,
    hydrated,
    isAuthorized,
    isLoaded,
    resolvedAttempt,
    router,
    user,
  ]);

  if (
    !hydrated ||
    !isLoaded ||
    !user ||
    !resolvedAttempt ||
    !isAuthorized ||
    !exam ||
    resolvedAttempt.status !== 'submitted' ||
    !resolvedAttempt.scoreSummary
  ) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#EEF1F5] text-sm font-semibold text-slate-600">
        Ergebnisblatt wird geladen…
      </div>
    );
  }

  return (
    <ResultsReviewClient
      key={resolvedAttempt.id}
      exam={exam}
      initialAttempt={resolvedAttempt}
      user={user}
      isSyncedFallback={isSyncedFallback}
      hasUserAnswers={hasUserAnswers}
    />
  );
}
