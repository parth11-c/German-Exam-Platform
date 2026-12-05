'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, LogIn, UserPlus } from 'lucide-react';
import type { SafeUser } from '@/types/exam';
import { safeFetchJson } from '@/lib/safe-fetch';
import { SiteNavbar } from './SiteNavbar';
import { SiteFooter } from './SiteFooter';
import { useSiteLocale } from './SiteLanguageContext';

interface LoginClientProps {
  nextUrl?: string;
  authRequired?: boolean;
}

export function LoginClient({
  nextUrl = '/telc',
  authRequired = false,
}: LoginClientProps) {
  const router = useRouter();
  const { locale } = useSiteLocale();
  const isEn = locale === 'en';

  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const safeNext =
    nextUrl.startsWith('/') && !nextUrl.startsWith('//') ? nextUrl : '/telc';

  const submitAuth = async (
    endpoint: string,
    payload: Record<string, string>
  ) => {
    setBusy(true);
    setError('');
    const res = await safeFetchJson<{ user?: SafeUser }>(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok || !res.data?.user) {
      setError(
        res.offline
          ? isEn
            ? 'You are currently offline. Please check your connection.'
            : 'Sie sind momentan offline. Bitte Internetverbindung prüfen.'
          : res.error ??
            (isEn ? 'Authentication failed.' : 'Anmeldung fehlgeschlagen.')
      );
      setBusy(false);
      return;
    }
    router.push(safeNext);
    router.refresh();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (tab === 'login') {
      await submitAuth('/api/auth/login', { email, password });
    } else {
      await submitAuth('/api/auth/register', { name, email, password });
    }
  };

  return (
    <div
      lang={locale}
      className="studio-backdrop flex min-h-dvh flex-col text-slate-900"
    >
      <SiteNavbar user={null} />

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12 sm:px-6">
        <div className="mb-6">
          <Link
            href="/telc"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isEn ? 'Back to telc' : 'Zurück zu telc'}</span>
          </Link>
        </div>

        <div className="studio-card rounded-3xl p-7 sm:p-8">
          <h1 className="studio-heading text-2xl font-semibold tracking-[-0.02em] text-slate-950">
            {isEn ? 'Account' : 'Konto'}
          </h1>
          <p className="studio-prose mt-1.5 text-xs leading-relaxed text-slate-500">
            {authRequired
              ? isEn
                ? 'Sign in or use demo access to launch and save your exam.'
                : 'Melden Sie sich an oder nutzen Sie den Demo-Zugang für Ihre Prüfung.'
              : isEn
                ? 'Save test progress and review detailed scoreboards.'
                : 'Fortschritt speichern und Auswertungen jederzeit abrufen.'}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={busy}
              onClick={() =>
                submitAuth('/api/auth/login', {
                  email: 'demo@telc-mock.de',
                  password: 'TelcB1Demo!',
                })
              }
              className="rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-3 text-left transition-all hover:border-slate-300 hover:bg-slate-100/80 disabled:opacity-60"
            >
              <div className="text-xs font-semibold text-slate-950">
                {isEn ? 'Demo Candidate' : 'Demo-Zugang'}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-500">
                1-Click Start
              </div>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() =>
                submitAuth('/api/auth/login', {
                  email: 'admin@telc-mock.de',
                  password: 'TelcAdmin!',
                })
              }
              className="rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-3 text-left transition-all hover:border-slate-300 hover:bg-slate-100/80 disabled:opacity-60"
            >
              <div className="text-xs font-semibold text-slate-950">
                Admin Studio
              </div>
              <div className="mt-0.5 text-[11px] text-slate-500">
                Editor Access
              </div>
            </button>
          </div>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-100" />
            <span className="text-[11px] font-medium text-slate-400">
              {isEn ? 'or' : 'oder'}
            </span>
            <div className="h-px flex-1 bg-slate-100" />
          </div>

          <div
            className="mb-5 flex rounded-full bg-slate-100/80 p-1"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'login'}
              onClick={() => {
                setTab('login');
                setError('');
              }}
              className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition-colors ${
                tab === 'login'
                  ? 'bg-white text-slate-950 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-950'
              }`}
            >
              {isEn ? 'Sign in' : 'Anmelden'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'register'}
              onClick={() => {
                setTab('register');
                setError('');
              }}
              className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition-colors ${
                tab === 'register'
                  ? 'bg-white text-slate-950 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-950'
              }`}
            >
              {isEn ? 'Register' : 'Registrieren'}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {tab === 'register' && (
              <div>
                <label
                  htmlFor="login-name"
                  className="mb-1 block text-xs font-medium text-slate-700"
                >
                  {isEn ? 'Name' : 'Name'}
                </label>
                <input
                  id="login-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-950 focus:border-slate-900 focus:outline-none"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="login-email"
                className="mb-1 block text-xs font-medium text-slate-700"
              >
                {isEn ? 'Email' : 'E-Mail'}
              </label>
              <input
                id="login-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-950 focus:border-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1 block text-xs font-medium text-slate-700"
              >
                {isEn ? 'Password' : 'Passwort'}
              </label>
              <input
                id="login-password"
                type="password"
                required
                autoComplete={
                  tab === 'login' ? 'current-password' : 'new-password'
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-950 focus:border-slate-900 focus:outline-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="mt-1 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#CE1329] disabled:opacity-60"
            >
              {tab === 'login' ? (
                <>
                  <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isEn ? 'Sign in' : 'Anmelden'}</span>
                </>
              ) : (
                <>
                  <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isEn ? 'Create account' : 'Konto erstellen'}</span>
                </>
              )}
            </button>
          </form>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
