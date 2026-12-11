'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  BookOpen,
  Cloud,
  Filter,
  Globe,
  Printer,
  RotateCcw,
} from 'lucide-react';
import type { VocabAttemptRecord, VocabQuestionCategory } from '@/types/vocab';
import { useClerkAppUser } from '@/lib/clerk-user';
import {
  decodeCompactVocabAnswers,
  findSyncedVocabMarkByAttemptId,
} from '@/lib/clerk-marks-sync';
import { exitFullscreenSafe } from '@/lib/fullscreen';
import { useIsHydrated } from '@/lib/local-store-utils';
import { getScoreTier } from '@/lib/scoring';
import { getLocalVocabAttemptById } from '@/lib/vocab-attempts';
import {
  evaluateVocabAnswers,
  formatVocabQuestionSentence,
  getVocabTestById,
  VOCAB_CATEGORY_LABELS,
} from '@/lib/vocab-bank';
import { buildVocabQuestionExplanation } from '@/lib/vocab-explanation';
import { ScoreMarksBadge } from '@/components/ScoreMarksBadge';
import { useSiteLocale } from '@/components/SiteLanguageContext';
import {
  AnswerComparisonBoxes,
  AnswerStatusBadge,
  QuestionExplanationPanel,
  isReviewAnswerCorrect,
} from '@/components/results/QuestionExplanationPanel';

interface VocabResultsClientProps {
  attemptId: string;
}

type CategoryFilter = 'all' | VocabQuestionCategory;

export function VocabResultsClient({ attemptId }: VocabResultsClientProps) {
  const router = useRouter();
  const hydrated = useIsHydrated();
  const { isLoaded, user, clerkUser } = useClerkAppUser();
  const { locale, toggleLocale } = useSiteLocale();
  const isEn = locale === 'en';

  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [mistakesOnly, setMistakesOnly] = useState(false);

  useEffect(() => {
    void exitFullscreenSafe();
  }, []);

  const localAttempt = useMemo(
    () => (hydrated ? getLocalVocabAttemptById(attemptId) : null),
    [attemptId, hydrated]
  );

  const syncedEntry = useMemo(
    () =>
      !localAttempt && hydrated && isLoaded && clerkUser
        ? findSyncedVocabMarkByAttemptId(clerkUser, attemptId)
        : null,
    [attemptId, clerkUser, hydrated, isLoaded, localAttempt]
  );

  const test = useMemo(() => {
    const id = localAttempt?.testId ?? syncedEntry?.testId;
    return id ? getVocabTestById(id) : undefined;
  }, [localAttempt, syncedEntry]);

  const resolvedAttempt: VocabAttemptRecord | null = useMemo(() => {
    if (localAttempt) return localAttempt;
    if (!syncedEntry || !test || !user) return null;

    const { mark } = syncedEntry;
    const decodedAnswers = decodeCompactVocabAnswers(mark.k, test);
    const hasSyncedAnswers = Boolean(mark.k);
    const evaluated = hasSyncedAnswers
      ? evaluateVocabAnswers(test, decodedAnswers)
      : null;

    return {
      id: mark.a,
      userId: user.id,
      testId: test.id,
      testTitleDe: test.titleDe,
      testTitleEn: test.titleEn,
      cefrLevel: test.cefrLevel,
      mode: mark.d,
      status: 'submitted',
      startedAt: mark.s,
      submittedAt: mark.s,
      answers: decodedAnswers,
      flaggedQuestionIds: [],
      scorePoints: evaluated ? evaluated.scorePoints : mark.p,
      maxPoints: mark.m,
      passThreshold: mark.t,
      passed: (evaluated ? evaluated.scorePoints : mark.p) >= mark.t,
      categoryBreakdown: evaluated?.categoryBreakdown,
    };
  }, [localAttempt, syncedEntry, test, user]);

  const hasUserAnswers = Boolean(localAttempt) || Boolean(syncedEntry?.mark.k);
  const isSyncedFallback = Boolean(!localAttempt && resolvedAttempt);

  const isAuthorized = Boolean(
    user &&
      resolvedAttempt &&
      (resolvedAttempt.userId === user.id || user.role === 'admin')
  );

  useEffect(() => {
    if (!hydrated || !isLoaded) return;
    if (!user) {
      router.replace(
        `/sign-in?redirect_url=${encodeURIComponent(`/vocab/results/${attemptId}`)}`
      );
      return;
    }
    if (!resolvedAttempt || !isAuthorized || !test || resolvedAttempt.status !== 'submitted') {
      router.replace('/vocab');
    }
  }, [
    attemptId,
    hydrated,
    isAuthorized,
    isLoaded,
    resolvedAttempt,
    router,
    test,
    user,
  ]);

  if (
    !hydrated ||
    !isLoaded ||
    !user ||
    !resolvedAttempt ||
    !isAuthorized ||
    !test ||
    resolvedAttempt.status !== 'submitted'
  ) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#FAFAFB] text-sm font-semibold text-slate-600">
        {isEn
          ? 'Loading vocabulary results…'
          : 'Wortschatz-Auswertung wird geladen…'}
      </div>
    );
  }

  const scorePoints = resolvedAttempt.scorePoints ?? 0;
  const maxPoints = resolvedAttempt.maxPoints;
  const threshold = resolvedAttempt.passThreshold;
  const tierInfo = getScoreTier(scorePoints, maxPoints, threshold);

  const breakdown =
    resolvedAttempt.categoryBreakdown ??
    (hasUserAnswers
      ? evaluateVocabAnswers(test, resolvedAttempt.answers).categoryBreakdown
      : undefined);

  const mistakeCount = hasUserAnswers
    ? test.questions.filter(
        (q) => !isReviewAnswerCorrect(resolvedAttempt.answers[q.id], q.correctOption)
      ).length
    : 0;

  const visibleQuestions = test.questions.filter((q) => {
    if (categoryFilter !== 'all' && q.category !== categoryFilter) return false;
    if (mistakesOnly && hasUserAnswers) {
      return !isReviewAnswerCorrect(
        resolvedAttempt.answers[q.id],
        q.correctOption
      );
    }
    return true;
  });

  const submittedDate = new Date(
    resolvedAttempt.submittedAt ?? resolvedAttempt.startedAt
  ).toLocaleDateString(isEn ? 'en-GB' : 'de-DE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const hideUserMistake = !hasUserAnswers;

  return (
    <div
      lang={locale}
      className="studio-backdrop min-h-dvh pb-16 text-slate-900"
    >
      {/* Top Action Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-900/[0.08] bg-white/95 backdrop-blur-md print:hidden">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-2 px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <Link
              href="/vocab"
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEn ? 'Vocabulary' : 'Wortschatz'}</span>
            </Link>
            <Link
              href="/history"
              className="hidden h-8 items-center rounded-full border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 sm:inline-flex"
            >
              {isEn ? 'All Results' : 'Alle Ergebnisse'}
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEn ? 'Deutsch' : 'English'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden h-8 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 sm:inline-flex"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEn ? 'Print' : 'Drucken'}</span>
            </button>
            <Link
              href={`/vocab/${test.id}`}
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-slate-950 px-3.5 text-xs font-semibold text-white transition hover:bg-indigo-600"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEn ? 'Retake Test' : 'Neu starten'}</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 pt-8 sm:px-6">
        {/* Summary Card */}
        <section className="studio-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-amber-100/80 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                  {test.cefrLevel} · {isEn ? 'Vocabulary & Verbs' : 'Wortschatz & Verben'}
                </span>
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                  {resolvedAttempt.mode === 'strict'
                    ? isEn
                      ? `Timed (${test.recommendedMinutes} min)`
                      : `Prüfungsmodus (${test.recommendedMinutes} Min.)`
                    : isEn
                      ? 'Untimed Practice'
                      : 'Übungsmodus'}
                </span>
                <span className="text-xs text-slate-500">{submittedDate}</span>
                {isSyncedFallback && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                    <Cloud className="h-3 w-3" aria-hidden="true" />
                    <span>{isEn ? 'Synced' : 'Synchronisiert'}</span>
                  </span>
                )}
              </div>

              <h1 className="studio-heading mt-3 text-2xl font-semibold tracking-tight text-slate-950">
                {isEn ? test.titleEn : test.titleDe}
              </h1>
              <p className="mt-1 text-xs text-slate-600">
                {isEn
                  ? `Pass mark: ${threshold} / ${maxPoints} points (60%) · Complete answers and explanations below.`
                  : `Bestehensgrenze: ${threshold} / ${maxPoints} Punkte (60 %) · Alle Lösungen & Erklärungen unten.`}
              </p>
            </div>

            <div className="flex flex-col items-end gap-1">
              <ScoreMarksBadge
                points={scorePoints}
                maxPoints={maxPoints}
                tierInfo={tierInfo}
                locale={locale}
                showTierLabel
              />
              <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                {Math.round((scorePoints / Math.max(1, maxPoints)) * 100)}%
              </span>
            </div>
          </div>

          {breakdown && (
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {(
                [
                  'meaning_match',
                  'verb_preposition',
                  'multi_meaning',
                ] as const
              ).map((cat) => {
                const stat = breakdown[cat];
                const pct =
                  stat.total > 0
                    ? Math.round((stat.correct / stat.total) * 100)
                    : 0;
                return (
                  <div
                    key={cat}
                    className="rounded-2xl border border-slate-200 bg-white/90 p-3.5"
                  >
                    <div className="text-[11px] font-semibold text-slate-500">
                      {VOCAB_CATEGORY_LABELS[cat][isEn ? 'en' : 'de']}
                    </div>
                    <div className="mt-1.5 flex items-baseline justify-between gap-2">
                      <span className="font-mono text-lg font-bold text-slate-950 tabular-nums">
                        {stat.correct} / {stat.total}
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                        {pct}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-slate-900/[0.08] bg-white p-1 shadow-2xs">
            {(
              [
                ['all', isEn ? 'All (20)' : 'Alle (20)'],
                [
                  'meaning_match',
                  isEn ? 'Meaning Match (8)' : 'Bedeutungen (8)',
                ],
                [
                  'verb_preposition',
                  isEn ? 'Verbs + Prep (6)' : 'Verb + Präp. (6)',
                ],
                [
                  'multi_meaning',
                  isEn ? 'Multi-Meaning (6)' : 'Mehrdeutigkeit (6)',
                ],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCategoryFilter(key)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  categoryFilter === key
                    ? 'bg-slate-950 text-white'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {hasUserAnswers && (
            <button
              type="button"
              onClick={() => setMistakesOnly((prev) => !prev)}
              aria-pressed={mistakesOnly}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                mistakesOnly
                  ? 'border-red-300 bg-red-50 text-red-800'
                  : 'border-slate-900/[0.09] bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Filter className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {mistakesOnly
                  ? isEn
                    ? `Showing Mistakes (${mistakeCount})`
                    : `Nur Fehler (${mistakeCount})`
                  : isEn
                    ? `Mistakes Only (${mistakeCount})`
                    : `Nur Fehler zeigen (${mistakeCount})`}
              </span>
            </button>
          )}
        </div>

        {/* Questions Review List */}
        {visibleQuestions.length === 0 ? (
          <div className="studio-card rounded-3xl p-10 text-center">
            <BookOpen
              className="mx-auto h-7 w-7 text-emerald-600"
              aria-hidden="true"
            />
            <p className="mt-2 text-sm font-semibold text-slate-900">
              {isEn
                ? 'No mistakes in this selection — great job!'
                : 'Keine Fehler in dieser Auswahl — sehr stark!'}
            </p>
            <button
              type="button"
              onClick={() => {
                setMistakesOnly(false);
                setCategoryFilter('all');
              }}
              className="mt-4 inline-flex rounded-full bg-slate-950 px-4 py-1.5 text-xs font-semibold text-white"
            >
              {isEn ? 'Show all 20 items' : 'Alle 20 Aufgaben anzeigen'}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {visibleQuestions.map((q) => {
              const userAns = resolvedAttempt.answers[q.id];
              const trimmedUser = (userAns ?? '').trim().toLowerCase();
              const isCorrect = isReviewAnswerCorrect(userAns, q.correctOption);
              const userOpt = q.options.find((o) => o.id === trimmedUser);
              const correctOpt = q.options.find(
                (o) => o.id === q.correctOption
              )!;

              const userLabel = userOpt
                ? `(${userOpt.id.toUpperCase()}) ${userOpt.text}`
                : isEn
                  ? '— (Blank)'
                  : '— (Nicht beantwortet)';
              const correctLabel = `(${correctOpt.id.toUpperCase()}) ${correctOpt.text}`;

              const explanation = buildVocabQuestionExplanation(
                q,
                userAns,
                isEn
              );

              const displaySentence =
                q.category === 'verb_preposition'
                  ? formatVocabQuestionSentence(q, correctOpt.text)
                  : q.contextSentenceDe;

              return (
                <article
                  key={q.id}
                  className="studio-card rounded-3xl p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-slate-950 px-2 py-0.5 font-mono text-xs font-bold text-white tabular-nums">
                        #{String(q.itemNumber).padStart(2, '0')}
                      </span>
                      <span className="rounded-md bg-amber-100/80 px-2 py-0.5 font-mono text-xs font-bold text-amber-950">
                        {q.targetTerm}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500">
                        {VOCAB_CATEGORY_LABELS[q.category][isEn ? 'shortEn' : 'shortDe']}
                      </span>
                    </div>

                    <AnswerStatusBadge
                      userAnswer={userAns}
                      correctAnswer={q.correctOption}
                      hideUserMistake={hideUserMistake}
                      isEn={isEn}
                    />
                  </div>

                  <h2 className="mt-3 text-sm font-semibold text-slate-950">
                    {isEn ? q.promptEn : q.promptDe}
                  </h2>

                  <div className="mt-2 rounded-xl border border-slate-200/80 bg-white/80 px-3.5 py-2.5">
                    <p className="text-xs leading-relaxed font-medium text-slate-800">
                      „{displaySentence}“
                    </p>
                  </div>

                  <AnswerComparisonBoxes
                    userLabel={userLabel}
                    correctLabel={correctLabel}
                    isCorrect={isCorrect}
                    hasUserAnswer={Boolean(userOpt)}
                    hideUserMistake={hideUserMistake}
                    isEn={isEn}
                  />

                  <QuestionExplanationPanel
                    data={explanation}
                    hideUserMistake={hideUserMistake}
                    isEn={isEn}
                    grammarHeadingOverride={
                      isEn
                        ? 'Vocabulary, Preposition & Meaning Rule'
                        : 'Wortschatz-, Präpositions- & Bedeutungsregel'
                    }
                  />
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
