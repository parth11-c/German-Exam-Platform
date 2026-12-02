'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileCheck2,
  Headphones,
  LogIn,
  PenLine,
  PlayCircle,
  UserPlus,
} from 'lucide-react';
import type { AttemptRecord, ExamSummary, SafeUser } from '@/types/exam';
import { SiteNavbar } from './SiteNavbar';
import { SiteFooter } from './SiteFooter';
import { useSiteLocale } from './SiteLanguageContext';

interface PortalDashboardClientProps {
  initialUser: SafeUser | null;
  exams: ExamSummary[];
  initialAttempts: AttemptRecord[];
  authRequiredNotice?: boolean;
}

export function PortalDashboardClient({
  initialUser,
  exams,
  initialAttempts,
  authRequiredNotice = false,
}: PortalDashboardClientProps) {
  const router = useRouter();
  const { locale } = useSiteLocale();
  const isEn = locale === 'en';

  const [user, setUser] = useState<SafeUser | null>(initialUser);
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const submitAuth = async (
    endpoint: string,
    payload: Record<string, string>,
    redirectTo?: string
  ) => {
    setAuthBusy(true);
    setAuthError('');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { user?: SafeUser; error?: string };
      if (!res.ok || !data.user) {
        setAuthError(
          data.error ?? (isEn ? 'Sign-in failed.' : 'Anmeldung fehlgeschlagen.')
        );
        setAuthBusy(false);
        return;
      }
      setUser(data.user);
      if (redirectTo) {
        router.push(redirectTo);
      } else {
        router.refresh();
      }
    } catch {
      setAuthError(
        isEn
          ? 'Network error while signing in.'
          : 'Netzwerkfehler bei der Anmeldung.'
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const handleAuthForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authTab === 'login') {
      await submitAuth('/api/auth/login', { email, password });
    } else {
      await submitAuth('/api/auth/register', { name, email, password });
    }
  };

  const handleQuickDemo = async (
    demoEmail: string,
    demoPassword: string,
    redirectTo?: string
  ) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    await submitAuth(
      '/api/auth/login',
      {
        email: demoEmail,
        password: demoPassword,
      },
      redirectTo
    );
  };

  return (
    <div
      lang={locale}
      className="flex min-h-dvh flex-col bg-[#F8FAFC] text-slate-900"
    >
      <SiteNavbar user={user} onUserChange={setUser} />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-6">
        {/* Page Header & Breadcrumb */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {isEn
                  ? 'Back to exam selection (telc & Goethe)'
                  : 'Zurück zur Prüfungsauswahl (telc & Goethe)'}
              </span>
            </Link>

            <div className="mt-3 flex items-center gap-2.5">
              <span className="inline-flex items-center rounded-md bg-[#CE1329] px-2.5 py-1 text-xs font-extrabold tracking-wide text-white uppercase">
                telc
              </span>
              <span className="rounded-full bg-slate-200/70 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                Zertifikat Deutsch · B1
              </span>
            </div>

            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              {isEn ? 'telc Deutsch B1 · Mock Tests' : 'telc Deutsch B1 · Modelltests'}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
              {isEn
                ? 'Select a mock test below. After the system check and exam launch, the authentic digital telc exam interface will open.'
                : 'Wählen Sie einen Modelltest aus. Nach Systemcheck und Start öffnet sich die authentische digitale Prüfungsoberfläche.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs sm:grid-cols-4 lg:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
              <div className="flex items-center gap-1.5 font-bold text-slate-900">
                <BookOpen className="h-3.5 w-3.5 text-[#CE1329]" aria-hidden="true" />
                <span>{isEn ? 'Reading & Language' : 'Lesen & SB'}</span>
              </div>
              <div className="mt-0.5 text-slate-500">
                {isEn ? '90 min · 105 pts' : '90 Min · 105 Pkt.'}
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
              <div className="flex items-center gap-1.5 font-bold text-slate-900">
                <Headphones className="h-3.5 w-3.5 text-[#CE1329]" aria-hidden="true" />
                <span>{isEn ? 'Listening' : 'Hörverstehen'}</span>
              </div>
              <div className="mt-0.5 text-slate-500">
                {isEn ? '30 min · 75 pts' : '30 Min · 75 Pkt.'}
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
              <div className="flex items-center gap-1.5 font-bold text-slate-900">
                <PenLine className="h-3.5 w-3.5 text-[#CE1329]" aria-hidden="true" />
                <span>{isEn ? 'Writing' : 'Schreiben'}</span>
              </div>
              <div className="mt-0.5 text-slate-500">
                {isEn ? '30 min · 45 pts' : '30 Min · 45 Pkt.'}
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
              <div className="flex items-center gap-1.5 font-bold text-slate-900">
                <Award className="h-3.5 w-3.5 text-[#CE1329]" aria-hidden="true" />
                <span>{isEn ? 'Scoring' : 'Bewertung'}</span>
              </div>
              <div className="mt-0.5 text-slate-500">
                {isEn ? '135 / 225 to pass' : '135 / 225 Bestanden'}
              </div>
            </div>
          </div>
        </div>

        {authRequiredNotice && !user && (
          <div
            role="status"
            className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-950"
          >
            {isEn
              ? 'Please sign in or use the 1-click demo access to start the selected telc mock exam.'
              : 'Bitte melden Sie sich kurz an oder nutzen Sie den 1-Klick-Demo-Zugang, um den ausgewählten telc-Modelltest zu starten.'}
          </div>
        )}

        {/* Available Mock Tests (always visible when clicking telc!) */}
        <section aria-labelledby="available-exams-heading">
          <div className="mb-4 flex items-center justify-between">
            <h2
              id="available-exams-heading"
              className="text-lg font-bold text-slate-950"
            >
              {isEn ? 'Available telc Mock Tests' : 'Verfügbare telc Modelltests'}
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              {exams.length}{' '}
              {isEn
                ? exams.length === 1
                  ? 'exam set'
                  : 'exam sets'
                : 'Prüfungssätze'}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {exams.map((exam) => {
              const inProgress = user
                ? initialAttempts.find(
                    (a) => a.examId === exam.id && a.status === 'in_progress'
                  )
                : undefined;

              return (
                <article
                  key={exam.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-800">
                        Deutsch - {exam.level}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {isEn ? '150 min written' : '150 Min schriftlich'}
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-slate-950">
                      {exam.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#CE1329]">
                      {exam.subtitle}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {exam.description}
                    </p>
                  </div>

                  <footer className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
                    {user ? (
                      <>
                        <Link
                          href={`/exam/${exam.id}/start`}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#CE1329] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#A60D1F]"
                        >
                          <PlayCircle className="h-4 w-4" aria-hidden="true" />
                          <span>{isEn ? 'Start exam' : 'Prüfung starten'}</span>
                        </Link>
                        {inProgress && (
                          <Link
                            href={`/attempt/${inProgress.id}`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100"
                          >
                            <span>
                              {isEn
                                ? 'Resume running exam'
                                : 'Laufende Prüfung fortsetzen'}
                            </span>
                          </Link>
                        )}
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          disabled={authBusy}
                          onClick={() =>
                            handleQuickDemo(
                              'demo@telc-mock.de',
                              'TelcB1Demo!',
                              `/exam/${exam.id}/start`
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#CE1329] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#A60D1F] disabled:opacity-60"
                        >
                          <PlayCircle className="h-4 w-4" aria-hidden="true" />
                          <span>
                            {isEn
                              ? 'Start with demo account'
                              : 'Mit Demo-Konto starten'}
                          </span>
                        </button>
                        <a
                          href="#auth"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          <span>
                            {isEn ? 'Use own account' : 'Eigenes Konto nutzen'}
                          </span>
                        </a>
                      </>
                    )}
                  </footer>
                </article>
              );
            })}
          </div>
        </section>

        {!user ? (
          /* Clean Sign-In / Registration Box when logged out */
          <section
            id="auth"
            aria-labelledby="auth-heading"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <h2
                  id="auth-heading"
                  className="text-lg font-bold text-slate-950"
                >
                  {isEn
                    ? 'Candidate Account for Progress & Results'
                    : 'Teilnehmerkonto für Fortschritt & Auswertung'}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {isEn
                    ? 'With an account, your answers are saved automatically, active attempts can be resumed anytime, and all score reports stay archived.'
                    : 'Mit einem Konto werden Ihre Antworten automatisch gespeichert, laufende Simulationen fortgesetzt und alle Ergebnisse dauerhaft archiviert.'}
                </p>

                <div className="mt-6">
                  <p className="mb-2.5 text-xs font-bold tracking-wide text-slate-500 uppercase">
                    {isEn ? 'Quick Access (Demo Accounts)' : 'Schnellzugang (Demo-Konten)'}
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <button
                      type="button"
                      disabled={authBusy}
                      onClick={() =>
                        handleQuickDemo('demo@telc-mock.de', 'TelcB1Demo!')
                      }
                      className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-xs transition-colors hover:border-slate-300 hover:bg-slate-100"
                    >
                      <div className="font-bold text-slate-950">
                        {isEn ? 'Candidate Demo' : 'Teilnehmer-Demo'}
                      </div>
                      <div className="mt-0.5 text-slate-600">demo@telc-mock.de</div>
                    </button>
                    <button
                      type="button"
                      disabled={authBusy}
                      onClick={() =>
                        handleQuickDemo('admin@telc-mock.de', 'TelcAdmin!')
                      }
                      className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-xs transition-colors hover:border-slate-300 hover:bg-slate-100"
                    >
                      <div className="font-bold text-slate-950">Admin / Studio</div>
                      <div className="mt-0.5 text-slate-600">admin@telc-mock.de</div>
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-4 flex border-b border-slate-200" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={authTab === 'login'}
                    onClick={() => {
                      setAuthTab('login');
                      setAuthError('');
                    }}
                    className={`relative flex-1 py-2 text-xs font-bold uppercase tracking-wide ${
                      authTab === 'login' ? 'text-slate-950' : 'text-slate-500'
                    }`}
                  >
                    {isEn ? 'Sign in' : 'Anmelden'}
                    {authTab === 'login' && (
                      <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#CE1329]" />
                    )}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={authTab === 'register'}
                    onClick={() => {
                      setAuthTab('register');
                      setAuthError('');
                    }}
                    className={`relative flex-1 py-2 text-xs font-bold uppercase tracking-wide ${
                      authTab === 'register' ? 'text-slate-950' : 'text-slate-500'
                    }`}
                  >
                    {isEn ? 'Create account' : 'Konto erstellen'}
                    {authTab === 'register' && (
                      <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#CE1329]" />
                    )}
                  </button>
                </div>

                <form onSubmit={handleAuthForm} className="space-y-3.5">
                  {authTab === 'register' && (
                    <div>
                      <label
                        htmlFor="auth-name"
                        className="mb-1 block text-xs font-bold text-slate-700"
                      >
                        {isEn ? 'Full Name' : 'Vollständiger Name'}
                      </label>
                      <input
                        id="auth-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={isEn ? 'e.g. Anna Schmidt' : 'z. B. Anna Schmidt'}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="auth-email"
                      className="mb-1 block text-xs font-bold text-slate-700"
                    >
                      {isEn ? 'Email Address' : 'E-Mail-Adresse'}
                    </label>
                    <input
                      id="auth-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@beispiel.de"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="auth-password"
                      className="mb-1 block text-xs font-bold text-slate-700"
                    >
                      {isEn ? 'Password' : 'Passwort'}
                    </label>
                    <input
                      id="auth-password"
                      type="password"
                      required
                      autoComplete={
                        authTab === 'login' ? 'current-password' : 'new-password'
                      }
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={
                        isEn ? 'At least 6 characters' : 'Mindestens 6 Zeichen'
                      }
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                    />
                  </div>

                  {authError && (
                    <p
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700"
                    >
                      {authError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={authBusy}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-bold tracking-wide text-white uppercase shadow-xs hover:bg-slate-800 disabled:opacity-60"
                  >
                    {authTab === 'login' ? (
                      <>
                        <LogIn className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {authBusy
                            ? isEn
                              ? 'Signing in…'
                              : 'Anmeldung…'
                            : isEn
                              ? 'Sign in'
                              : 'Anmelden'}
                        </span>
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {authBusy
                            ? isEn
                              ? 'Creating account…'
                              : 'Registrierung…'
                            : isEn
                              ? 'Register'
                              : 'Registrieren'}
                        </span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </section>
        ) : (
          /* Attempt History for signed-in users */
          <section aria-labelledby="attempt-history-heading">
            <h2
              id="attempt-history-heading"
              className="mb-3 text-lg font-bold text-slate-950"
            >
              {isEn
                ? 'Your Exam Attempts & Results'
                : 'Ihre Prüfungsversuche & Ergebnisse'}
            </h2>

            {initialAttempts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
                {isEn
                  ? 'You have not started any mock test yet. Select one above to begin.'
                  : 'Sie haben noch keine Simulation gestartet. Wählen Sie oben einen Modelltest aus.'}
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 font-bold tracking-wide text-slate-600 uppercase">
                      <th scope="col" className="px-4 py-3">
                        {isEn ? 'Exam' : 'Prüfung'}
                      </th>
                      <th scope="col" className="px-4 py-3">
                        {isEn ? 'Mode' : 'Modus'}
                      </th>
                      <th scope="col" className="px-4 py-3">
                        {isEn ? 'Date' : 'Datum'}
                      </th>
                      <th scope="col" className="px-4 py-3">
                        {isEn ? 'Written (/225)' : 'Schriftlich (/225)'}
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Status
                      </th>
                      <th scope="col" className="px-4 py-3 text-right">
                        {isEn ? 'Action' : 'Aktion'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {initialAttempts.map((att) => {
                      const score = att.scoreSummary;
                      return (
                        <tr key={att.id} className="hover:bg-slate-50/80">
                          <td className="px-4 py-3.5 font-bold text-slate-950">
                            {att.examTitle ?? att.examId}
                          </td>
                          <td className="px-4 py-3.5 text-slate-600">
                            {att.mode === 'strict'
                              ? isEn
                                ? 'Official Mode'
                                : 'Originalmodus'
                              : isEn
                                ? 'Practice Mode'
                                : 'Übungsmodus'}
                          </td>
                          <td
                            className="px-4 py-3.5 text-slate-600 tabular-nums"
                            suppressHydrationWarning
                          >
                            {new Date(att.startedAt).toLocaleString(
                              isEn ? 'en-GB' : 'de-DE',
                              {
                                dateStyle: 'medium',
                                timeStyle: 'short',
                                timeZone: 'Europe/Berlin',
                              }
                            )}
                          </td>
                          <td className="px-4 py-3.5 font-mono font-bold tabular-nums">
                            {score ? `${score.writtenTotalPoints} / 225` : '—'}
                          </td>
                          <td className="px-4 py-3.5">
                            {att.status === 'in_progress' ? (
                              <span className="inline-flex rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-900">
                                {isEn ? 'In progress' : 'In Bearbeitung'}
                              </span>
                            ) : score?.writtenPassed ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-semibold text-emerald-800">
                                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                {isEn
                                  ? `Passed (${score.gradeLabel})`
                                  : `Bestanden (${score.gradeLabel})`}
                              </span>
                            ) : (
                              <span className="inline-flex rounded-full bg-red-100 px-2.5 py-0.5 font-semibold text-red-800">
                                {isEn ? 'Not passed' : 'Nicht bestanden'}
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3.5 text-right">
                            {att.status === 'in_progress' ? (
                              <Link
                                href={`/attempt/${att.id}`}
                                className="inline-flex items-center gap-1 rounded-lg bg-[#CE1329] px-3 py-1.5 font-bold text-white hover:bg-[#A60D1F]"
                              >
                                {isEn ? 'Resume' : 'Fortsetzen'}
                              </Link>
                            ) : (
                              <Link
                                href={`/results/${att.id}`}
                                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-semibold text-slate-800 hover:bg-slate-50"
                              >
                                <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{isEn ? 'Results' : 'Ergebnis'}</span>
                              </Link>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
