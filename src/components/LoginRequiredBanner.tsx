'use client';

import React from 'react';
import { SignInButton, SignUpButton } from '@clerk/nextjs';
import { Lock } from 'lucide-react';

interface LoginRequiredBannerProps {
  redirectUrl: string;
  isEn: boolean;
  exampleRatio?: string;
}

export function LoginRequiredBanner({
  redirectUrl,
  isEn,
  exampleRatio = '4/18',
}: LoginRequiredBannerProps) {
  return (
    <div
      role="status"
      className="studio-card flex flex-wrap items-center justify-between gap-4 rounded-2xl border-amber-200/80 bg-amber-50/75 px-5 py-4"
    >
      <div className="flex items-center gap-3">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
          <Lock className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <p className="text-xs font-semibold text-slate-950">
            {isEn
              ? 'Login required before starting a test'
              : 'Anmeldung vor Testbeginn erforderlich'}
          </p>
          <p className="text-xs text-slate-600">
            {isEn
              ? `Sign in or create an account to launch any test and track your completed tests (e.g. ${exampleRatio}).`
              : `Melden Sie sich an oder registrieren Sie sich, um einen Test zu starten und absolvierte Tests (z. B. ${exampleRatio}) zu verfolgen.`}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <SignInButton
          mode="modal"
          forceRedirectUrl={redirectUrl}
          signUpForceRedirectUrl={redirectUrl}
        >
          <button
            type="button"
            className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-slate-900/10 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-slate-50"
          >
            {isEn ? 'Sign in' : 'Anmelden'}
          </button>
        </SignInButton>
        <SignUpButton
          mode="modal"
          forceRedirectUrl={redirectUrl}
          signInForceRedirectUrl={redirectUrl}
        >
          <button
            type="button"
            className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-slate-950 px-3.5 py-1.5 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#CE1329]"
          >
            {isEn ? 'Sign up' : 'Registrieren'}
          </button>
        </SignUpButton>
      </div>
    </div>
  );
}
