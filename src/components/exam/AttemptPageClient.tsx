'use client';

import React, { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useClerkAppUser } from '@/lib/clerk-user';
import { getLocalAttemptById } from '@/lib/local-attempts';
import { getLocalExamById } from '@/lib/local-exams';
import { useIsHydrated } from '@/lib/local-store-utils';
import { TelcExamShell } from './TelcExamShell';

interface AttemptPageClientProps {
  attemptId: string;
}

export function AttemptPageClient({ attemptId }: AttemptPageClientProps) {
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
        `/sign-in?redirect_url=${encodeURIComponent(`/attempt/${attemptId}`)}`
      );
      return;
    }
    if (!attempt || !isAuthorized || !exam) {
      router.replace('/telc');
      return;
    }
    if (attempt.status === 'submitted') {
      router.replace(`/results/${attempt.id}`);
    }
  }, [attempt, attemptId, exam, hydrated, isAuthorized, isLoaded, router, user]);

  if (
    !hydrated ||
    !isLoaded ||
    !user ||
    !attempt ||
    !isAuthorized ||
    !exam ||
    attempt.status === 'submitted'
  ) {
    return (
      <div className="flex h-dvh items-center justify-center bg-[#182230] text-sm font-semibold text-white">
        DIGItelc 2.0 Prüfungsoberfläche wird geladen…
      </div>
    );
  }

  return (
    <TelcExamShell
      key={attempt.id}
      exam={exam}
      initialAttempt={attempt}
      user={user}
    />
  );
}
