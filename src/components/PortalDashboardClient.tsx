'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Headphones,
  PenLine,
  Search,
} from 'lucide-react';
import type {
  AttemptRecord,
  ExamCategory,
  ExamSummary,
  SafeUser,
} from '@/types/exam';
import { getCategorySpec } from '@/lib/exam-categories';
import { safeFetchJson } from '@/lib/safe-fetch';
import { SiteNavbar } from './SiteNavbar';
import { SiteFooter } from './SiteFooter';
import { useSiteLocale } from './SiteLanguageContext';

interface PortalDashboardClientProps {
  initialUser: SafeUser | null;
  exams: ExamSummary[];
  initialAttempts: AttemptRecord[];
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
  return cleaned;
}

export function PortalDashboardClient({
  initialUser,
  exams,
  initialAttempts,
  view = 'hub',
  initialTrack = 'mock',
}: PortalDashboardClientProps) {
  const router = useRouter();
  const { locale } = useSiteLocale();
  const isEn = locale === 'en';

  const isTrackView = view === 'track';
  const activeTrack = initialTrack;
  const [user, setUser] = useState<SafeUser | null>(initialUser);
  const [query, setQuery] = useState('');
  const [startingExamId, setStartingExamId] = useState<string | null>(null);
  const [launchError, setLaunchError] = useState('');

  const activeTrackMeta =
    TRACK_OPTIONS.find((opt) => opt.id === activeTrack) ?? TRACK_OPTIONS[0];
  const activeSpec = getCategorySpec(activeTrack);

  const trackExams = exams.filter((exam) => exam.category === activeTrack);
  const filteredExams = trackExams.filter((exam) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      exam.title.toLowerCase().includes(q) ||
      exam.subtitle.toLowerCase().includes(q)
    );
  });

  const handleOpenExam = async (examId: string) => {
    setLaunchError('');
    if (user) {
      router.push(`/exam/${examId}/start`);
      return;
    }
    setStartingExamId(examId);
    const res = await safeFetchJson<{ user?: SafeUser }>('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'demo@telc-mock.de',
        password: 'TelcB1Demo!',
      }),
    });
    setStartingExamId(null);

    if (res.ok && res.data?.user) {
      setUser(res.data.user);
      router.push(`/exam/${examId}/start`);
      return;
    }

    if (res.offline) {
      setLaunchError(
        isEn
          ? 'You appear to be offline. Reconnect to start a test.'
          : 'Sie sind momentan offline. Bitte Verbindung prüfen und erneut versuchen.'
      );
      return;
    }

    router.push(`/login?next=${encodeURIComponent(`/exam/${examId}/start`)}`);
  };

  return (
    <div
      lang={locale}
      className="studio-backdrop flex min-h-dvh flex-col text-slate-900"
    >
      <SiteNavbar user={user} onUserChange={setUser} />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6">
        {!isTrackView ? (
          /* Clean 4-Option Hub on /telc */
          <div className="space-y-9">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-950"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isEn ? 'Home' : 'Start'}</span>
                </Link>
                <div className="mt-4 flex items-center gap-3">
                  <span className="inline-flex h-8 items-center justify-center rounded-lg bg-[#CE1329] px-2.5 text-xs font-extrabold tracking-tight text-white">
                    telc
                  </span>
                  <h1 className="studio-heading text-[clamp(1.65rem,1.3rem+1.4vw,2.15rem)] font-semibold tracking-[-0.025em] text-slate-950">
                    telc Deutsch B1
                  </h1>
                </div>
                <p className="studio-prose mt-2 text-sm text-slate-500">
                  {isEn
                    ? 'Select a practice category to open its dedicated test directory.'
                    : 'Wählen Sie eine Kategorie, um die zugehörige Testübersicht zu öffnen.'}
                </p>
              </div>

              {user && (
                <Link
                  href="/history"
                  className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-slate-900/[0.08] bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 hover:text-slate-950"
                >
                  <span>
                    {isEn ? 'Past results' : 'Bisherige Ergebnisse'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {TRACK_OPTIONS.map((opt) => {
                const spec = getCategorySpec(opt.id);
                const count = exams.filter((e) => e.category === opt.id).length;
                const IconComp =
                  opt.id === 'mock'
                    ? Award
                    : opt.id === 'lesen'
                      ? BookOpen
                      : opt.id === 'grammar'
                        ? PenLine
                        : Headphones;

                return (
                  <article
                    key={opt.id}
                    className="studio-card studio-card-interactive group flex flex-col justify-between rounded-3xl p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${opt.iconBgClass}`}
                        >
                          <IconComp className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="rounded-full bg-slate-100/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 tabular-nums">
                          {count} Tests
                        </span>
                      </div>

                      <h2 className="studio-heading mt-6 text-xl font-semibold tracking-[-0.02em] text-slate-950">
                        {isEn ? opt.titleEn : opt.titleDe}
                      </h2>
                      <p className="studio-prose mt-1.5 text-sm leading-relaxed text-slate-500">
                        {isEn ? opt.descEn : opt.descDe}
                      </p>
                    </div>

                    <footer className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {spec.totalMinutes} min · {spec.maxPoints} pts
                      </span>
                      <Link
                        href={`/telc/${opt.id}`}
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
          </div>
        ) : (
          /* Clean Dedicated Test Directory on /telc/[track] */
          <div className="space-y-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/telc"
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
                  return (
                    <Link
                      key={opt.id}
                      href={`/telc/${opt.id}`}
                      aria-current={isActive ? 'page' : undefined}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-500 hover:text-slate-950'
                      }`}
                    >
                      {isEn ? opt.shortLabelEn : opt.shortLabelDe}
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
                  {trackExams.length} Tests · {activeSpec.totalMinutes} min ·{' '}
                  {activeSpec.maxPoints} pts ({isEn ? 'pass' : 'ab'}{' '}
                  {activeSpec.passThreshold})
                </p>
              </div>

              <div className="relative w-full sm:w-64">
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
                  className="w-full rounded-full border border-slate-900/[0.09] bg-white py-2 pr-4 pl-9 text-xs text-slate-900 shadow-2xs placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
                />
              </div>
            </div>

            {launchError && (
              <div
                role="alert"
                className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
              >
                {launchError}
              </div>
            )}

            <section
              aria-labelledby="available-exams-heading"
              className="studio-card overflow-hidden rounded-3xl"
            >
              <h2 id="available-exams-heading" className="sr-only">
                {isEn ? activeTrackMeta.titleEn : activeTrackMeta.titleDe}
              </h2>

              {filteredExams.length === 0 ? (
                <div className="px-6 py-14 text-center text-sm text-slate-500">
                  {isEn
                    ? 'No matching tests found.'
                    : 'Keine passenden Tests gefunden.'}
                </div>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {filteredExams.map((exam, idx) => {
                    const inProgress = user
                      ? initialAttempts.find(
                          (a) =>
                            a.examId === exam.id && a.status === 'in_progress'
                        )
                      : undefined;
                    const rowNumber = String(idx + 1).padStart(2, '0');
                    const isLoading = startingExamId === exam.id;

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

                        <div className="flex items-center gap-2.5">
                          {inProgress && (
                            <Link
                              href={`/attempt/${inProgress.id}`}
                              className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                              {isEn ? 'Resume' : 'Fortsetzen'}
                            </Link>
                          )}

                          {user ? (
                            <Link
                              href={`/exam/${exam.id}/start`}
                              className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-slate-950 px-4 py-1.5 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#CE1329]"
                            >
                              <span>{isEn ? 'Start' : 'Starten'}</span>
                              <ArrowRight
                                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </Link>
                          ) : (
                            <button
                              type="button"
                              disabled={isLoading}
                              onClick={() => handleOpenExam(exam.id)}
                              className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-slate-950 px-4 py-1.5 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#CE1329] disabled:opacity-60"
                            >
                              <span>
                                {isLoading
                                  ? '…'
                                  : isEn
                                    ? 'Start'
                                    : 'Starten'}
                              </span>
                              <ArrowRight
                                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </button>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

            {!user && (
              <p className="text-center text-xs text-slate-400">
                {isEn ? (
                  <>
                    Tests start immediately in demo mode.{' '}
                    <Link
                      href={`/login?next=${encodeURIComponent(`/telc/${activeTrack}`)}`}
                      className="font-medium text-slate-600 underline hover:text-slate-950"
                    >
                      Sign in
                    </Link>{' '}
                    to save personal history.
                  </>
                ) : (
                  <>
                    Tests starten direkt im Demo-Zugang.{' '}
                    <Link
                      href={`/login?next=${encodeURIComponent(`/telc/${activeTrack}`)}`}
                      className="font-medium text-slate-600 underline hover:text-slate-950"
                    >
                      Anmelden
                    </Link>
                    , um eigene Ergebnisse dauerhaft zu sichern.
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
