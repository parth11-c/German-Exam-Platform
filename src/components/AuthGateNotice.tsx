'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import { Lock } from 'lucide-react';
import { useSiteLocale } from './SiteLanguageContext';

function getPathnameFromRedirect(rawRedirect: string | null): string {
  if (!rawRedirect) return '';
  try {
    if (rawRedirect.startsWith('/')) return rawRedirect;
    return new URL(rawRedirect).pathname;
  } catch {
    return rawRedirect;
  }
}

export function AuthGateNotice() {
  const searchParams = useSearchParams();
  const { locale } = useSiteLocale();
  const isEn = locale === 'en';

  const redirectPath = getPathnameFromRedirect(searchParams.get('redirect_url'));
  const isExamRedirect =
    redirectPath.startsWith('/exam/') ||
    redirectPath.startsWith('/attempt/') ||
    redirectPath.startsWith('/vocab/');

  if (!isExamRedirect) return null;

  return (
    <div
      role="status"
      className="mb-4 flex w-full max-w-[400px] items-start gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/90 px-4 py-3 text-xs text-amber-950 shadow-2xs"
    >
      <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <div className="space-y-0.5">
        <p className="font-semibold">
          {isEn
            ? 'Login required before starting the test'
            : 'Anmeldung vor Testbeginn erforderlich'}
        </p>
        <p className="leading-relaxed text-amber-900/85">
          {isEn
            ? 'Sign in or create an account to launch this test and save your completed test count.'
            : 'Melden Sie sich an oder registrieren Sie sich, um den Test zu starten und Ihren Fortschritt zu speichern.'}
        </p>
      </div>
    </div>
  );
}
