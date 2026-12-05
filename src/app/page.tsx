import { Suspense } from 'react';
import { getCurrentUser } from '@/lib/auth';
import { listExams } from '@/lib/db';
import { LandingHomeClient } from '@/components/LandingHomeClient';

async function LandingLoader() {
  const user = await getCurrentUser();
  const exams = listExams(false);

  return (
    <LandingHomeClient
      key={user?.id ?? 'anon'}
      initialUser={user}
      telcExamCount={exams.filter((e) => e.category === 'mock').length}
    />
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#F8FAFC] text-sm font-semibold text-slate-600">
          Startseite wird geladen…
        </div>
      }
    >
      <LandingLoader />
    </Suspense>
  );
}
