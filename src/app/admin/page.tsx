import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { listExams } from '@/lib/db';
import { SEED_EXAMS } from '@/lib/seed-data';
import { AdminStudioClient } from '@/components/admin/AdminStudioClient';

async function AdminLoader() {
  const user = await getCurrentUser();
  if (!user || user.role !== 'admin') {
    redirect('/');
  }
  const exams = listExams(true);
  return (
    <AdminStudioClient
      initialExams={exams}
      templateContent={SEED_EXAMS[0].content}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#EEF1F5] text-sm font-semibold text-slate-600">
          Prüfungsstudio wird geladen…
        </div>
      }
    >
      <AdminLoader />
    </Suspense>
  );
}
