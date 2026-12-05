import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { listExams, listUserAttempts } from '@/lib/db';
import { PortalDashboardClient } from '@/components/PortalDashboardClient';
import type { ExamCategory } from '@/types/exam';

function parseExamCategory(raw: string): ExamCategory | null {
  if (
    raw === 'mock' ||
    raw === 'lesen' ||
    raw === 'grammar' ||
    raw === 'listening'
  ) {
    return raw;
  }
  return null;
}

async function TelcTrackLoader({
  paramsPromise,
}: {
  paramsPromise: Promise<{ track: string }>;
}) {
  const [{ track: rawTrack }, user] = await Promise.all([
    paramsPromise,
    getCurrentUser(),
  ]);
  const track = parseExamCategory(rawTrack);
  if (!track) {
    notFound();
  }

  const exams = listExams(false);
  const attempts = user ? listUserAttempts(user.id) : [];

  return (
    <PortalDashboardClient
      key={`${user?.id ?? 'anon'}-${track}`}
      initialUser={user}
      exams={exams}
      initialAttempts={attempts}
      view="track"
      initialTrack={track}
    />
  );
}

export default function TelcTrackPage(props: {
  params: Promise<{ track: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#FAFAFB] text-sm text-slate-500">
          Loading…
        </div>
      }
    >
      <TelcTrackLoader paramsPromise={props.params} />
    </Suspense>
  );
}
