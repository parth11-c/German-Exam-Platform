'use client';

import React, { useRef, useState } from 'react';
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
import type { ExamMode, ExamSummary, SafeUser } from '@/types/exam';
import { SiteNavbar } from '@/components/SiteNavbar';
import { SiteFooter } from '@/components/SiteFooter';
import { useSiteLocale } from '@/components/SiteLanguageContext';

interface ExamPreflightClientProps {
  exam: ExamSummary;
  user: SafeUser;
}

export function ExamPreflightClient({ exam, user }: ExamPreflightClientProps) {
  const router = useRouter();
  const { locale } = useSiteLocale();
  const isEn = locale === 'en';
  const audioRef = useRef<HTMLAudioElement>(null);

  const [audioTested, setAudioTested] = useState(false);
  const [rulesConfirmed, setRulesConfirmed] = useState(false);
  const [mode, setMode] = useState<ExamMode>('strict');
  const [requestKioskFullscreen, setRequestKioskFullscreen] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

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
    if (!rulesConfirmed || isStarting) return;
    setIsStarting(true);
    setErrorMsg('');

    if (requestKioskFullscreen && document.documentElement.requestFullscreen) {
      try {
        await document.documentElement.requestFullscreen();
      } catch {
        // Proceed even if fullscreen is blocked
      }
    }

    try {
      const res = await fetch('/api/attempts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ examId: exam.id, mode }),
      });
      const data = (await res.json()) as {
        attempt?: { id: string };
        error?: string;
      };
      if (!res.ok || !data.attempt) {
        throw new Error(
          data.error ?? (isEn ? 'Failed to start exam.' : 'Start fehlgeschlagen.')
        );
      }
      router.push(`/attempt/${data.attempt.id}`);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : isEn
            ? 'Failed to start exam.'
            : 'Start fehlgeschlagen.'
      );
      setIsStarting(false);
    }
  };

  return (
    <div
      lang={locale}
      className="flex min-h-dvh flex-col bg-[#F8FAFC] text-slate-900"
    >
      <SiteNavbar user={user} />

      <main className="mx-auto w-full max-w-5xl flex-1 space-y-5 px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/telc"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {isEn ? 'Back to telc Tests' : 'Zurück zu den telc Tests'}
            </span>
          </Link>
          <span className="rounded-full bg-slate-200/70 px-3 py-1 text-xs font-semibold text-slate-700">
            {isEn ? 'System Check & Exam Launch' : 'Systemcheck & Prüfungsstart'}
          </span>
        </div>

        {/* Exam Summary Card */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <span className="inline-block rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-bold text-[#CE1329]">
                telc Deutsch - {exam.level} · Zertifikat Deutsch
              </span>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">
                {exam.title}
              </h1>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                {exam.subtitle}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs">
              <div className="font-bold text-slate-500 uppercase">
                {isEn ? 'Candidate' : 'Teilnehmer'}
              </div>
              <div className="mt-0.5 font-bold text-slate-950">{user.name}</div>
              <div className="font-mono text-slate-600">{user.candidateNumber}</div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="text-[11px] font-bold text-slate-500 uppercase">
                {isEn ? 'Subtest 1 · 90 min' : 'Untertest 1 · 90 Min'}
              </div>
              <div className="mt-1 text-sm font-bold text-slate-900">
                Leseverstehen &amp; Sprachbausteine
              </div>
              <p className="mt-0.5 text-xs text-slate-600">
                {isEn ? '40 items · 105 points' : '40 Aufgaben · 105 Punkte'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="text-[11px] font-bold text-slate-500 uppercase">
                {isEn ? 'Subtest 2 · 30 min' : 'Untertest 2 · 30 Min'}
              </div>
              <div className="mt-1 text-sm font-bold text-slate-900">
                Hörverstehen (Teil 1–3)
              </div>
              <p className="mt-0.5 text-xs text-slate-600">
                {isEn ? '20 statements · 75 points' : '20 Aussagen · 75 Punkte'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="text-[11px] font-bold text-slate-500 uppercase">
                {isEn ? 'Subtest 3 · 30 min' : 'Untertest 3 · 30 Min'}
              </div>
              <div className="mt-1 text-sm font-bold text-slate-900">
                Schreiben (Teil 1)
              </div>
              <p className="mt-0.5 text-xs text-slate-600">
                {isEn ? 'Letter / Email · 45 points' : 'Brief / E-Mail · 45 Punkte'}
              </p>
            </div>
          </div>
        </section>

        {/* Audio Check */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
                <Headphones className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-slate-950">
                  {isEn
                    ? '1. Headphone & Audio Check'
                    : '1. Kopfhörer- und Audiotest'}
                </h2>
                <p className="mt-0.5 text-xs text-slate-600">
                  {isEn
                    ? 'Play the test announcement and adjust your volume comfortably.'
                    : 'Spielen Sie die Testansage ab und stellen Sie Ihre Lautstärke angenehm ein.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <audio ref={audioRef} src="/audio/audiocheck.m4a" preload="auto" />
              <button
                type="button"
                onClick={handlePlayAudioTest}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-slate-800"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isEn ? 'Play test audio' : 'Testansage abspielen'}
                </span>
              </button>
              {audioTested && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  {isEn ? 'Verified' : 'Geprüft'}
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Mode Selection */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="mb-3 text-sm font-bold text-slate-950">
            {isEn ? '2. Choose Exam Mode' : '2. Prüfungsmodus wählen'}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setMode('strict')}
              className={`flex flex-col rounded-xl border p-4 text-left transition-colors ${
                mode === 'strict'
                  ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-950">
                <Lock className="h-3.5 w-3.5 text-[#CE1329]" aria-hidden="true" />
                <span>
                  {isEn
                    ? 'Official Exam Mode (Strict)'
                    : 'Originalprüfungsmodus (Streng)'}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {isEn
                  ? 'Completed subtests are locked; Listening Part 1 plays 1× and Parts 2 & 3 play 2×; spellcheck disabled.'
                  : 'Abgeschlossene Untertests werden gesperrt; HV Teil 1 wird 1× und Teil 2 & 3 werden 2× abgespielt; ohne Rechtschreibprüfung.'}
              </p>
            </button>

            <button
              type="button"
              onClick={() => setMode('practice')}
              className={`flex flex-col rounded-xl border p-4 text-left transition-colors ${
                mode === 'practice'
                  ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-950">
                <Volume2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                <span>
                  {isEn
                    ? 'Practice Mode (Free Navigation)'
                    : 'Übungsmodus (Freie Navigation)'}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {isEn
                  ? 'Identical exam interface with free module switching and unlimited audio replays.'
                  : 'Identische Prüfungsoberfläche mit freiem Modulwechsel und unbegrenzter Audiowiederholung.'}
              </p>
            </button>
          </div>
        </section>

        {/* Confirm & Start */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="mb-3 text-sm font-bold text-slate-950">
            {isEn ? '3. Confirmation & Start' : '3. Bestätigung & Start'}
          </h2>
          <div className="space-y-2.5 text-xs text-slate-700">
            <label className="flex cursor-pointer items-start gap-2.5">
              <input
                type="checkbox"
                checked={rulesConfirmed}
                onChange={(e) => setRulesConfirmed(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#CE1329]"
              />
              <span>
                {isEn
                  ? 'I confirm the exam conditions (90 + 30 + 30 min, pass threshold 135/225 points). Clicking “Start Exam Now” opens the digital telc exam interface.'
                  : 'Ich bestätige die Prüfungsbedingungen (90 + 30 + 30 Min., Bestehensgrenze 135/225 Punkte). Mit Klick auf „Prüfung jetzt starten“ öffnet sich die digitale telc-Prüfungsoberfläche.'}
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-2.5 text-slate-600">
              <input
                type="checkbox"
                checked={requestKioskFullscreen}
                onChange={(e) => setRequestKioskFullscreen(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-slate-900"
              />
              <span className="inline-flex items-center gap-1">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                {isEn
                  ? 'Enable fullscreen mode on start'
                  : 'Vollbildmodus beim Start aktivieren'}
              </span>
            </label>
          </div>

          {errorMsg && (
            <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700">
              {errorMsg}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              {isEn ? 'Auto-save enabled' : 'Automatische Speicherung aktiv'}
            </span>
            <button
              type="button"
              disabled={!rulesConfirmed || isStarting}
              onClick={handleStartExam}
              className="rounded-xl bg-[#CE1329] px-6 py-2.5 text-xs font-bold tracking-wide text-white uppercase shadow-xs transition-colors hover:bg-[#A60D1F] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {isStarting
                ? isEn
                  ? 'LOADING EXAM…'
                  : 'PRÜFUNG WIRD GELADEN…'
                : isEn
                  ? 'START EXAM NOW'
                  : 'PRÜFUNG JETZT STARTEN'}
            </button>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
