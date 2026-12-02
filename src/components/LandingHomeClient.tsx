'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Headphones,
  Monitor,
  PenLine,
  ShieldCheck,
} from 'lucide-react';
import type { SafeUser } from '@/types/exam';
import { SiteNavbar } from './SiteNavbar';
import { SiteFooter } from './SiteFooter';
import { useSiteLocale } from './SiteLanguageContext';

interface LandingHomeClientProps {
  initialUser: SafeUser | null;
  telcExamCount: number;
}

export function LandingHomeClient({
  initialUser,
  telcExamCount,
}: LandingHomeClientProps) {
  const [user, setUser] = useState<SafeUser | null>(initialUser);
  const { locale } = useSiteLocale();
  const isEn = locale === 'en';

  return (
    <div
      lang={locale}
      className="flex min-h-dvh flex-col bg-[#F8FAFC] text-slate-900"
    >
      <SiteNavbar user={user} onUserChange={setUser} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold text-slate-700">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-emerald-600"
                  aria-hidden="true"
                />
                <span>
                  {isEn
                    ? 'Realistic digital German exam preparation at B1 level'
                    : 'Realistische digitale Prüfungsvorbereitung auf B1-Niveau'}
                </span>
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                {isEn
                  ? 'Choose Your Exam Format'
                  : 'Wählen Sie Ihr Prüfungsformat'}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {isEn ? (
                  <>
                    Prepare specifically for official German language certifications.
                    Choose between{' '}
                    <strong className="font-semibold text-slate-900">telc</strong> and{' '}
                    <strong className="font-semibold text-slate-900">Goethe</strong> — once
                    you start a test, the authentic digital exam interface opens.
                  </>
                ) : (
                  <>
                    Bereiten Sie sich gezielt auf offizielle Deutschprüfungen vor. Wählen Sie
                    zwischen <strong className="font-semibold text-slate-900">telc</strong>{' '}
                    und <strong className="font-semibold text-slate-900">Goethe</strong> —
                    sobald Sie einen Test starten, öffnet sich die originalgetreue
                    Prüfungsoberfläche.
                  </>
                )}
              </p>
            </div>

            {/* Two Primary Track Options: telc and Goethe */}
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Option 1: telc */}
              <article className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:border-slate-300 hover:shadow-md sm:p-8">
                <div>
                  <header className="flex items-start justify-between gap-4">
                    <hgroup>
                      <div className="inline-flex items-center gap-2">
                        <span className="inline-flex items-center rounded-md bg-[#CE1329] px-2.5 py-1 text-xs font-extrabold tracking-wide text-white uppercase">
                          telc
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-600/20">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {isEn ? 'Available' : 'Verfügbar'}
                        </span>
                      </div>
                      <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950">
                        telc Deutsch B1
                      </h2>
                      <p className="text-sm font-medium text-slate-500">
                        {isEn
                          ? 'Zertifikat Deutsch · Digital Exam Format'
                          : 'Zertifikat Deutsch · Digitales Prüfungsformat'}
                      </p>
                    </hgroup>

                    <span className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700">
                      {telcExamCount}{' '}
                      {isEn
                        ? telcExamCount === 1
                          ? 'Mock Test'
                          : 'Mock Tests'
                        : telcExamCount === 1
                          ? 'Modelltest'
                          : 'Modelltests'}
                    </span>
                  </header>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {isEn
                      ? 'Practice all written sections exactly like the digital telc exam room — including original split layout, audio controls, and official 225/300 scoring.'
                      : 'Trainieren Sie alle schriftlichen Module exakt wie im digitalen telc-Prüfungsraum — inklusive originaler Aufteilung, Audio-Steuerung und offizieller 225/300-Punkte-Bewertung.'}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-slate-700 sm:grid-cols-2">
                    <li className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 shrink-0 text-[#CE1329]" aria-hidden="true" />
                      <span>
                        {isEn
                          ? 'Reading & Language (90 min)'
                          : 'Lesen & Sprachbausteine (90 Min)'}
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Headphones className="h-4 w-4 shrink-0 text-[#CE1329]" aria-hidden="true" />
                      <span>
                        {isEn
                          ? 'Listening Part 1–3 (30 min)'
                          : 'Hörverstehen Teil 1–3 (30 Min)'}
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <PenLine className="h-4 w-4 shrink-0 text-[#CE1329]" aria-hidden="true" />
                      <span>
                        {isEn ? 'Writing Part 1 (30 min)' : 'Schreiben Teil 1 (30 Min)'}
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Award className="h-4 w-4 shrink-0 text-[#CE1329]" aria-hidden="true" />
                      <span>
                        {isEn
                          ? 'Instant results & scoring'
                          : 'Sofortauswertung & Punkte'}
                      </span>
                    </li>
                  </ul>
                </div>

                <footer className="mt-8 border-t border-slate-100 pt-5">
                  <Link
                    href="/telc"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#CE1329] px-5 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#A60D1F]"
                  >
                    <span>{isEn ? 'Open telc Tests' : 'telc Tests öffnen'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </footer>
              </article>

              {/* Option 2: Goethe */}
              <article className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:border-slate-300 hover:shadow-md sm:p-8">
                <div>
                  <header className="flex items-start justify-between gap-4">
                    <hgroup>
                      <div className="inline-flex items-center gap-2">
                        <span className="inline-flex items-center rounded-md bg-emerald-700 px-2.5 py-1 text-xs font-extrabold tracking-wide text-white uppercase">
                          Goethe
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 ring-1 ring-amber-600/20">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {isEn ? 'Coming Soon' : 'In Vorbereitung'}
                        </span>
                      </div>
                      <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950">
                        Goethe-Zertifikat B1
                      </h2>
                      <p className="text-sm font-medium text-slate-500">
                        {isEn
                          ? 'Modular Exam Simulation · B1'
                          : 'Modulare Prüfungssimulation · B1'}
                      </p>
                    </hgroup>

                    <span className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
                      {isEn ? '4 Modules' : '4 Module'}
                    </span>
                  </header>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {isEn
                      ? 'Modular preparation for the Goethe-Zertifikat B1 is currently under construction. Preview the detailed structure for all four exam modules in advance.'
                      : 'Die modulare Vorbereitung für das Goethe-Zertifikat B1 befindet sich im Aufbau. Hier finden Sie vorab den detaillierten Modulaufbau für alle vier Prüfungsteile.'}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-slate-700 sm:grid-cols-2">
                    <li className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                      <span>
                        {isEn
                          ? 'Reading Module (65 min · 5 parts)'
                          : 'Modul Lesen (65 Min · 5 Teile)'}
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Headphones className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                      <span>
                        {isEn
                          ? 'Listening Module (40 min · 4 parts)'
                          : 'Modul Hören (40 Min · 4 Teile)'}
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <PenLine className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                      <span>
                        {isEn
                          ? 'Writing Module (60 min · 3 parts)'
                          : 'Modul Schreiben (60 Min · 3 Teile)'}
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Award className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                      <span>
                        {isEn
                          ? 'Pass mark 60 / 100 points'
                          : 'Bestehen ab 60 / 100 Punkten'}
                      </span>
                    </li>
                  </ul>
                </div>

                <footer className="mt-8 border-t border-slate-100 pt-5">
                  <Link
                    href="/goethe"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-slate-800"
                  >
                    <span>
                      {isEn ? 'View Goethe Overview' : 'Goethe-Übersicht ansehen'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </footer>
              </article>
            </div>
          </div>
        </section>

        {/* How it works strip */}
        <section aria-labelledby="how-it-works-heading" className="py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2
              id="how-it-works-heading"
              className="text-center text-lg font-bold tracking-tight text-slate-900"
            >
              {isEn ? 'How the Exam Workflow Works' : 'So funktioniert der Prüfungsablauf'}
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                  {isEn ? 'Step 1' : 'Schritt 1'}
                </div>
                <h3 className="mt-1 text-base font-bold text-slate-950">
                  {isEn ? 'Select Exam Provider' : 'Prüfungsanbieter wählen'}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  {isEn
                    ? 'Choose between telc or Goethe on this home page and open the corresponding exam overview.'
                    : 'Entscheiden Sie sich auf dieser Startseite für telc oder Goethe und öffnen Sie die gewünschte Prüfungsübersicht.'}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                  {isEn ? 'Step 2' : 'Schritt 2'}
                </div>
                <h3 className="mt-1 text-base font-bold text-slate-950">
                  {isEn ? 'Mock Test & Audio Check' : 'Modelltest & Audio prüfen'}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  {isEn
                    ? 'Select a mock test, run a quick headphone check, and decide whether to start in strict exam mode or practice mode.'
                    : 'Wählen Sie einen Modelltest, testen Sie kurz Ihre Kopfhörer und legen Sie fest, ob Sie im Original- oder Übungsmodus starten möchten.'}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-500 uppercase">
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isEn ? 'Step 3' : 'Schritt 3'}</span>
                </div>
                <h3 className="mt-1 text-base font-bold text-slate-950">
                  {isEn ? 'Real Exam Interface' : 'Im echten Prüfungsdesign testen'}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  {isEn
                    ? 'Only when you start the exam do you enter the authentic digital test environment with live timers and instant scoring.'
                    : 'Erst beim Start der Prüfung wechseln Sie in die originalgetreue digitale Prüfungsoberfläche mit Zeitmessung und Sofortauswertung.'}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
