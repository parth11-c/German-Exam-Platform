'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useClerkAppUser } from '@/lib/clerk-user';
import {
  readSyncedMarksFromClerk,
  readSyncedVocabMarksFromClerk,
} from '@/lib/clerk-marks-sync';
import { useLocalExams } from '@/lib/local-exams';
import { useLocalUserAttempts } from '@/lib/local-attempts';
import { useIsHydrated } from '@/lib/local-store-utils';
import {
  computeCategoryProgress,
  computeVocabProgress,
} from '@/lib/test-progress';
import { useLocalUserVocabAttempts } from '@/lib/vocab-attempts';
import { VOCAB_TESTS } from '@/lib/vocab-bank';
import { SiteNavbar } from './SiteNavbar';
import { SiteFooter } from './SiteFooter';
import { useSiteLocale } from './SiteLanguageContext';

interface LandingHomeClientProps {
  telcExamCount: number;
  vocabTestCount: number;
}

export function LandingHomeClient({
  telcExamCount,
  vocabTestCount,
}: LandingHomeClientProps) {
  const hydrated = useIsHydrated();
  const { isLoaded, user, clerkUser } = useClerkAppUser();
  const authReady = hydrated && isLoaded;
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
  const mockProgress = useMemo(
    () =>
      computeCategoryProgress(
        exams,
        user ? attempts : [],
        user ? syncedMarks : {},
        'mock'
      ),
    [attempts, exams, syncedMarks, user]
  );
  const vocabProgress = useMemo(
    () =>
      computeVocabProgress(
        VOCAB_TESTS,
        user ? vocabAttempts : [],
        user ? syncedVocabMarks : {}
      ),
    [syncedVocabMarks, user, vocabAttempts]
  );
  const { locale } = useSiteLocale();
  const isEn = locale === 'en';

  return (
    <div
      lang={locale}
      className="studio-backdrop flex min-h-dvh flex-col text-slate-900"
    >
      <SiteNavbar user={user} />

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-900/[0.08] bg-white px-3.5 py-1 text-[11px] font-semibold tracking-wider text-slate-500 uppercase shadow-2xs">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-900" />
            {isEn ? 'German Certifications · A1–C2' : 'Deutschprüfungen · A1–C2'}
          </span>

          <h1 className="studio-heading mt-5 text-[clamp(1.9rem,1.4rem+2.2vw,2.75rem)] font-semibold tracking-[-0.03em] text-slate-950">
            {isEn
              ? 'Choose Your Exam Format'
              : 'Wählen Sie Ihr Prüfungsformat'}
          </h1>

          <p className="studio-prose mx-auto mt-3.5 max-w-lg text-sm leading-relaxed text-slate-500 sm:text-base">
            {isEn
              ? 'Focused preparation for official German certifications across levels A1–C2 in a calm, distraction-free exam studio.'
              : 'Gezielte Vorbereitung auf offizielle Deutsch-Zertifikate (A1–C2) in einer ruhigen, authentischen Prüfungsumgebung.'}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* telc Card */}
          <article className="studio-card studio-card-interactive group flex flex-col justify-between rounded-3xl p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 items-center justify-center rounded-xl bg-[#CE1329] px-3 text-sm font-extrabold tracking-tight text-white shadow-xs">
                  telc
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {isEn ? 'Available' : 'Verfügbar'}
                </span>
              </div>

              <h2 className="studio-heading mt-6 text-2xl font-semibold tracking-[-0.02em] text-slate-950">
                telc Deutsch
              </h2>
              <p className="studio-prose mt-2 text-sm leading-relaxed text-slate-500">
                {isEn
                  ? 'Full mock exams plus dedicated Reading, Grammar, Listening, and Writing tests in the authentic digital interface.'
                  : 'Komplette Modelltests sowie separate Übungstests für Lesen, Grammatik, Hören und Schreiben.'}
              </p>
            </div>

            <footer className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
              {authReady && user ? (
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  <strong className="font-semibold text-slate-900">
                    {mockProgress.label}
                  </strong>{' '}
                  {isEn ? 'Full Mocks given' : 'Modelltests absolviert'}
                </span>
              ) : (
                <span className="font-mono text-xs text-slate-400">
                  {telcExamCount} {isEn ? 'Full Mocks · 4 Skills' : 'Modelltests · 4 Module'}
                </span>
              )}
              <Link
                href="/telc"
                className="inline-flex min-h-9 items-center gap-2 rounded-full bg-slate-950 px-4.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#CE1329]"
              >
                <span>{isEn ? 'Choose telc' : 'telc wählen'}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </footer>
          </article>

          {/* Goethe Card */}
          <article className="studio-card studio-card-interactive group flex flex-col justify-between rounded-3xl p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 items-center justify-center rounded-xl bg-emerald-700 px-3 text-sm font-bold tracking-tight text-white shadow-xs">
                  Goethe
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  {isEn ? 'Coming Soon' : 'In Vorbereitung'}
                </span>
              </div>

              <h2 className="studio-heading mt-6 text-2xl font-semibold tracking-[-0.02em] text-slate-950">
                Goethe-Zertifikat
              </h2>
              <p className="studio-prose mt-2 text-sm leading-relaxed text-slate-500">
                {isEn
                  ? 'Modular format reference across Reading, Listening, Writing, and Speaking.'
                  : 'Modulare Prüfungsübersicht für Lesen, Hören, Schreiben und Sprechen.'}
              </p>
            </div>

            <footer className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
              <span className="font-mono text-xs text-slate-400">
                {isEn ? '4 Modules' : '4 Module'}
              </span>
              <Link
                href="/goethe"
                className="inline-flex min-h-9 items-center gap-2 rounded-full border border-slate-200 bg-white px-4.5 py-2 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <span>{isEn ? 'View Overview' : 'Übersicht'}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </footer>
          </article>
        </div>

        {/* Highlighted Vocab Quick-Access Line */}
        <div className="mt-8 flex justify-center">
          <p className="inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2 rounded-2xl border border-slate-900/[0.08] bg-white px-5 py-2.5 text-center text-sm text-slate-600 shadow-2xs sm:rounded-full">
            <span>{isEn ? 'Having problems in' : 'Probleme im'}</span>
            <Link
              href="/vocab"
              className="inline-flex items-center gap-1 rounded-md bg-amber-200/90 px-2.5 py-0.5 font-semibold text-slate-950 underline decoration-amber-600/75 decoration-2 underline-offset-4 ring-1 ring-amber-400/50 transition-all hover:-translate-y-0.5 hover:bg-amber-300 hover:shadow-xs"
            >
              <span>{isEn ? 'vocab' : 'Wortschatz'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <span className="text-slate-500">
              {isEn
                ? '? Practise tricky English meanings, verbs + prepositions & multiple meanings.'
                : '? Übe Problemwörter, Verben mit Präpositionen & Mehrdeutigkeiten.'}
            </span>
            <span className="ml-1 rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700 tabular-nums">
              {authReady && user
                ? `${vocabProgress.label}`
                : `${vocabTestCount} Tests`}
            </span>
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
