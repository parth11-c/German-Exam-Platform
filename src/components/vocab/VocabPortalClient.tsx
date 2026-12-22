'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { SignInButton } from '@clerk/nextjs';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lock,
  Search,
} from 'lucide-react';
import { exitFullscreenSafe } from '@/lib/fullscreen';
import { useClerkAppUser } from '@/lib/clerk-user';
import {
  getDisplayScoreFromSyncedMark,
  readSyncedVocabMarksFromClerk,
} from '@/lib/clerk-marks-sync';
import { useIsHydrated } from '@/lib/local-store-utils';
import { isBetterScoreCandidate } from '@/lib/scoring';
import { computeVocabProgress } from '@/lib/test-progress';
import {
  getBestSubmittedVocabAttemptForTest,
  getVocabAttemptDisplayScore,
  prepareVocabRetake,
  useLocalUserVocabAttempts,
} from '@/lib/vocab-attempts';
import type { VocabQuestionCategory, VocabTestDefinition } from '@/types/vocab';
import {
  VOCAB_DAILY_TESTS,
  VOCAB_EXTREME_TESTS,
  VOCAB_MEANING_TESTS,
  VOCAB_PETRA_TESTS,
  VOCAB_TESTS,
  VOCAB_VERB_PREP_TESTS,
} from '@/lib/vocab-bank';
import {
  CefrLevelSelect,
  type CefrLevel,
} from '@/components/CefrLevelSelect';
import { LoginRequiredBanner } from '@/components/LoginRequiredBanner';
import { ScoreMarksBadge } from '@/components/ScoreMarksBadge';
import { SiteFooter } from '@/components/SiteFooter';
import { useSiteLocale } from '@/components/SiteLanguageContext';
import { SiteNavbar } from '@/components/SiteNavbar';

const VOCAB_AVAILABLE_LEVELS: readonly CefrLevel[] = ['B1'];

export function VocabPortalClient() {
  const { locale } = useSiteLocale();
  const isEn = locale === 'en';

  const hydrated = useIsHydrated();
  const { isLoaded, user, clerkUser } = useClerkAppUser();
  const authReady = hydrated && isLoaded;

  const attempts = useLocalUserVocabAttempts(user?.id);
  const syncedVocabMarks = useMemo(
    () => (user ? readSyncedVocabMarksFromClerk(clerkUser) : {}),
    [clerkUser, user]
  );

  const progress = useMemo(
    () =>
      computeVocabProgress(
        VOCAB_TESTS,
        user ? attempts : [],
        user ? syncedVocabMarks : {}
      ),
    [attempts, syncedVocabMarks, user]
  );

  const [selectedLevel, setSelectedLevel] = useState<CefrLevel>('B1');
  const [activeTrack, setActiveTrack] =
    useState<VocabQuestionCategory>('daily_everyday');
  const [query, setQuery] = useState('');

  const isSelectedLevelReady = VOCAB_AVAILABLE_LEVELS.includes(selectedLevel);

  useEffect(() => {
    void exitFullscreenSafe();
  }, []);

  const dailyProgress = useMemo(
    () =>
      computeVocabProgress(
        VOCAB_DAILY_TESTS,
        user ? attempts : [],
        user ? syncedVocabMarks : {}
      ),
    [attempts, syncedVocabMarks, user]
  );

  const meaningProgress = useMemo(
    () =>
      computeVocabProgress(
        VOCAB_MEANING_TESTS,
        user ? attempts : [],
        user ? syncedVocabMarks : {}
      ),
    [attempts, syncedVocabMarks, user]
  );

  const verbPrepProgress = useMemo(
    () =>
      computeVocabProgress(
        VOCAB_VERB_PREP_TESTS,
        user ? attempts : [],
        user ? syncedVocabMarks : {}
      ),
    [attempts, syncedVocabMarks, user]
  );

  const extremeProgress = useMemo(
    () =>
      computeVocabProgress(
        VOCAB_EXTREME_TESTS,
        user ? attempts : [],
        user ? syncedVocabMarks : {}
      ),
    [attempts, syncedVocabMarks, user]
  );

  const petraProgress = useMemo(
    () =>
      computeVocabProgress(
        VOCAB_PETRA_TESTS,
        user ? attempts : [],
        user ? syncedVocabMarks : {}
      ),
    [attempts, syncedVocabMarks, user]
  );

  const practiceProgress = useMemo(
    () =>
      computeVocabProgress(
        [...VOCAB_DAILY_TESTS, ...VOCAB_MEANING_TESTS, ...VOCAB_VERB_PREP_TESTS],
        user ? attempts : [],
        user ? syncedVocabMarks : {}
      ),
    [attempts, syncedVocabMarks, user]
  );

  const filterList = (list: VocabTestDefinition[]) => {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (t) =>
        t.titleDe.toLowerCase().includes(q) ||
        t.titleEn.toLowerCase().includes(q) ||
        t.themeDe.toLowerCase().includes(q) ||
        t.themeEn.toLowerCase().includes(q) ||
        t.descriptionDe.toLowerCase().includes(q) ||
        t.descriptionEn.toLowerCase().includes(q)
    );
  };

  const totalDailyItems = VOCAB_DAILY_TESTS.reduce(
    (sum, t) => sum + t.questions.length,
    0
  );
  const totalMeaningItems = VOCAB_MEANING_TESTS.reduce(
    (sum, t) => sum + t.questions.length,
    0
  );
  const totalVerbPrepItems = VOCAB_VERB_PREP_TESTS.reduce(
    (sum, t) => sum + t.questions.length,
    0
  );
  const totalExtremeItems = VOCAB_EXTREME_TESTS.reduce(
    (sum, t) => sum + t.questions.length,
    0
  );
  const totalPetraItems = VOCAB_PETRA_TESTS.reduce(
    (sum, t) => sum + t.questions.length,
    0
  );

  const trackConfig: Record<
    VocabQuestionCategory,
    {
      tabLabel: string;
      title: string;
      subtitle: string;
      progress: typeof meaningProgress;
      tests: VocabTestDefinition[];
    }
  > = {
    daily_everyday: {
      tabLabel: `${isEn ? 'Daily Words & Verbs' : 'Alltag & Verben'} (${VOCAB_DAILY_TESTS.length})`,
      title: isEn ? 'Daily Words & Irregular Verbs' : 'Alltagswörter & Verben',
      subtitle: isEn
        ? `${VOCAB_DAILY_TESTS.length} tests · ${totalDailyItems} regular everyday words & essential irregular verbs`
        : `${VOCAB_DAILY_TESTS.length} Tests · ${totalDailyItems} häufige Alltagswörter & unregelmäßige Verben`,
      progress: dailyProgress,
      tests: filterList(VOCAB_DAILY_TESTS),
    },
    meaning_match: {
      tabLabel: `${isEn ? 'B1 Meanings' : 'B1-Bedeutungen'} (${VOCAB_MEANING_TESTS.length})`,
      title: isEn ? 'English Meaning Tests' : 'Englische Bedeutungen',
      subtitle: isEn
        ? `${VOCAB_MEANING_TESTS.length} tests · ${totalMeaningItems} core B1 exam words & false friends`
        : `${VOCAB_MEANING_TESTS.length} Tests · ${totalMeaningItems} zentrale telc-B1-Wörter & Falsche Freunde`,
      progress: meaningProgress,
      tests: filterList(VOCAB_MEANING_TESTS),
    },
    verb_preposition: {
      tabLabel: `${isEn ? 'Verbs + Prep' : 'Verben + Präp.'} (${VOCAB_VERB_PREP_TESTS.length})`,
      title: isEn ? 'Verbs + Prepositions Tests' : 'Verben mit Präposition',
      subtitle: isEn
        ? `${VOCAB_VERB_PREP_TESTS.length} tests · ${totalVerbPrepItems} telc B1 prepositions, cases & wo-/da- drills`
        : `${VOCAB_VERB_PREP_TESTS.length} Tests · ${totalVerbPrepItems} B1-Präpositionen, Kasus & wo-/da-Übungen`,
      progress: verbPrepProgress,
      tests: filterList(VOCAB_VERB_PREP_TESTS),
    },
    petra_book: {
      tabLabel: `${isEn ? 'Petra Book' : 'Petra-Buch'} (${VOCAB_PETRA_TESTS.length})`,
      title: isEn ? 'Petra Book Vocabulary' : 'Petra-Buch Wortschatz',
      subtitle: isEn
        ? `${VOCAB_PETRA_TESTS.length} tests · ${totalPetraItems} high-frequency B1 words directly from the Petra book`
        : `${VOCAB_PETRA_TESTS.length} Tests · ${totalPetraItems} prüfungsrelevante B1-Wörter direkt aus dem Petra-Buch`,
      progress: petraProgress,
      tests: filterList(VOCAB_PETRA_TESTS),
    },
    extreme_important: {
      tabLabel: `${isEn ? 'Extreme B1' : 'Extrem B1'} (${VOCAB_EXTREME_TESTS.length})`,
      title: isEn
        ? 'Extreme Important B1 Mastery Tests'
        : 'Extrem wichtiges B1-Prüfungswissen',
      subtitle: isEn
        ? `${VOCAB_EXTREME_TESTS.length} capstone tests · ${totalExtremeItems} high-stakes connectors, official/contract words & B1 traps`
        : `${VOCAB_EXTREME_TESTS.length} Meistertests · ${totalExtremeItems} zentrale Konnektoren, Vertragsbegriffe & B1-Fallen`,
      progress: extremeProgress,
      tests: filterList(VOCAB_EXTREME_TESTS),
    },
  };

  const activeSection = trackConfig[activeTrack];
  const visibleTests = activeSection.tests;

  return (
    <div
      lang={locale}
      className="studio-backdrop flex min-h-dvh flex-col text-slate-900"
    >
      <SiteNavbar user={user} />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6">
        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-950"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isEn ? 'Home' : 'Start'}</span>
              </Link>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="inline-flex h-8 items-center justify-center rounded-lg bg-indigo-600 px-2.5 text-xs font-extrabold tracking-tight text-white">
                  {isEn ? 'Vocab' : 'Wortschatz'}
                </span>
                <h1 className="studio-heading text-[clamp(1.6rem,1.25rem+1.3vw,2.05rem)] font-semibold tracking-[-0.025em] text-slate-950">
                  {isEn
                    ? `Vocabulary & Verbs ${selectedLevel}`
                    : `Wortschatz & Verben ${selectedLevel}`}
                </h1>
                <CefrLevelSelect
                  id="vocab-level-select"
                  value={selectedLevel}
                  onChange={setSelectedLevel}
                  availableLevels={VOCAB_AVAILABLE_LEVELS}
                  isEn={isEn}
                />
                {!isSelectedLevelReady && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-600/15">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    {isEn ? 'Coming soon' : 'Demnächst'}
                  </span>
                )}
              </div>
              <p className="studio-prose mt-1.5 text-sm text-slate-500">
                {isSelectedLevelReady
                  ? isEn
                    ? 'Dedicated English meaning tests and B1 exam verb + preposition tests.'
                    : 'Getrennte Tests für englische Wortbedeutungen und prüfungsrelevante Verben mit Präposition.'
                  : isEn
                    ? `Vocabulary sets for ${selectedLevel} are coming soon.`
                    : `Wortschatz-Sets für Niveau ${selectedLevel} erscheinen demnächst.`}
              </p>
            </div>

            {isSelectedLevelReady && authReady && user && (
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-slate-900/[0.08] bg-white px-3.5 py-1 font-mono text-xs font-semibold whitespace-nowrap text-slate-800 shadow-2xs tabular-nums"
                  title={
                    isEn
                      ? 'Total distinct vocabulary sets completed'
                      : 'Insgesamt absolvierte Wortschatz-Tests'
                  }
                >
                  <CheckCircle2
                    className={`h-3.5 w-3.5 ${
                      progress.completed > 0
                        ? 'text-emerald-600'
                        : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{progress.label}</span>
                  <span className="font-sans font-medium text-slate-500">
                    {isEn ? 'given' : 'absolviert'}
                  </span>
                </span>
                <Link
                  href="/history"
                  className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-slate-900/[0.08] bg-white px-3.5 py-1 text-xs font-medium whitespace-nowrap text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 hover:text-slate-950"
                >
                  <span>{isEn ? 'Past results' : 'Ergebnisse'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>

          {!isSelectedLevelReady ? (
            <div className="studio-card flex flex-wrap items-center justify-between gap-4 rounded-3xl border-amber-200/80 bg-amber-50/70 px-6 py-5">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-slate-950">
                    {isEn
                      ? `Vocabulary & Verbs ${selectedLevel} — Coming soon`
                      : `Wortschatz & Verben ${selectedLevel} — Demnächst verfügbar`}
                  </h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    {isEn
                      ? `Practice sets covering English meanings and prepositional verbs for level ${selectedLevel} are currently in preparation.`
                      : `Testsets zu englischen Bedeutungen und Verben mit Präposition für Niveau ${selectedLevel} werden derzeit erstellt.`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLevel('B1')}
                className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-indigo-600"
              >
                <span>
                  {isEn
                    ? `Back to B1 (${VOCAB_TESTS.length} tests ready)`
                    : `Zu B1 wechseln (${VOCAB_TESTS.length} Tests verfügbar)`}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <>
              {authReady && !user && (
                <LoginRequiredBanner
                  redirectUrl="/vocab"
                  isEn={isEn}
                  exampleRatio={`3/${VOCAB_TESTS.length}`}
                />
              )}

              {/* Track Tabs (No "All" option) & Search Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-slate-900/[0.06] bg-white p-1 shadow-2xs sm:rounded-full">
                  {(
                    [
                      'daily_everyday',
                      'meaning_match',
                      'verb_preposition',
                      'petra_book',
                      'extreme_important',
                    ] as const
                  ).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveTrack(key)}
                      className={`rounded-full px-3.5 py-1 text-xs font-medium whitespace-nowrap transition ${
                        activeTrack === key
                          ? 'bg-slate-950 text-white'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {trackConfig[key].tabLabel}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-60">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={isEn ? 'Search sets…' : 'Sets suchen…'}
                    aria-label={
                      isEn ? 'Filter vocabulary tests' : 'Wortschatz-Tests filtern'
                    }
                    className="w-full rounded-full border border-slate-900/[0.09] bg-white py-1.5 pr-4 pl-9 text-xs text-slate-900 shadow-2xs placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              <section
                aria-labelledby={`vocab-heading-${activeTrack}`}
                className="studio-card overflow-hidden rounded-3xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-6 py-4">
                  <div>
                    <h2
                      id={`vocab-heading-${activeTrack}`}
                      className="text-sm font-semibold text-slate-950"
                    >
                      {activeSection.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {activeSection.subtitle}
                    </p>
                  </div>
                  {authReady && user && (
                    <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold whitespace-nowrap text-slate-700 tabular-nums">
                      {activeSection.progress.label}{' '}
                      {isEn ? 'given' : 'absolviert'}
                    </span>
                  )}
                </div>

                {activeTrack === 'extreme_important' && (
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 border-b px-6 py-2.5 text-xs ${
                      authReady &&
                      user &&
                      practiceProgress.completed >= practiceProgress.total
                        ? 'border-emerald-100 bg-emerald-50/60 text-emerald-900'
                        : 'border-amber-100 bg-amber-50/70 text-amber-900'
                    }`}
                  >
                    <span className="font-medium">
                      {authReady && user
                        ? practiceProgress.completed >= practiceProgress.total
                          ? isEn
                            ? `All ${practiceProgress.total}/${practiceProgress.total} practice vocab sets completed — ready for Extreme B1!`
                            : `Alle ${practiceProgress.total}/${practiceProgress.total} Übungssets abgeschlossen — bereit für Extrem B1!`
                          : isEn
                            ? `Solve after finishing all 3 practice tabs (${practiceProgress.label} practice sets completed).`
                            : `Am besten nach Abschluss der 3 Übungsbereiche lösen (${practiceProgress.label} Übungssets absolviert).`
                        : isEn
                          ? `Recommended after completing all ${practiceProgress.total} practice vocab sets.`
                          : `Empfohlen nach Abschluss aller ${practiceProgress.total} Übungssets.`}
                    </span>
                    {authReady &&
                      user &&
                      practiceProgress.completed < practiceProgress.total && (
                        <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-800 ring-1 ring-amber-600/15 tabular-nums">
                          {practiceProgress.label}{' '}
                          {isEn ? 'practice done' : 'Übung fertig'}
                        </span>
                      )}
                  </div>
                )}

                {visibleTests.length === 0 ? (
                  <div className="px-6 py-14 text-center text-sm text-slate-500">
                    {isEn
                      ? 'No matching tests in this track.'
                      : 'Keine passenden Tests in diesem Bereich.'}
                  </div>
                ) : (
                  <ul className="divide-y divide-slate-100">
                    {visibleTests.map((test, idx) => {
                      const bestLocal = user
                        ? getBestSubmittedVocabAttemptForTest(attempts, test.id)
                        : null;
                      const bestLocalScore = bestLocal
                        ? getVocabAttemptDisplayScore(bestLocal)
                        : null;
                      const synced = user
                        ? syncedVocabMarks[test.id]
                        : undefined;
                      const localTs = bestLocal
                        ? Date.parse(
                            bestLocal.submittedAt ?? bestLocal.startedAt
                          ) || 0
                        : -1;
                      const syncedTs = synced ? Date.parse(synced.s) || 0 : -1;
                      const preferLocal =
                        Boolean(bestLocal && bestLocalScore) &&
                        (!synced ||
                          bestLocal!.id === synced.a ||
                          isBetterScoreCandidate(
                            bestLocalScore!.points,
                            localTs,
                            synced.p,
                            syncedTs
                          ));
                      const scoreDisplay =
                        preferLocal && bestLocalScore
                          ? bestLocalScore
                          : synced
                            ? getDisplayScoreFromSyncedMark(synced)
                            : null;
                      const reviewAttemptId =
                        preferLocal && bestLocal
                          ? bestLocal.id
                          : (synced?.a ?? bestLocal?.id);
                      const rowNum = String(idx + 1).padStart(2, '0');

                      return (
                        <li
                          key={test.id}
                          className="group flex flex-wrap items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-slate-50/70"
                        >
                          <div className="flex min-w-0 flex-1 items-center gap-4">
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100/90 font-mono text-xs font-semibold text-slate-600 tabular-nums transition-colors group-hover:bg-slate-950 group-hover:text-white">
                              {rowNum}
                            </span>
                            <div className="min-w-0">
                              <div className="truncate text-sm font-semibold text-slate-950">
                                {isEn ? test.titleEn : test.titleDe}
                              </div>
                              <div className="truncate text-xs text-slate-500">
                                {isEn ? test.themeEn : test.themeDe}
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 whitespace-nowrap">
                            {scoreDisplay && reviewAttemptId && (
                              <Link
                                href={`/vocab/results/${reviewAttemptId}`}
                                aria-label={
                                  isEn
                                    ? `${scoreDisplay.points} / ${scoreDisplay.maxPoints} pts — View results`
                                    : `${scoreDisplay.points} / ${scoreDisplay.maxPoints} Pkt. — Ergebnis ansehen`
                                }
                                className="inline-flex rounded-full"
                              >
                                <ScoreMarksBadge
                                  points={scoreDisplay.points}
                                  maxPoints={scoreDisplay.maxPoints}
                                  tierInfo={scoreDisplay.tierInfo}
                                  locale={locale}
                                  showTierLabel={false}
                                  interactive
                                />
                              </Link>
                            )}

                            {authReady && user && reviewAttemptId && (
                              <Link
                                href={`/vocab/results/${reviewAttemptId}`}
                                className="inline-flex min-h-8 items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950"
                              >
                                {isEn ? 'Review' : 'Lösungen'}
                              </Link>
                            )}

                            {!authReady ? (
                              <button
                                type="button"
                                disabled
                                className="inline-flex min-h-8 cursor-wait items-center gap-1.5 rounded-full bg-slate-200 px-4 py-1 text-xs font-semibold text-slate-500"
                              >
                                <span>{isEn ? 'Checking…' : 'Prüfe…'}</span>
                              </button>
                            ) : user ? (
                              <Link
                                href={`/vocab/${test.id}`}
                                onClick={() => prepareVocabRetake(user.id, test.id)}
                                className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-slate-950 px-4 py-1 text-xs font-semibold text-white transition-colors hover:bg-indigo-600"
                              >
                                <span>
                                  {scoreDisplay
                                    ? isEn
                                      ? 'Retake'
                                      : 'Neu starten'
                                    : isEn
                                      ? 'Start'
                                      : 'Starten'}
                                </span>
                                <ArrowRight
                                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                                  aria-hidden="true"
                                />
                              </Link>
                            ) : (
                              <SignInButton
                                mode="modal"
                                forceRedirectUrl={`/vocab/${test.id}`}
                                signUpForceRedirectUrl={`/vocab/${test.id}`}
                              >
                                <button
                                  type="button"
                                  className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-slate-900/15 bg-white px-4 py-1.5 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:border-slate-950 hover:bg-slate-950 hover:text-white"
                                >
                                  <Lock
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>
                                    {isEn
                                      ? 'Sign in to start'
                                      : 'Anmelden zum Start'}
                                  </span>
                                </button>
                              </SignInButton>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            </>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
