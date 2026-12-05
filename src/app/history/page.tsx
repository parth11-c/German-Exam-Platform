import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { listUserAttempts } from '@/lib/db';
import { HistoryClient } from '@/components/HistoryClient';

async function HistoryLoader() {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login?auth=required&next=/history');
  }
  const attempts = listUserAttempts(user.id);
  return <HistoryClient initialUser={user} attempts={attempts} />;
}

export default function HistoryPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#FAFAFB] text-sm text-slate-500">
          Loading…
        </div>
      }
    >
      <HistoryLoader />
    </Suspense>
  );
}
