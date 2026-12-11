import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { PortalDashboardClient } from '@/components/PortalDashboardClient';

async function TelcLoader({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<{ auth?: string; track?: string }>;
}) {
  const searchParams = await searchParamsPromise;
  const rawTrack = searchParams.track;
  if (
    rawTrack === 'lesen' ||
    rawTrack === 'grammar' ||
    rawTrack === 'listening' ||
    rawTrack === 'writing' ||
    rawTrack === 'mock'
  ) {
    redirect(`/telc/${rawTrack}`);
  }

  return <PortalDashboardClient view="hub" />;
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
