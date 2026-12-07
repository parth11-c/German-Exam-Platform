'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useClerkAppUser } from '@/lib/clerk-user';
import { useLocalExams } from '@/lib/local-exams';
import { useIsHydrated } from '@/lib/local-store-utils';
import type { TelcB1ExamContent } from '@/types/exam';
import { AdminStudioClient } from './AdminStudioClient';

interface AdminPageClientProps {
  templateContent: TelcB1ExamContent;
}

export function AdminPageClient({ templateContent }: AdminPageClientProps) {
  const router = useRouter();
  const hydrated = useIsHydrated();
  const { isLoaded, user } = useClerkAppUser();
  const exams = useLocalExams(true);

  useEffect(() => {
    if (hydrated && isLoaded && (!user || user.role !== 'admin')) {
      router.replace('/');
    }
  }, [hydrated, isLoaded, router, user]);

  if (!hydrated || !isLoaded || !user || user.role !== 'admin') {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#EEF1F5] text-sm font-semibold text-slate-600">
        Prüfungsstudio wird geladen…
      </div>
    );
  }

  return (
    <AdminStudioClient
      initialExams={exams}
      templateContent={templateContent}
    />
  );
}
