import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { getAttemptById, getExamById } from '@/lib/db';
import { TelcExamShell } from '@/components/exam/TelcExamShell';

async function AttemptLoader({
  paramsPromise,
}: {
  paramsPromise: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await paramsPromise;
  const user = await getCurrentUser();
  if (!user) {
    redirect(`/login?auth=required&next=${encodeURIComponent(`/attempt/${attemptId}`)}`);
  }

  const attempt = getAttemptById(attemptId);
  if (!attempt || (attempt.userId !== user.id && user.role !== 'admin')) {
    redirect('/telc');
  }

  if (attempt.status === 'submitted') {
    redirect(`/results/${attempt.id}`);
  }

  const exam = getExamById(attempt.examId);
  if (!exam) {
    redirect('/telc');
  }

  return <TelcExamShell exam={exam} initialAttempt={attempt} user={user} />;
}

export default function AttemptExamPage(props: {
  params: Promise<{ attemptId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex h-dvh items-center justify-center bg-[#182230] text-sm font-semibold text-white">
          DIGItelc 2.0 Prüfungsoberfläche wird geladen…
        </div>
      }
    >
      <AttemptLoader paramsPromise={props.params} />
    </Suspense>
  );
}
