import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { listExams, listUserAttempts } from '@/lib/db';
import { PortalDashboardClient } from '@/components/PortalDashboardClient';

async function TelcLoader({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<{ auth?: string; track?: string }>;
}) {
  const [user, searchParams] = await Promise.all([
    getCurrentUser(),
    searchParamsPromise,
  ]);
  if (searchParams.auth === 'required' && !user) {
    redirect('/login?auth=required&next=/telc');
  }
  const rawTrack = searchParams.track;
  if (
    rawTrack === 'lesen' ||
    rawTrack === 'grammar' ||
    rawTrack === 'listening' ||
    rawTrack === 'mock'
  ) {
    redirect(`/telc/${rawTrack}`);
  }

  const exams = listExams(false);
  const attempts = user ? listUserAttempts(user.id) : [];

  return (
    <PortalDashboardClient
      key={user?.id ?? 'anon'}
      initialUser={user}
      exams={exams}
      initialAttempts={attempts}
      view="hub"
    />
  );
}

export default function TelcPage(props: {
  searchParams: Promise<{ auth?: string; track?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#F8FAFC] text-sm font-semibold text-slate-600">
          telc Deutsch B1 Übersicht wird geladen…
        </div>
      }
    >
      <TelcLoader searchParamsPromise={props.searchParams} />
    </Suspense>
  );
}
