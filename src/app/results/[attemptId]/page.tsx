import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { getAttemptById, getExamById } from '@/lib/db';
import { ResultsReviewClient } from '@/components/results/ResultsReviewClient';

async function ResultsLoader({
  paramsPromise,
}: {
  paramsPromise: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await paramsPromise;
  const user = await getCurrentUser();
  if (!user) {
    redirect(`/login?auth=required&next=${encodeURIComponent(`/results/${attemptId}`)}`);
  }

  const attempt = getAttemptById(attemptId);
  if (!attempt || (attempt.userId !== user.id && user.role !== 'admin')) {
    redirect('/telc');
  }

  if (attempt.status !== 'submitted' || !attempt.scoreSummary) {
    redirect(`/attempt/${attempt.id}`);
  }

  const exam = getExamById(attempt.examId);
  if (!exam) {
    redirect('/telc');
  }

  return (
    <ResultsReviewClient
      exam={exam}
      initialAttempt={attempt}
      user={user}
    />
  );
}

export default function ResultsPage(props: {
  params: Promise<{ attemptId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#EEF1F5] text-sm font-semibold text-slate-600">
          Ergebnisblatt wird geladen…
        </div>
      }
    >
      <ResultsLoader paramsPromise={props.params} />
    </Suspense>
  );
}
