import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { getExamById } from '@/lib/db';
import { ExamPreflightClient } from '@/components/exam/ExamPreflightClient';

async function PreflightLoader({
  paramsPromise,
}: {
  paramsPromise: Promise<{ id: string }>;
}) {
  const { id } = await paramsPromise;
  const user = await getCurrentUser();
  if (!user) {
    redirect(`/login?auth=required&next=${encodeURIComponent(`/exam/${id}/start`)}`);
  }
  const exam = getExamById(id);
  if (!exam) {
    redirect('/telc');
  }
  return (
    <ExamPreflightClient
      exam={{
        id: exam.id,
        slug: exam.slug,
        title: exam.title,
        level: exam.level,
        category: exam.category,
        subtitle: exam.subtitle,
        description: exam.description,
        isPublished: exam.isPublished,
        createdAt: exam.createdAt,
        updatedAt: exam.updatedAt,
      }}
      user={user}
    />
  );
}

export default function ExamStartPage(props: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#EEF1F5] text-sm font-semibold text-slate-600">
          DIGItelc Systemcheck wird vorbereitet…
        </div>
      }
    >
      <PreflightLoader paramsPromise={props.params} />
    </Suspense>
  );
}
