'use client';

import React, { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useClerkAppUser } from '@/lib/clerk-user';
import { getLocalAttemptById } from '@/lib/local-attempts';
import { getLocalExamById } from '@/lib/local-exams';
import { useIsHydrated } from '@/lib/local-store-utils';
import { ResultsReviewClient } from './ResultsReviewClient';

interface ResultsPageClientProps {
  attemptId: string;
}

export function ResultsPageClient({ attemptId }: ResultsPageClientProps) {
  const router = useRouter();
  const hydrated = useIsHydrated();
  const { isLoaded, user } = useClerkAppUser();
  const attempt = useMemo(
    () => (hydrated ? getLocalAttemptById(attemptId) : null),
    [attemptId, hydrated]
  );
  const exam = useMemo(
    () => (attempt ? getLocalExamById(attempt.examId) : null),
    [attempt]
  );

  const isAuthorized = Boolean(
    user && attempt && (attempt.userId === user.id || user.role === 'admin')
  );

  useEffect(() => {
    if (!hydrated || !isLoaded) return;
    if (!user) {
      router.replace(
        `/sign-in?redirect_url=${encodeURIComponent(`/results/${attemptId}`)}`
      );
      return;
    }
    if (!attempt || !isAuthorized || !exam) {
      router.replace('/telc');
      return;
    }
    if (attempt.status !== 'submitted' || !attempt.scoreSummary) {
      router.replace(`/attempt/${attempt.id}`);
    }
  }, [attempt, attemptId, exam, hydrated, isAuthorized, isLoaded, router, user]);

  if (
    !hydrated ||
    !isLoaded ||
    !user ||
    !attempt ||
    !isAuthorized ||
    !exam ||
    attempt.status !== 'submitted' ||
    !attempt.scoreSummary
  ) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#EEF1F5] text-sm font-semibold text-slate-600">
        Ergebnisblatt wird geladen…
      </div>
    );
  }

  return (
    <ResultsReviewClient
      key={attempt.id}
      exam={exam}
      initialAttempt={attempt}
      user={user}
    />
  );
}
