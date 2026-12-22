'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  Headphones,
  Lock,
  Maximize2,
  Play,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import type { ExamMode } from '@/types/exam';
import { getCategorySpec } from '@/lib/exam-categories';
import { getExamCategoryPointSummary } from '@/lib/scoring';
import { enterFullscreenSafe, exitFullscreenSafe } from '@/lib/fullscreen';
import { useClerkAppUser } from '@/lib/clerk-user';
import { getLocalExamById } from '@/lib/local-exams';
import { createLocalAttempt } from '@/lib/local-attempts';
import { useIsHydrated } from '@/lib/local-store-utils';
import { SiteNavbar } from '@/components/SiteNavbar';
import { SiteFooter } from '@/components/SiteFooter';
import { useSiteLocale } from '@/components/SiteLanguageContext';

interface ExamPreflightClientProps {
  examId: string;
}

export function ExamPreflightClient({ examId }: ExamPreflightClientProps) {
  const router = useRouter();
  const { locale } = useSiteLocale();
  const isEn = locale === 'en';
  const hydrated = useIsHydrated();
  const { isLoaded, user } = useClerkAppUser();
  const exam = useMemo(
    () => (hydrated ? getLocalExamById(examId) : null),
    [examId, hydrated]
  );
  const audioRef = useRef<HTMLAudioElement>(null);

  const [audioTested, setAudioTested] = useState(false);
  const [rulesConfirmed, setRulesConfirmed] = useState(false);
  const [mode, setMode] = useState<ExamMode>('strict');
  const [isStarting, setIsStarting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    void exitFullscreenSafe();
    const timer = window.setTimeout(() => {
      setIsStarting(false);
      setErrorMsg('');
    }, 0);
    const handlePageRestore = (e: PageTransitionEvent) => {
      if (e.persisted) {
        setIsStarting(false);
        setRulesConfirmed(false);
        setErrorMsg('');
      }
    };
    window.addEventListener('pageshow', handlePageRestore);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pageshow', handlePageRestore);
    };
  }, [examId]);

  useEffect(() => {
    if (!hydrated || !isLoaded) return;
    if (!user) {
      router.replace(
        `/sign-in?redirect_url=${encodeURIComponent(`/exam/${examId}/start`)}`
      );
      return;
    }
    if (!exam) {
      router.replace('/telc');
    }
  }, [exam, examId, hydrated, isLoaded, router, user]);

  if (!hydrated || !isLoaded || !user || !exam) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#EEF1F5] text-sm font-semibold text-slate-600">
        {isEn ? 'Preparing system check…' : 'DIGItelc Systemcheck wird vorbereitet…'}
      </div>
    );
  }

  const spec = getCategorySpec(exam.category);
  const category = spec.id;

  const handlePlayAudioTest = async () => {
    if (!audioRef.current) return;
    try {
      audioRef.current.currentTime = 0;
      await audioRef.current.play();
      setAudioTested(true);
    } catch {
      setErrorMsg(
        isEn
          ? 'Audio could not be played. Please check your browser audio permissions.'
          : 'Audio konnte nicht abgespielt werden. Bitte Browser-Berechtigung prüfen.'
      );
    }
  };

  const handleStartExam = async () => {
    if (!user || !rulesConfirmed || isStarting) return;
    setIsStarting(true);
    setErrorMsg('');

    await enterFullscreenSafe();

    const res = createLocalAttempt(user.id, exam, mode);
    if (!res.attempt) {
      await exitFullscreenSafe();
      setErrorMsg(
        res.error ??
          (isEn ? 'Failed to start exam.' : 'Start fehlgeschlagen.')
      );
      setIsStarting(false);
      return;
    }
    router.push(`/attempt/${res.attempt.id}`);
  };

  return (
    <div
      lang={locale}
      className="studio-backdrop flex min-h-dvh flex-col text-slate-900"
    >
      <SiteNavbar user={user} />

      <main className="mx-auto w-full max-w-3xl flex-1 space-y-5 px-4 py-12 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            href={`/telc/${category}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {isEn ? 'Back to tests' : 'Zurück zu den Tests'}
            </span>
          </Link>
          <span className="font-mono text-xs text-slate-400 tabular-nums">
            {user.name} · {user.candidateNumber}
          </span>
        </div>

        {/* Clean Exam Summary Card */}
        <section className="studio-card rounded-3xl p-7">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <span className="text-xs font-semibold tracking-wide text-[#CE1329] uppercase">
                telc Deutsch {exam.level} ·{' '}
                {category === 'mock'
                  ? isEn
                    ? 'Full Mock Exam'
                    : 'Kompletter Modelltest'
                  : category === 'lesen'
                    ? isEn
                      ? 'Lesen (Part 1–3)'
                      : 'Lesen (Teil 1–3)'
                    : category === 'grammar'
                      ? isEn
                        ? 'Grammar (SB 1 & 2)'
                        : 'Grammatik (SB 1 & 2)'
                      : category === 'writing'
                        ? isEn
                          ? 'Writing (Letter / Email)'
                          : 'Schriftlicher Ausdruck'
                        : isEn
                          ? 'Listening (Part 1–3)'
                          : 'Hörverstehen (Teil 1–3)'}
              </span>
              <h1 className="studio-heading mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-slate-950">
                {exam.title.replace(/^telc Deutsch B1\s*·\s*/i, '')}
              </h1>
              <p className="mt-1 text-xs text-slate-500">{exam.subtitle}</p>
            </div>
            <div className="text-right font-mono text-xs text-slate-500 tabular-nums">
              {(() => {
                const ptSummary = getExamCategoryPointSummary(
                  exam.content,
                  category
                );
                return (
                  <>
                    <div className="font-semibold text-slate-950">
                      {spec.totalMinutes} min · {ptSummary.maxPoints} pts
                    </div>
                    <div>
                      {isEn ? 'Pass mark' : 'Ab'} {ptSummary.passThreshold} /{' '}
                      {ptSummary.maxPoints}
                    </div>
                  </>
                );
              })()}
            </div>
          </div>

          {category === 'writing' && (() => {
            const ptSummary = getExamCategoryPointSummary(
              exam.content,
              category
            );
            return (
              <div className="mt-5 grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
                <div className="rounded-2xl bg-slate-50/90 px-4 py-3">
                  <div className="font-semibold text-slate-950">
                    {isEn ? 'Task Format' : 'Aufgabentyp'}
                  </div>
                  <div className="mt-0.5 text-slate-500">
                    {isEn
                      ? `Reply to ${exam.content.sa.senderName} · ${exam.content.sa.leitpunkte.length} points`
                      : `Antwort an ${exam.content.sa.senderName} · ${exam.content.sa.leitpunkte.length} Leitpunkte`}
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50/90 px-4 py-3">
                  <div className="font-semibold text-slate-950">
                    {isEn ? 'Target Length' : 'Empfohlene Länge'}
                  </div>
                  <div className="mt-0.5 font-mono text-slate-500 tabular-nums">
                    {exam.content.sa.targetWordsMin}–
                    {exam.content.sa.targetWordsMax}{' '}
                    {isEn ? 'words' : 'Wörter'}
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50/90 px-4 py-3">
                  <div className="font-semibold text-slate-950">
                    {isEn ? 'Scoring Criteria' : 'Bewertung'}
                  </div>
                  <div className="mt-0.5 font-mono text-slate-500 tabular-nums">
                    30 min · {ptSummary.writingMax} pts (≥{' '}
                    {ptSummary.passThreshold})
                  </div>
                </div>
              </div>
            );
          })()}

          {category === 'mock' && (() => {
            const ptSummary = getExamCategoryPointSummary(
              exam.content,
              category
            );
            return (
              <div className="mt-5 grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
                <div className="rounded-2xl bg-slate-50/90 px-4 py-3">
                  <div className="font-semibold text-slate-950">
                    {isEn ? 'Reading & Grammar' : 'Lesen & SB'}
                  </div>
                  <div className="mt-0.5 font-mono text-slate-500 tabular-nums">
                    90 min · {ptSummary.readingLanguageMax} pts
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50/90 px-4 py-3">
                  <div className="font-semibold text-slate-950">
                    {isEn ? 'Listening' : 'Hörverstehen'}
                  </div>
                  <div className="mt-0.5 font-mono text-slate-500 tabular-nums">
                    30 min · {ptSummary.listeningMax} pts
                  </div>
                </div>
                <div className="rounded-2xl bg-slate-50/90 px-4 py-3">
                  <div className="font-semibold text-slate-950">
                    {isEn ? 'Writing' : 'Schreiben'}
                  </div>
                  <div className="mt-0.5 font-mono text-slate-500 tabular-nums">
                    30 min · {ptSummary.writingMax} pts
                  </div>
                </div>
              </div>
            );
          })()}
        </section>

        {/* Audio Check (only when test has Listening) */}
        {spec.requiresAudioCheck && (
          <section className="studio-card flex flex-wrap items-center justify-between gap-4 rounded-3xl px-7 py-5">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <Headphones className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-slate-950">
                  {isEn ? 'Audio Check' : 'Audiotest'}
                </h2>
                <p className="text-xs text-slate-500">
                  {isEn
                    ? 'Test your headphones before starting.'
                    : 'Kopfhörer vor dem Start kurz testen.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <audio
                ref={audioRef}
                src="/audio/audiocheck.m4a"
                preload="auto"
                onError={() =>
                  setErrorMsg(
                    isEn
                      ? 'Test audio could not be loaded.'
                      : 'Testansage konnte nicht geladen werden.'
                  )
                }
              />
              <button
                type="button"
                onClick={handlePlayAudioTest}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-slate-50"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isEn ? 'Play test' : 'Abspielen'}</span>
              </button>
              {audioTested && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  {isEn ? 'OK' : 'Geprüft'}
                </span>
              )}
            </div>
          </section>
        )}

        {/* Mode Selection & Start */}
        <section className="studio-card space-y-5 rounded-3xl p-7">
          <div>
            <h2 className="mb-3.5 text-sm font-semibold text-slate-950">
              {isEn ? 'Exam Mode' : 'Prüfungsmodus'}
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setMode('strict')}
                className={`flex flex-col rounded-2xl border p-4 text-left transition-all ${
                  mode === 'strict'
                    ? 'border-slate-900 bg-slate-50/90 shadow-2xs'
                    : 'border-slate-200/80 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-950">
                  <Lock
                    className="h-3.5 w-3.5 text-[#CE1329]"
                    aria-hidden="true"
                  />
                  <span>
                    {isEn ? 'Official Mode (Strict)' : 'Originalmodus (Streng)'}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-500">
                  {spec.requiresAudioCheck
                    ? isEn
                      ? `Timed (${spec.totalMinutes} min) · Listening replays locked.`
                      : `Mit Timer (${spec.totalMinutes} Min.) · Feste Audio-Wiedergabe.`
                    : isEn
                      ? `Timed (${spec.totalMinutes} min) · Authentic exam rules.`
                      : `Mit Timer (${spec.totalMinutes} Min.) · Originalbedingungen.`}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setMode('practice')}
                className={`flex flex-col rounded-2xl border p-4 text-left transition-all ${
                  mode === 'practice'
                    ? 'border-slate-900 bg-slate-50/90 shadow-2xs'
                    : 'border-slate-200/80 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-950">
                  <Volume2
                    className="h-3.5 w-3.5 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span>{isEn ? 'Practice Mode' : 'Übungsmodus'}</span>
                </div>
                <p className="mt-1.5 text-xs text-slate-500">
                  {spec.requiresAudioCheck
                    ? isEn
                      ? 'Relaxed navigation with unlimited audio replays.'
                      : 'Freie Navigation und unbegrenzte Audiowiederholung.'
                    : category === 'writing'
                      ? isEn
                        ? 'Draft freely at your own pace; evaluate against official B1 rubric & sample email afterwards.'
                        : 'Schreiben ohne Zeitdruck; anschließend Auswertung nach B1-Kriterien & Musterlösung.'
                      : isEn
                        ? 'Relaxed navigation with instant post-test explanations.'
                        : 'Freie Navigation mit vollständigen Erklärungen nach Abgabe.'}
                </p>
              </button>
            </div>
          </div>

          <div className="space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
            <label className="flex cursor-pointer items-start gap-2.5">
              <input
                type="checkbox"
                checked={rulesConfirmed}
                onChange={(e) => setRulesConfirmed(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#CE1329]"
              />
              <span>
                {(() => {
                  const ptSummary = getExamCategoryPointSummary(
                    exam.content,
                    category
                  );
                  return isEn
                    ? `I'm ready to begin (${spec.totalMinutes} min · pass mark ${ptSummary.passThreshold}/${ptSummary.maxPoints} pts).`
                    : `Ich bestätige die Testbedingungen (${spec.totalMinutes} Min. · Bestehen ab ${ptSummary.passThreshold}/${ptSummary.maxPoints} Pkt.).`;
                })()}
              </span>
            </label>
            <p className="flex items-center gap-2 text-slate-500">
              <Maximize2 className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              <span>
                {isEn
                  ? 'Starts automatically in fullscreen and exits fullscreen when finished.'
                  : 'Startet automatisch im Vollbildmodus und beendet ihn nach der Abgabe.'}
              </span>
            </p>
          </div>

          {errorMsg && (
            <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {errorMsg}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
              <ShieldCheck
                className="h-3.5 w-3.5 text-emerald-600"
                aria-hidden="true"
              />
              {isEn ? 'Saved locally on device' : 'Lokal auf Gerät gespeichert'}
            </span>
            <button
              type="button"
              disabled={!rulesConfirmed || isStarting}
              onClick={handleStartExam}
              className="min-h-10 rounded-full bg-slate-950 px-6 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#CE1329] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isStarting
                ? isEn
                  ? 'Starting…'
                  : 'Wird gestartet…'
                : isEn
                  ? 'Start Exam Now'
                  : 'Prüfung jetzt starten'}
            </button>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
