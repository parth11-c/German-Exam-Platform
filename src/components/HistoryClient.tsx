'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Cloud } from 'lucide-react';
import type { ExamCategory } from '@/types/exam';
import { useClerkAppUser } from '@/lib/clerk-user';
import {
  getDisplayScoreFromSyncedMark,
  readSyncedMarksFromClerk,
} from '@/lib/clerk-marks-sync';
import { getLocalExamById, useLocalExams } from '@/lib/local-exams';
import { useLocalUserAttempts } from '@/lib/local-attempts';
import { useIsHydrated } from '@/lib/local-store-utils';
import { computeAllCategoryProgress } from '@/lib/test-progress';
import { getAttemptDisplayScore, type AttemptScoreDisplay } from '@/lib/scoring';
import { ScoreMarksBadge } from './ScoreMarksBadge';
import { SiteNavbar } from './SiteNavbar';
import { SiteFooter } from './SiteFooter';
import { useSiteLocale } from './SiteLanguageContext';
import { TestProgressBar } from './TestProgressBar';

interface HistoryRowItem {
  id: string;
  examTitle: string;
  category: ExamCategory;
  dateIso: string;
  status: 'in_progress' | 'submitted';
  scoreDisplay: AttemptScoreDisplay | null;
  passed: boolean;
  isLocalFullAttempt: boolean;
}

export function HistoryClient() {
  const router = useRouter();
  const hydrated = useIsHydrated();
  const { isLoaded, user, clerkUser } = useClerkAppUser();
  const exams = useLocalExams(false);
  const attempts = useLocalUserAttempts(user?.id);
  const syncedMarks = useMemo(
    () => (user ? readSyncedMarksFromClerk(clerkUser) : {}),
    [clerkUser, user]
  );
  const progressByCategory = useMemo(
    () =>
      computeAllCategoryProgress(
        exams,
        user ? attempts : [],
        user ? syncedMarks : {}
      ),
    [attempts, exams, syncedMarks, user]
  );
  const [filter, setFilter] = useState<'all' | ExamCategory>('all');
  const { locale } = useSiteLocale();
  const isEn = locale === 'en';

  useEffect(() => {
    if (hydrated && isLoaded && !user) {
      router.replace('/sign-in?redirect_url=/history');
    }
  }, [hydrated, isLoaded, router, user]);

  const rows: HistoryRowItem[] = useMemo(() => {
    if (!user) return [];
    const localAttemptIds = new Set(attempts.map((a) => a.id));
    const list: HistoryRowItem[] = attempts.map((att) => {
      const cat = att.examCategory ?? att.scoreSummary?.category ?? 'mock';
      const scoreDisplay =
        att.status === 'submitted' ? getAttemptDisplayScore(att, cat) : null;
      return {
        id: att.id,
        examTitle: att.examTitle ?? att.examId,
        category: cat,
        dateIso: att.startedAt,
        status: att.status,
        scoreDisplay,
        passed: Boolean(att.scoreSummary?.writtenPassed),
        isLocalFullAttempt: true,
      };
    });

    const synced = readSyncedMarksFromClerk(clerkUser);
    for (const [examId, mark] of Object.entries(synced)) {
      if (localAttemptIds.has(mark.a)) continue;
      const exam = getLocalExamById(examId);
      const scoreDisplay = getDisplayScoreFromSyncedMark(mark);
      list.push({
        id: mark.a,
        examTitle: exam?.title ?? examId,
        category: mark.c,
        dateIso: mark.s,
        status: 'submitted',
        scoreDisplay,
        passed: mark.p >= mark.t,
        isLocalFullAttempt: false,
      });
    }

    return list.sort(
      (a, b) => (Date.parse(b.dateIso) || 0) - (Date.parse(a.dateIso) || 0)
    );
  }, [attempts, clerkUser, user]);

  if (!hydrated || !isLoaded || !user) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#FAFAFB] text-sm text-slate-500">
        {isEn ? 'Loading…' : 'Wird geladen…'}
      </div>
    );
  }

  const filteredRows = rows.filter((row) =>
    filter === 'all' ? true : row.category === filter
  );

  const trackLabel: Record<ExamCategory, string> = {
    mock: 'Mock',
    lesen: 'Lesen',
    grammar: 'Grammar',
    listening: 'Listening',
  };

  return (
    <div
      lang={locale}
      className="studio-backdrop flex min-h-dvh flex-col text-slate-900"
    >
      <SiteNavbar user={user} />

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-7 px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Link
              href="/telc"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-950"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEn ? 'Back to telc' : 'Zurück zu telc'}</span>
            </Link>
            <h1 className="studio-heading mt-3 text-[clamp(1.65rem,1.3rem+1.4vw,2.15rem)] font-semibold tracking-[-0.025em] text-slate-950">
              {isEn ? 'Results & History' : 'Ergebnisse & Verlauf'}
            </h1>
            <p className="studio-prose mt-1 text-sm text-slate-500">
              {isEn
                ? 'Local device attempts and Clerk-synced marks.'
                : 'Lokale Prüfungsversuche und über Clerk synchronisierte Punkte.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-1 rounded-full border border-slate-900/[0.06] bg-slate-100/70 p-1">
            {(['all', 'mock', 'lesen', 'grammar', 'listening'] as const).map(
              (key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    filter === key
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-500 hover:text-slate-950'
                  }`}
                >
                  {key === 'all' ? (isEn ? 'All' : 'Alle') : trackLabel[key]}
                </button>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {(['mock', 'lesen', 'grammar', 'listening'] as const).map((cat) => {
            const prog = progressByCategory[cat];
            const isSelected = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter((prev) => (prev === cat ? 'all' : cat))}
                className={`studio-card rounded-2xl p-4 text-left transition-colors ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90'
                    : 'hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-500">
                    {trackLabel[cat]}
                  </span>
                  <span className="font-mono text-sm font-semibold text-slate-950 tabular-nums">
                    {prog.label}
                  </span>
                </div>
                <TestProgressBar
                  completed={prog.completed}
                  total={prog.total}
                  percentage={prog.percentage}
                  ariaLabel={`${trackLabel[cat]}: ${prog.label}`}
                  className="mt-2.5 h-1.5 w-full"
                />
              </button>
            );
          })}
        </div>

        {filteredRows.length === 0 ? (
          <div className="studio-card rounded-3xl p-12 text-center">
            <p className="text-sm text-slate-500">
              {isEn
                ? 'No attempts found in this category.'
                : 'Noch keine Versuche in dieser Kategorie.'}
            </p>
            <Link
              href="/telc"
              className="mt-5 inline-flex min-h-9 items-center gap-1.5 rounded-full bg-slate-950 px-5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#CE1329]"
            >
              <span>{isEn ? 'Browse tests' : 'Tests ansehen'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="history-table-caption"
            className="studio-card overflow-x-auto rounded-3xl"
          >
            <table className="w-full border-collapse text-left text-xs">
              <caption id="history-table-caption" className="sr-only">
                {isEn ? 'Results & History' : 'Ergebnisse & Verlauf'}
              </caption>
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                  <th scope="col" className="px-6 py-4">
                    {isEn ? 'Test' : 'Test'}
                  </th>
                  <th scope="col" className="px-5 py-4">
                    {isEn ? 'Category' : 'Bereich'}
                  </th>
                  <th scope="col" className="px-5 py-4">
                    {isEn ? 'Date' : 'Datum'}
                  </th>
                  <th scope="col" className="px-5 py-4">
                    {isEn ? 'Score' : 'Punkte'}
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-4 text-right">
                    {isEn ? 'Action' : 'Öffnen'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRows.map((row) => (
                  <tr
                    key={row.id}
                    className="transition-colors hover:bg-slate-50/70"
                  >
                    <td className="px-6 py-4 font-semibold text-slate-950">
                      {row.examTitle}
                    </td>
                    <td className="px-5 py-4 text-slate-500">
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
                        {trackLabel[row.category]}
                      </span>
                    </td>
                    <td
                      className="px-5 py-4 text-slate-500 tabular-nums"
                      suppressHydrationWarning
                    >
                      {new Date(row.dateIso).toLocaleDateString(
                        isEn ? 'en-GB' : 'de-DE',
                        {
                          dateStyle: 'medium',
                          timeZone: 'Europe/Berlin',
                        }
                      )}
                    </td>
                    <td className="px-5 py-4">
                      {row.scoreDisplay ? (
                        <ScoreMarksBadge
                          points={row.scoreDisplay.points}
                          maxPoints={row.scoreDisplay.maxPoints}
                          tierInfo={row.scoreDisplay.tierInfo}
                          locale={locale}
                          showTierLabel={false}
                        />
                      ) : (
                        <span className="font-mono font-semibold text-slate-400 tabular-nums">
                          —
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      {row.status === 'in_progress' ? (
                        <span className="inline-flex items-center gap-1.5 font-medium text-amber-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                          {isEn ? 'In progress' : 'Laufend'}
                        </span>
                      ) : row.passed ? (
                        <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                          <CheckCircle2
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          {isEn ? 'Passed' : 'Bestanden'}
                        </span>
                      ) : (
                        <span className="font-medium text-red-700">
                          {isEn ? 'Not passed' : 'Nicht bestanden'}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {row.status === 'in_progress' ? (
                        <Link
                          href={`/attempt/${row.id}`}
                          className="inline-flex min-h-8 items-center gap-1 rounded-full bg-slate-950 px-3.5 py-1 font-semibold text-white transition-colors hover:bg-[#CE1329]"
                        >
                          {isEn ? 'Resume' : 'Fortsetzen'}
                        </Link>
                      ) : row.isLocalFullAttempt ? (
                        <Link
                          href={`/results/${row.id}`}
                          className="inline-flex min-h-8 items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-1 font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                        >
                          {isEn ? 'Results' : 'Details'}
                        </Link>
                      ) : (
                        <span
                          title={
                            isEn
                              ? 'Summary synced via Clerk (detailed answers live on the device where the test was taken)'
                              : 'Ergebnis über Clerk synchronisiert (Detailantworten auf dem Prüfungsgerät)'
                          }
                          className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-500"
                        >
                          <Cloud className="h-3 w-3" aria-hidden="true" />
                          {isEn ? 'Synced' : 'Synchronisiert'}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
