import { Suspense } from 'react';
import { getCurrentUser } from '@/lib/auth';
import { GoetheOverviewClient } from '@/components/GoetheOverviewClient';

async function GoetheLoader() {
  const user = await getCurrentUser();
  return <GoetheOverviewClient key={user?.id ?? 'anon'} initialUser={user} />;
}

export default function GoethePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#F8FAFC] text-sm font-semibold text-slate-600">
          Goethe-Zertifikat B1 Übersicht wird geladen…
        </div>
      }
    >
      <GoetheLoader />
    </Suspense>
  );
}
