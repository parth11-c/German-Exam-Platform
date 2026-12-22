'use client';

import React, { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { SignInButton } from '@clerk/nextjs';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Headphones,
  Lock,
  Mail,
  PenLine,
  Search,
} from 'lucide-react';
import type { ExamCategory, ExamSource } from '@/types/exam';
import { getCategorySpec } from '@/lib/exam-categories';
import { exitFullscreenSafe } from '@/lib/fullscreen';
import { useClerkAppUser } from '@/lib/clerk-user';
import {
  getDisplayScoreFromSyncedMark,
  readSyncedMarksFromClerk,
} from '@/lib/clerk-marks-sync';
import { useLocalExams } from '@/lib/local-exams';
import { useLocalUserAttempts } from '@/lib/local-attempts';
import { useIsHydrated } from '@/lib/local-store-utils';
import { computeAllCategoryProgress } from '@/lib/test-progress';
import {
  extractExamOrderNumber,
  getAttemptDisplayScore,
  getAttemptTimestamp,
  getBestSubmittedAttemptForExam,
  isBetterScoreCandidate,
} from '@/lib/scoring';
import {
  CefrLevelSelect,
  getCefrLevelMeta,
  type CefrLevel,
} from './CefrLevelSelect';
import {
  ExamSourceSelect,
  getExamSourceMeta,
  normalizeExamSource,
} from './ExamSourceSelect';
import { LoginRequiredBanner } from './LoginRequiredBanner';
import { ScoreMarksBadge } from './ScoreMarksBadge';
import { SiteNavbar } from './SiteNavbar';
import { SiteFooter } from './SiteFooter';
import { useSiteLocale } from './SiteLanguageContext';
import { TestProgressBar } from './TestProgressBar';

interface PortalDashboardClientProps {
  view?: 'hub' | 'track';
  initialTrack?: ExamCategory;
}

interface TrackMeta {
  id: ExamCategory;
  shortLabelEn: string;
  shortLabelDe: string;
  titleDe: string;
  titleEn: string;
  ctaDe: string;
  ctaEn: string;
  descDe: string;
  descEn: string;
  iconBgClass: string;
}

const TELC_AVAILABLE_LEVELS: readonly CefrLevel[] = ['B1'];

const TRACK_OPTIONS: TrackMeta[] = [
  {
    id: 'mock',
    shortLabelEn: 'Full Mock',
    shortLabelDe: 'Komplett',
    titleDe: 'Komplette Mock Tests',
    titleEn: 'Full Mock Tests',
    ctaDe: 'Mock Tests öffnen',
    ctaEn: 'Open Mock Tests',
    descDe: 'Vollständige Prüfungen: Lesen, Grammatik, Hören & Schreiben.',
    descEn: 'Complete exams: Reading, Grammar, Listening & Writing.',
    iconBgClass: 'bg-red-50 text-[#CE1329]',
  },
  {
    id: 'lesen',
    shortLabelEn: 'Lesen',
    shortLabelDe: 'Lesen',
    titleDe: 'Lesen Tests',
    titleEn: 'Lesen Tests',
    ctaDe: 'Lesen-Tests öffnen',
    ctaEn: 'Open Lesen Tests',
    descDe: 'Leseverstehen Teil 1 bis 3 als eigenständiger Test.',
    descEn: 'Reading comprehension covering Part 1 to Part 3.',
    iconBgClass: 'bg-sky-50 text-sky-700',
  },
  {
    id: 'grammar',
    shortLabelEn: 'Grammar',
    shortLabelDe: 'Grammatik',
    titleDe: 'Grammar Tests',
    titleEn: 'Grammar Tests',
    ctaDe: 'Grammatik-Tests öffnen',
    ctaEn: 'Open Grammar Tests',
    descDe: 'Sprachbausteine Teil 1 und Teil 2 separat trainieren.',
    descEn: 'Dedicated Sprachbausteine Part 1 & Part 2 practice.',
    iconBgClass: 'bg-indigo-50 text-indigo-700',
  },
  {
    id: 'listening',
    shortLabelEn: 'Listening',
    shortLabelDe: 'Hören',
    titleDe: 'Listening Tests',
    titleEn: 'Listening Tests',
    ctaDe: 'Hörverstehen öffnen',
    ctaEn: 'Open Listening Tests',
    descDe: 'Hörverstehen Teil 1 bis 3 mit direkter Audiowiedergabe.',
    descEn: 'Listening comprehension Part 1–3 with direct audio.',
    iconBgClass: 'bg-emerald-50 text-emerald-700',
  },
  {
    id: 'writing',
    shortLabelEn: 'Writing',
    shortLabelDe: 'Schreiben',
    titleDe: 'Writing Tests',
    titleEn: 'Writing Tests',
    ctaDe: 'Schreiben-Tests öffnen',
    ctaEn: 'Open Writing Tests',
    descDe: 'Schriftlicher Ausdruck: Brief oder E-Mail zu 4 Leitpunkten.',
    descEn: 'Written expression: letter or email covering 4 bullet points.',
    iconBgClass: 'bg-violet-50 text-violet-700',
  },
];

function formatCleanExamTitle(title: string): string {
  return title.replace(/^telc Deutsch B1\s*·\s*/i, '').trim();
}

function formatCleanExamSubtitle(
  subtitle: string,
  category: ExamCategory,
  isEn: boolean
): string {
  const cleaned = subtitle.replace(/^Zertifikat Deutsch\s*·\s*/i, '').trim();
  if (cleaned.includes('Mit Erfolg Format') || cleaned.includes('Kurztest')) {
    return cleaned;
  }
  if (category === 'grammar') {
    return isEn
      ? 'Sprachbausteine Part 1 & 2 · 20 gaps'
      : 'Sprachbausteine Teil 1 & 2 · 20 Lücken';
  }
  if (category === 'listening') {
    return isEn
      ? 'Listening Part 1–3 · 20 items'
      : 'Hörverstehen Teil 1–3 · 20 Aussagen';
  }
  if (category === 'writing') {
    const scenario = cleaned
      .replace(/^Schriftlicher Ausdruck\s*·\s*/i, '')
      .trim();
    return isEn
      ? `Writing (Letter / Email) · ${scenario} · 45 pts`
      : `Schriftlicher Ausdruck · ${scenario} · 45 Pkt.`;
  }
  return cleaned;
}

const EXAM_SOURCE_STORAGE_KEY = 'telc_exam_source_v1';
const EXAM_SOURCE_EVENT = 'telc-exam-source-change';

function subscribeExamSource(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(EXAM_SOURCE_EVENT, callback);
  window.addEventListener('storage', callback);
  window.addEventListener('popstate', callback);
  return () => {
    window.removeEventListener(EXAM_SOURCE_EVENT, callback);
    window.removeEventListener('storage', callback);
    window.removeEventListener('popstate', callback);
  };
}

function getExamSourceSnapshot(): ExamSource {
  if (typeof window === 'undefined') return 'petra';
  try {
    const paramSource = new URLSearchParams(window.location.search).get('source');
    if (
      paramSource === 'petra' ||
      paramSource === 'pruefungstraining' ||
      paramSource === 'mit_erfolg'
    ) {
      return paramSource;
    }
    const saved = window.localStorage.getItem(EXAM_SOURCE_STORAGE_KEY);
    if (
      saved === 'petra' ||
      saved === 'pruefungstraining' ||
      saved === 'mit_erfolg'
    ) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'petra';
}

function getExamSourceServerSnapshot(): ExamSource {
  return 'petra';
}

export function PortalDashboardClient({
  view = 'hub',
  initialTrack = 'mock',
}: PortalDashboardClientProps) {
  const { locale } = useSiteLocale();
  const isEn = locale === 'en';

  const isTrackView = view === 'track';
  const activeTrack = initialTrack;
  const hydrated = useIsHydrated();
  const { isLoaded, user, clerkUser } = useClerkAppUser();
  const authReady = hydrated && isLoaded;
  const exams = useLocalExams(false);
  const attempts = useLocalUserAttempts(user?.id);
  const syncedMarks = useMemo(
    () => (user ? readSyncedMarksFromClerk(clerkUser) : {}),
    [clerkUser, user]
  );
  const [selectedLevel, setSelectedLevel] = useState<CefrLevel>('B1');
  const selectedSource = useSyncExternalStore(
    subscribeExamSource,
    getExamSourceSnapshot,
    getExamSourceServerSnapshot
  );
  const [query, setQuery] = useState('');

  const handleSourceChange = (next: ExamSource) => {
    try {
      window.localStorage.setItem(EXAM_SOURCE_STORAGE_KEY, next);
      const url = new URL(window.location.href);
      url.searchParams.set('source', next);
      window.history.replaceState({}, '', url.toString());
      window.dispatchEvent(new Event(EXAM_SOURCE_EVENT));
    } catch {
      // Ignore storage/history errors
    }
  };

  const sourceExams = useMemo(
    () =>
      exams.filter(
        (exam) => normalizeExamSource(exam.source) === selectedSource
      ),
    [exams, selectedSource]
  );

  const progressByCategory = useMemo(
    () =>
      computeAllCategoryProgress(
        sourceExams,
        user ? attempts : [],
        user ? syncedMarks : {}
      ),
    [attempts, sourceExams, syncedMarks, user]
  );
  const totalCompleted =
    progressByCategory.mock.completed +
    progressByCategory.lesen.completed +
    progressByCategory.grammar.completed +
    progressByCategory.listening.completed +
    progressByCategory.writing.completed;
  const totalAvailable =
    progressByCategory.mock.total +
    progressByCategory.lesen.total +
    progressByCategory.grammar.total +
    progressByCategory.listening.total +
    progressByCategory.writing.total;
  const activeProgress = progressByCategory[activeTrack];
  const selectedLevelMeta = getCefrLevelMeta(selectedLevel);
  const selectedSourceMeta = getExamSourceMeta(selectedSource);
  const isSelectedLevelReady = TELC_AVAILABLE_LEVELS.includes(selectedLevel);
  const sourceQuerySuffix =
    selectedSource === 'petra' ? '' : `?source=${selectedSource}`;

  useEffect(() => {
    void exitFullscreenSafe();
  }, []);

  const activeTrackMeta =
    TRACK_OPTIONS.find((opt) => opt.id === activeTrack) ?? TRACK_OPTIONS[0];
  const activeSpec = getCategorySpec(activeTrack);

  const trackExams = sourceExams
    .filter((exam) => exam.category === activeTrack)
    .sort((a, b) => {
      const aRank = a.title.includes('Kurztest') ? 1 : 0;
      const bRank = b.title.includes('Kurztest') ? 1 : 0;
      if (aRank !== bRank) return aRank - bRank;
      const diff =
        extractExamOrderNumber(a.title, a.id) -
        extractExamOrderNumber(b.title, b.id);
      return diff !== 0 ? diff : a.title.localeCompare(b.title, 'de');
    });
  const filteredExams = trackExams.filter((exam) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      exam.title.toLowerCase().includes(q) ||
      exam.subtitle.toLowerCase().includes(q)
    );
  });

  return (
    <div
      lang={locale}
      className="studio-backdrop flex min-h-dvh flex-col text-slate-900"
    >
      <SiteNavbar user={user} />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6">
        {!isTrackView ? (
          /* Clean 4-Option Hub on /telc */
          <div className="space-y-9">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-950"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isEn ? 'Home' : 'Start'}</span>
                </Link>

                {isSelectedLevelReady && authReady && user && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="inline-flex h-8 items-center gap-1.5 rounded-full border border-slate-900/[0.08] bg-white px-3.5 font-mono text-xs font-semibold text-slate-800 shadow-2xs tabular-nums"
                      title={
                        isEn
                          ? 'Total distinct tests completed across all categories'
                          : 'Insgesamt absolvierte Tests über alle Kategorien'
                      }
                    >
                      <CheckCircle2
                        className={`h-3.5 w-3.5 ${
                          totalCompleted > 0 ? 'text-emerald-600' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span>
                        {totalCompleted}/{totalAvailable}
                      </span>
                      <span className="font-sans font-medium text-slate-500">
                        {isEn ? 'given' : 'absolviert'}
                      </span>
                    </span>
                    <Link
                      href="/history"
                      className="inline-flex h-8 items-center gap-1.5 rounded-full border border-slate-900/[0.08] bg-white px-3.5 text-xs font-medium text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 hover:text-slate-950"
                    >
                      <span>
                        {isEn ? 'Past results' : 'Bisherige Ergebnisse'}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex h-8 items-center justify-center rounded-lg bg-[#CE1329] px-2.5 text-xs font-extrabold tracking-tight text-white shadow-2xs">
                      telc
                    </span>
                    <h1 className="studio-heading text-[clamp(1.65rem,1.3rem+1.4vw,2.15rem)] leading-tight font-semibold tracking-[-0.025em] text-slate-950">
                      telc Deutsch {selectedLevel}
                    </h1>
                    {!isSelectedLevelReady && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-600/15">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                        {isEn ? 'Coming soon' : 'Demnächst'}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <CefrLevelSelect
                      id="telc-level-select"
                      value={selectedLevel}
                      onChange={setSelectedLevel}
                      availableLevels={TELC_AVAILABLE_LEVELS}
                      isEn={isEn}
                    />
                    <ExamSourceSelect
                      id="telc-source-select"
                      value={selectedSource}
                      onChange={handleSourceChange}
                      isEn={isEn}
                    />
                  </div>
                </div>
                <p className="studio-prose mt-2 text-sm text-slate-500">
                  {!isSelectedLevelReady
                    ? isEn
                      ? selectedLevelMeta.telcSubtitleEn
                      : selectedLevelMeta.telcSubtitleDe
                    : isEn
                      ? selectedSourceMeta.subtitleEn
                      : selectedSourceMeta.subtitleDe}
                </p>
              </div>
            </div>

            {isSelectedLevelReady && authReady && !user && (
              <LoginRequiredBanner redirectUrl="/telc" isEn={isEn} />
            )}

            {!isSelectedLevelReady ? (
              <div className="space-y-6">
                <div className="studio-card flex flex-wrap items-center justify-between gap-4 rounded-3xl border-amber-200/80 bg-amber-50/70 px-6 py-5">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="text-sm font-semibold text-slate-950">
                        telc Deutsch {selectedLevel} —{' '}
                        {isEn ? 'Coming soon' : 'Demnächst verfügbar'}
                      </h2>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {isEn
                          ? `Mock exams, reading, grammar, listening, and writing modules for level ${selectedLevel} are currently in preparation.`
                          : `Modelltests sowie die Module Lesen, Grammatik, Hören und Schreiben für das Niveau ${selectedLevel} werden derzeit vorbereitet.`}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedLevel('B1')}
                    className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#CE1329]"
                  >
                    <span>
                      {isEn
                        ? `Back to B1 (${totalAvailable} tests ready)`
                        : `Zu B1 wechseln (${totalAvailable} Tests verfügbar)`}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {TRACK_OPTIONS.map((opt) => {
                    const IconComp =
                      opt.id === 'mock'
                        ? Award
                        : opt.id === 'lesen'
                          ? BookOpen
                          : opt.id === 'grammar'
                            ? PenLine
                            : opt.id === 'writing'
                              ? Mail
                              : Headphones;

                    return (
                      <article
                        key={opt.id}
                        className={`studio-card flex flex-col justify-between rounded-3xl p-7 opacity-85 ${
                          opt.id === 'mock' ? 'sm:col-span-2' : ''
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${opt.iconBgClass}`}
                            >
                              <IconComp className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-600/15">
                              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                              {isEn ? 'Coming soon' : 'Demnächst'}
                            </span>
                          </div>

                          <h3 className="studio-heading mt-6 text-xl font-semibold tracking-[-0.02em] text-slate-950">
                            {selectedLevel} ·{' '}
                            {isEn ? opt.titleEn : opt.titleDe}
                          </h3>
                          <p className="studio-prose mt-1.5 text-sm leading-relaxed text-slate-500">
                            {isEn ? opt.descEn : opt.descDe}
                          </p>
                        </div>

                        <footer className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                          <span className="text-xs font-medium text-slate-400">
                            {isEn
                              ? 'Available soon'
                              : 'In Vorbereitung'}
                          </span>
                          <span className="inline-flex min-h-9 items-center rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-400">
                            {isEn ? 'Coming soon' : 'Demnächst'}
                          </span>
                        </footer>
                      </article>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {TRACK_OPTIONS.map((opt) => {
                const spec = getCategorySpec(opt.id);
                const prog = progressByCategory[opt.id];
                const count = prog.total;
                const IconComp =
                  opt.id === 'mock'
                    ? Award
                    : opt.id === 'lesen'
                      ? BookOpen
                      : opt.id === 'grammar'
                        ? PenLine
                        : opt.id === 'writing'
                          ? Mail
                          : Headphones;

                return (
                  <article
                    key={opt.id}
                    className={`studio-card studio-card-interactive group flex flex-col justify-between rounded-3xl p-7 ${
                      opt.id === 'mock' ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${opt.iconBgClass}`}
                        >
                          <IconComp className="h-5 w-5" aria-hidden="true" />
                        </span>
                        {authReady && user ? (
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                              prog.completed >= count && count > 0
                                ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/15'
                                : prog.completed > 0
                                  ? 'bg-slate-950 text-white'
                                  : 'bg-slate-100/80 text-slate-600'
                            }`}
                          >
                            <span>
                              {prog.label} {isEn ? 'Tests' : 'Tests'}
                            </span>
                          </span>
                        ) : (
                          <span className="rounded-full bg-slate-100/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 tabular-nums">
                            {count} Tests
                          </span>
                        )}
                      </div>

                      <h2 className="studio-heading mt-6 text-xl font-semibold tracking-[-0.02em] text-slate-950">
                        {isEn ? opt.titleEn : opt.titleDe}
                      </h2>
                      <p className="studio-prose mt-1.5 text-sm leading-relaxed text-slate-500">
                        {isEn ? opt.descEn : opt.descDe}
                      </p>

                      {authReady && user && (
                        <div className="mt-4 space-y-1.5">
                          <div className="flex items-center justify-between text-[11px] text-slate-500">
                            <span>
                              {isEn ? 'Tests given' : 'Tests absolviert'}
                            </span>
                            <span className="font-mono font-semibold text-slate-700 tabular-nums">
                              {prog.label} ({prog.percentage}%)
                            </span>
                          </div>
                          <TestProgressBar
                            completed={prog.completed}
                            total={count}
                            percentage={prog.percentage}
                            ariaLabel={`${isEn ? opt.titleEn : opt.titleDe}: ${prog.label}`}
                          />
                        </div>
                      )}
                    </div>

                    <footer className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {spec.totalMinutes} min · {spec.maxPoints} pts
                      </span>
                      <Link
                        href={`/telc/${opt.id}${sourceQuerySuffix}`}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#CE1329]"
                      >
                        <span>{isEn ? opt.ctaEn : opt.ctaDe}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </footer>
                  </article>
                );
              })}
              </div>
            )}
          </div>
        ) : (
          /* Clean Dedicated Test Directory on /telc/[track] */
          <div className="space-y-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/telc${sourceQuerySuffix}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-950"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isEn ? 'All telc categories' : 'Alle Kategorien'}
                </span>
              </Link>

              <nav
                aria-label={isEn ? 'Category switcher' : 'Kategorien'}
                className="flex flex-wrap items-center gap-1 rounded-full border border-slate-900/[0.06] bg-slate-100/70 p-1"
              >
                {TRACK_OPTIONS.map((opt) => {
                  const isActive = opt.id === activeTrack;
                  const optProg = progressByCategory[opt.id];
                  return (
                    <Link
                      key={opt.id}
                      href={`/telc/${opt.id}${sourceQuerySuffix}`}
                      aria-current={isActive ? 'page' : undefined}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-500 hover:text-slate-950'
                      }`}
                    >
                      <span>{isEn ? opt.shortLabelEn : opt.shortLabelDe}</span>
                      {authReady && user && (
                        <span
                          className={`font-mono text-[10px] tabular-nums ${
                            isActive ? 'text-slate-500' : 'text-slate-400'
                          }`}
                        >
                          {optProg.label}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="studio-heading text-[clamp(1.65rem,1.3rem+1.4vw,2.15rem)] font-semibold tracking-[-0.025em] text-slate-950">
                  {isEn ? activeTrackMeta.titleEn : activeTrackMeta.titleDe}
                </h1>
                <p className="mt-1 font-mono text-xs text-slate-500 tabular-nums">
                  {authReady && user ? (
                    <>
                      <span className="font-semibold text-slate-900">
                        {activeProgress.label}
                      </span>{' '}
                      {isEn ? 'Tests given' : 'Tests absolviert'} ·{' '}
                    </>
                  ) : (
                    <>{trackExams.length} Tests · </>
                  )}
                  {activeSpec.totalMinutes} min · {activeSpec.maxPoints} pts (
                  {isEn ? 'pass' : 'ab'} {activeSpec.passThreshold})
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <ExamSourceSelect
                  id="telc-track-source-select"
                  value={selectedSource}
                  onChange={handleSourceChange}
                  isEn={isEn}
                />
                <div className="relative w-full sm:w-56">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={isEn ? 'Filter tests…' : 'Test suchen…'}
                    aria-label={isEn ? 'Filter tests' : 'Tests filtern'}
                    className="h-9 w-full rounded-full border border-slate-900/[0.09] bg-white pr-4 pl-9 text-xs text-slate-900 shadow-2xs placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {authReady && !user && (
              <LoginRequiredBanner
                redirectUrl={`/telc/${activeTrack}`}
                isEn={isEn}
              />
            )}

            <section
              aria-labelledby="available-exams-heading"
              className="studio-card overflow-hidden rounded-3xl"
            >
              <h2 id="available-exams-heading" className="sr-only">
                {isEn ? activeTrackMeta.titleEn : activeTrackMeta.titleDe}
              </h2>

              {authReady && user && (
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/60 px-6 py-3.5">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 ${
                        activeProgress.completed > 0
                          ? 'text-emerald-600'
                          : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-medium text-slate-600">
                      {isEn ? 'Tests given' : 'Gegebene Tests'}:
                    </span>
                    <span className="rounded-full bg-slate-950 px-2.5 py-0.5 font-mono text-xs font-semibold text-white tabular-nums">
                      {activeProgress.label}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                      ({activeProgress.percentage}%)
                    </span>
                  </div>
                  <TestProgressBar
                    completed={activeProgress.completed}
                    total={activeProgress.total}
                    percentage={activeProgress.percentage}
                    ariaLabel={`${isEn ? 'Tests given' : 'Gegebene Tests'}: ${activeProgress.label}`}
                    className="h-2 w-full sm:w-44"
                  />
                </div>
              )}

              {filteredExams.length === 0 ? (
                <div className="px-6 py-14 text-center text-sm text-slate-500">
                  {isEn
                    ? 'No matching tests found.'
                    : 'Keine passenden Tests gefunden.'}
                </div>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {filteredExams.map((exam, idx) => {
                    const bestLocalSubmitted = user
                      ? getBestSubmittedAttemptForExam(
                          attempts,
                          exam.id,
                          activeTrack
                        )
                      : undefined;
                    const bestLocalScore = bestLocalSubmitted
                      ? getAttemptDisplayScore(bestLocalSubmitted, activeTrack)
                      : null;
                    const syncedMark = user ? syncedMarks[exam.id] : undefined;
                    const localTs = bestLocalSubmitted
                      ? getAttemptTimestamp(bestLocalSubmitted)
                      : -1;
                    const syncedTs = syncedMark
                      ? Date.parse(syncedMark.s) || 0
                      : -1;
                    const preferLocal =
                      Boolean(bestLocalSubmitted && bestLocalScore) &&
                      (!syncedMark ||
                        bestLocalSubmitted!.id === syncedMark.a ||
                        isBetterScoreCandidate(
                          bestLocalScore!.points,
                          localTs,
                          syncedMark.p,
                          syncedTs
                        ));
                    const scoreDisplay =
                      preferLocal && bestLocalScore
                        ? bestLocalScore
                        : syncedMark
                          ? getDisplayScoreFromSyncedMark(syncedMark)
                          : null;
                    const reviewAttemptId =
                      preferLocal && bestLocalSubmitted
                        ? bestLocalSubmitted.id
                        : (syncedMark?.a ?? bestLocalSubmitted?.id);
                    const rowNumber = String(idx + 1).padStart(2, '0');

                    return (
                      <li
                        key={exam.id}
                        className="group flex flex-wrap items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-slate-50/70"
                      >
                        <div className="flex min-w-0 items-center gap-4">
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100/90 font-mono text-xs font-semibold text-slate-600 tabular-nums transition-colors group-hover:bg-slate-950 group-hover:text-white">
                            {rowNumber}
                          </span>
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold text-slate-950">
                              {formatCleanExamTitle(exam.title)}
                            </div>
                            <div className="truncate text-xs text-slate-500">
                              {formatCleanExamSubtitle(
                                exam.subtitle,
                                activeTrack,
                                isEn
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          {scoreDisplay && reviewAttemptId && (
                            <Link
                              href={`/results/${reviewAttemptId}`}
                              aria-label={
                                isEn
                                  ? `${scoreDisplay.points} / ${scoreDisplay.maxPoints} pts · ${scoreDisplay.tierInfo.labelEn} — View results`
                                  : `${scoreDisplay.points} / ${scoreDisplay.maxPoints} Pkt. · ${scoreDisplay.tierInfo.labelDe} — Ergebnis ansehen`
                              }
                              className="inline-flex rounded-full"
                            >
                              <ScoreMarksBadge
                                points={scoreDisplay.points}
                                maxPoints={scoreDisplay.maxPoints}
                                tierInfo={scoreDisplay.tierInfo}
                                locale={locale}
                                showTierLabel
                                interactive
                              />
                            </Link>
                          )}

                          {authReady && user && reviewAttemptId && (
                            <Link
                              href={`/results/${reviewAttemptId}`}
                              className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50"
                            >
                              {isEn ? 'Review' : 'Lösungen'}
                            </Link>
                          )}

                          {!authReady ? (
                            <button
                              type="button"
                              disabled
                              className="inline-flex min-h-8 cursor-wait items-center gap-1.5 rounded-full bg-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-500"
                            >
                              <span>{isEn ? 'Checking…' : 'Prüfe…'}</span>
                            </button>
                          ) : user ? (
                            <Link
                              href={`/exam/${exam.id}/start`}
                              className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-slate-950 px-4 py-1.5 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#CE1329]"
                            >
                              <span>
                                {scoreDisplay
                                  ? isEn
                                    ? 'Retake'
                                    : 'Wiederholen'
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
                              forceRedirectUrl={`/exam/${exam.id}/start`}
                              signUpForceRedirectUrl={`/exam/${exam.id}/start`}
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

            {authReady && !user && (
              <p className="text-center text-xs text-slate-400">
                {isEn ? (
                  <>
                    <Link
                      href={`/sign-in?redirect_url=${encodeURIComponent(`/telc/${activeTrack}`)}`}
                      className="font-medium text-slate-600 underline hover:text-slate-950"
                    >
                      Sign in
                    </Link>{' '}
                    to start tests and sync your marks across devices.
                  </>
                ) : (
                  <>
                    <Link
                      href={`/sign-in?redirect_url=${encodeURIComponent(`/telc/${activeTrack}`)}`}
                      className="font-medium text-slate-600 underline hover:text-slate-950"
                    >
                      Anmelden
                    </Link>
                    , um Tests zu starten und Ergebnisse geräteübergreifend zu synchronisieren.
                  </>
                )}
              </p>
            )}
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
