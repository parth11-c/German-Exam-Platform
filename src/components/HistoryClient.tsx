'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Cloud, Trophy } from 'lucide-react';
import type { AttemptRecord, ExamCategory } from '@/types/exam';
import { useClerkAppUser } from '@/lib/clerk-user';
import {
  getDisplayScoreFromSyncedMark,
  readSyncedMarksFromClerk,
  readSyncedVocabMarksFromClerk,
} from '@/lib/clerk-marks-sync';
import { getLocalExamById, useLocalExams } from '@/lib/local-exams';
import { useLocalUserAttempts } from '@/lib/local-attempts';
import { useIsHydrated } from '@/lib/local-store-utils';
import {
  computeAllCategoryProgress,
  computeVocabProgress,
} from '@/lib/test-progress';
import {
  getBestSubmittedVocabAttemptForTest,
  getVocabAttemptDisplayScore,
  getVocabAttemptTimestamp,
  useLocalUserVocabAttempts,
} from '@/lib/vocab-attempts';
import { getVocabTestById, VOCAB_TESTS } from '@/lib/vocab-bank';
import {
  extractExamOrderNumber,
  getAttemptDisplayScore,
  getAttemptTimestamp,
  getBestSubmittedAttemptForExam,
  isBetterScoreCandidate,
  type AttemptScoreDisplay,
} from '@/lib/scoring';
import type { VocabAttemptRecord } from '@/types/vocab';
import { ScoreMarksBadge } from './ScoreMarksBadge';
import { SiteNavbar } from './SiteNavbar';
import { SiteFooter } from './SiteFooter';
import { useSiteLocale } from './SiteLanguageContext';
import { TestProgressBar } from './TestProgressBar';

type HistoryCategory = ExamCategory | 'vocab';

const CATEGORY_ORDER: HistoryCategory[] = [
  'mock',
  'lesen',
  'grammar',
  'listening',
  'writing',
  'vocab',
];

interface HistoryRowItem {
  id: string;
  examId: string;
  examOrder: number;
  examTitle: string;
  category: HistoryCategory;
  resultsHref: string;
  dateIso: string;
  status: 'submitted';
  scoreDisplay: AttemptScoreDisplay;
  passed: boolean;
  isLocalFullAttempt: boolean;
  attemptCount: number;
}

export function HistoryClient() {
  const router = useRouter();
  const hydrated = useIsHydrated();
  const { isLoaded, user, clerkUser } = useClerkAppUser();
  const exams = useLocalExams(false);
  const attempts = useLocalUserAttempts(user?.id);
  const vocabAttempts = useLocalUserVocabAttempts(user?.id);
  const syncedMarks = useMemo(
    () => (user ? readSyncedMarksFromClerk(clerkUser) : {}),
    [clerkUser, user]
  );
  const syncedVocabMarks = useMemo(
    () => (user ? readSyncedVocabMarksFromClerk(clerkUser) : {}),
    [clerkUser, user]
  );
  const progressByCategory = useMemo(() => {
    const telcProg = computeAllCategoryProgress(
      exams,
      user ? attempts : [],
      user ? syncedMarks : {}
    );
    const vocabProg = computeVocabProgress(
      VOCAB_TESTS,
      user ? vocabAttempts : [],
      user ? syncedVocabMarks : {}
    );
    return {
      ...telcProg,
      vocab: vocabProg,
    };
  }, [attempts, exams, syncedMarks, syncedVocabMarks, user, vocabAttempts]);
  const [filter, setFilter] = useState<'all' | HistoryCategory>('all');
  const { locale } = useSiteLocale();
  const isEn = locale === 'en';

  useEffect(() => {
    if (hydrated && isLoaded && !user) {
      router.replace('/sign-in?redirect_url=/history');
    }
  }, [hydrated, isLoaded, router, user]);

  const rows: HistoryRowItem[] = useMemo(() => {
    if (!user) return [];

    const localByExam = new Map<string, AttemptRecord[]>();
    for (const att of attempts) {
      const list = localByExam.get(att.examId) ?? [];
      list.push(att);
      localByExam.set(att.examId, list);
    }

    const synced = readSyncedMarksFromClerk(clerkUser);
    const allExamIds = new Set<string>([
      ...localByExam.keys(),
      ...Object.keys(synced),
    ]);

    const list: HistoryRowItem[] = [];

    for (const examId of allExamIds) {
      const examAttempts = localByExam.get(examId) ?? [];
      const syncedMark = synced[examId];
      const examMeta = getLocalExamById(examId);

      const submittedAttempts = examAttempts.filter(
        (a) => a.status === 'submitted' && Boolean(a.scoreSummary)
      );

      const firstLocal = examAttempts[0];
      const category: ExamCategory =
        firstLocal?.examCategory ??
        firstLocal?.scoreSummary?.category ??
        syncedMark?.c ??
        examMeta?.category ??
        'mock';

      const examTitle =
        examMeta?.title ?? firstLocal?.examTitle ?? examId;
      const examOrder = extractExamOrderNumber(examTitle, examId);

      const bestLocal = getBestSubmittedAttemptForExam(
        submittedAttempts,
        examId,
        category
      );
      const bestLocalDisplay = bestLocal
        ? getAttemptDisplayScore(bestLocal, category)
        : null;
      const bestLocalTs = bestLocal ? getAttemptTimestamp(bestLocal) : -1;

      const syncedDisplay = syncedMark
        ? getDisplayScoreFromSyncedMark(syncedMark)
        : null;
      const syncedTs = syncedMark ? Date.parse(syncedMark.s) || 0 : -1;

      if (bestLocalDisplay || syncedDisplay) {
        const useLocal =
          Boolean(bestLocal && bestLocalDisplay) &&
          (!syncedMark ||
            bestLocal!.id === syncedMark.a ||
            isBetterScoreCandidate(
              bestLocalDisplay!.points,
              bestLocalTs,
              syncedMark.p,
              syncedTs
            ));

        const chosenId = useLocal ? bestLocal!.id : syncedMark!.a;
        const chosenScore = useLocal ? bestLocalDisplay! : syncedDisplay!;
        const chosenDateIso = useLocal
          ? bestLocal!.submittedAt ??
            bestLocal!.updatedAt ??
            bestLocal!.startedAt
          : syncedMark!.s;

        const distinctIds = new Set(submittedAttempts.map((a) => a.id));
        if (syncedMark) distinctIds.add(syncedMark.a);
        const chosenIsLocal =
          useLocal || submittedAttempts.some((a) => a.id === chosenId);

        list.push({
          id: chosenId,
          examId,
          examOrder,
          examTitle,
          category,
          resultsHref: `/results/${chosenId}`,
          dateIso: chosenDateIso,
          status: 'submitted',
          scoreDisplay: chosenScore,
          passed: chosenScore.points >= chosenScore.passThreshold,
          isLocalFullAttempt: chosenIsLocal,
          attemptCount: Math.max(1, distinctIds.size),
        });
      }
    }

    // Merge Vocabulary & Verbs test attempts + Clerk synced marks
    const localByVocab = new Map<string, VocabAttemptRecord[]>();
    for (const vAtt of vocabAttempts) {
      const bucket = localByVocab.get(vAtt.testId) ?? [];
      bucket.push(vAtt);
      localByVocab.set(vAtt.testId, bucket);
    }
    const allVocabIds = new Set<string>([
      ...localByVocab.keys(),
      ...Object.keys(syncedVocabMarks),
    ]);

    for (const testId of allVocabIds) {
      const testMeta = getVocabTestById(testId);
      const testAttempts = localByVocab.get(testId) ?? [];
      const submittedVocab = testAttempts.filter(
        (a) => a.status === 'submitted' && a.scorePoints !== null
      );
      const syncedVocab = syncedVocabMarks[testId];
      const bestLocalVocab = getBestSubmittedVocabAttemptForTest(
        submittedVocab,
        testId
      );
      const bestLocalDisplay = bestLocalVocab
        ? getVocabAttemptDisplayScore(bestLocalVocab)
        : null;
      const bestLocalTs = bestLocalVocab
        ? getVocabAttemptTimestamp(bestLocalVocab)
        : -1;
      const syncedDisplay = syncedVocab
        ? getDisplayScoreFromSyncedMark(syncedVocab)
        : null;
      const syncedTs = syncedVocab ? Date.parse(syncedVocab.s) || 0 : -1;

      if (bestLocalDisplay || syncedDisplay) {
        const useLocal =
          Boolean(bestLocalVocab && bestLocalDisplay) &&
          (!syncedVocab ||
            bestLocalVocab!.id === syncedVocab.a ||
            isBetterScoreCandidate(
              bestLocalDisplay!.points,
              bestLocalTs,
              syncedVocab.p,
              syncedTs
            ));

        const chosenId = useLocal ? bestLocalVocab!.id : syncedVocab!.a;
        const chosenScore = useLocal ? bestLocalDisplay! : syncedDisplay!;
        const chosenDateIso = useLocal
          ? bestLocalVocab!.submittedAt ?? bestLocalVocab!.startedAt
          : syncedVocab!.s;
        const distinctIds = new Set(submittedVocab.map((a) => a.id));
        if (syncedVocab) distinctIds.add(syncedVocab.a);
        const chosenIsLocal =
          useLocal || submittedVocab.some((a) => a.id === chosenId);

        const title = testMeta
          ? isEn
            ? testMeta.titleEn
            : testMeta.titleDe
          : testAttempts[0]?.testTitleDe ?? testId;
        const order =
          testMeta?.orderNumber ?? extractExamOrderNumber(title, testId);

        list.push({
          id: chosenId,
          examId: testId,
          examOrder: order,
          examTitle: title,
          category: 'vocab',
          resultsHref: `/vocab/results/${chosenId}`,
          dateIso: chosenDateIso,
          status: 'submitted',
          scoreDisplay: chosenScore,
          passed: chosenScore.points >= chosenScore.passThreshold,
          isLocalFullAttempt: chosenIsLocal,
          attemptCount: Math.max(1, distinctIds.size),
        });
      }
    }

    return list.sort((a, b) => {
      const catDiff =
        CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category);
      if (catDiff !== 0) return catDiff;
      if (a.examOrder !== b.examOrder) return a.examOrder - b.examOrder;
      return a.examTitle.localeCompare(b.examTitle, 'de');
    });
  }, [attempts, clerkUser, isEn, syncedVocabMarks, user, vocabAttempts]);

  const bestScoreByCategory = useMemo(() => {
    const best: Partial<Record<HistoryCategory, AttemptScoreDisplay>> = {};
    for (const row of rows) {
      if (row.status !== 'submitted' || !row.scoreDisplay) continue;
      const cur = best[row.category];
      if (!cur || row.scoreDisplay.points > cur.points) {
        best[row.category] = row.scoreDisplay;
      }
    }
    return best;
  }, [rows]);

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

  const groupedCategories = CATEGORY_ORDER.map((cat) => ({
    category: cat,
    items: filteredRows.filter((r) => r.category === cat),
  })).filter((group) => group.items.length > 0);

  const trackLabel: Record<HistoryCategory, string> = {
    mock: 'Mock',
    lesen: 'Lesen',
    grammar: 'Grammar',
    listening: 'Listening',
    writing: isEn ? 'Writing' : 'Schreiben',
    vocab: isEn ? 'Vocabulary' : 'Wortschatz',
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
                ? 'Organized test-wise · Always showing your best result and best score per test.'
                : 'Nach Tests geordnet · Zeigt pro Test immer das beste Ergebnis und die höchste Punktzahl.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-1 rounded-full border border-slate-900/[0.06] bg-slate-100/70 p-1">
            {(['all', ...CATEGORY_ORDER] as const).map((key) => (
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
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORY_ORDER.map((cat) => {
            const prog = progressByCategory[cat];
            const bestInCat = bestScoreByCategory[cat];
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
                <div className="mt-2 flex items-center justify-between text-[11px] font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Trophy className="h-3 w-3 text-amber-500" aria-hidden="true" />
                    {isEn ? 'Best score' : 'Bestwert'}
                  </span>
                  <span className="font-mono font-semibold text-slate-800 tabular-nums">
                    {bestInCat
                      ? `${bestInCat.points} / ${bestInCat.maxPoints}`
                      : '—'}
                  </span>
                </div>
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
              {groupedCategories.map((group) => {
                const prog = progressByCategory[group.category];
                const bestCat = bestScoreByCategory[group.category];
                return (
                  <tbody key={group.category} className="divide-y divide-slate-100">
                    <tr className="bg-slate-50/90">
                      <td colSpan={6} className="px-6 py-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold tracking-wide text-slate-900 uppercase">
                              {trackLabel[group.category]}
                            </span>
                            <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600 shadow-2xs tabular-nums">
                              {prog.label}
                            </span>
                          </div>
                          {bestCat && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-700">
                              <Trophy
                                className="h-3.5 w-3.5 text-amber-500"
                                aria-hidden="true"
                              />
                              <span>
                                {isEn ? 'Best score:' : 'Bestleistung:'}{' '}
                                <strong className="font-mono text-slate-950">
                                  {bestCat.points} / {bestCat.maxPoints}{' '}
                                  {isEn ? 'pts' : 'Pkt.'}
                                </strong>
                              </span>
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                    {group.items.map((row) => {
                      const rowNumLabel =
                        row.examOrder !== Number.MAX_SAFE_INTEGER
                          ? String(row.examOrder).padStart(2, '0')
                          : '—';
                      return (
                        <tr
                          key={`${row.examId}:${row.id}`}
                          className="transition-colors hover:bg-slate-50/70"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2.5">
                              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-mono text-[11px] font-semibold text-slate-700 tabular-nums">
                                {rowNumLabel}
                              </span>
                              <div>
                                <div className="font-semibold text-slate-950">
                                  {row.examTitle}
                                </div>
                                <div className="mt-0.5 text-[11px] font-medium text-slate-500">
                                  {row.attemptCount > 1
                                    ? isEn
                                      ? `Best of ${row.attemptCount} attempts`
                                      : `Bestleistung aus ${row.attemptCount} Versuchen`
                                    : isEn
                                      ? 'Best result'
                                      : 'Bestes Ergebnis'}
                                </div>
                              </div>
                            </div>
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
                            <ScoreMarksBadge
                              points={row.scoreDisplay.points}
                              maxPoints={row.scoreDisplay.maxPoints}
                              tierInfo={row.scoreDisplay.tierInfo}
                              locale={locale}
                              showTierLabel={false}
                            />
                          </td>
                          <td className="px-5 py-4">
                            {row.passed ? (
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
                            <div className="inline-flex flex-wrap items-center justify-end gap-2">
                              {!row.isLocalFullAttempt && (
                                <span
                                  title={
                                    isEn
                                      ? 'Synced via Clerk'
                                      : 'Über Clerk synchronisiert'
                                  }
                                  className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500"
                                >
                                  <Cloud className="h-3 w-3" aria-hidden="true" />
                                  {isEn ? 'Synced' : 'Sync'}
                                </span>
                              )}
                              <Link
                                href={row.resultsHref}
                                className="inline-flex min-h-8 items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-1 font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                              >
                                {isEn ? 'Review & Answers' : 'Lösungen'}
                              </Link>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                );
              })}
            </table>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
