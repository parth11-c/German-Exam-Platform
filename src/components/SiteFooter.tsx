'use client';

import React from 'react';
import Link from 'next/link';
import { useSiteLocale } from './SiteLanguageContext';

export function SiteFooter() {
  const { locale } = useSiteLocale();
  const isEn = locale === 'en';

  return (
    <footer className="border-t border-slate-900/[0.06] bg-white/60 py-6 text-xs text-slate-500">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
        <span className="font-medium text-slate-600">
          DeutschPrüfung · Zertifikat B1
        </span>
        <div className="flex items-center gap-6">
          <Link href="/" className="transition-colors hover:text-slate-950">
            {isEn ? 'Home' : 'Start'}
          </Link>
          <Link href="/telc" className="transition-colors hover:text-slate-950">
            telc
          </Link>
          <Link
            href="/goethe"
            className="transition-colors hover:text-slate-950"
          >
            Goethe
          </Link>
          <Link
            href="/history"
            className="transition-colors hover:text-slate-950"
          >
            {isEn ? 'Results' : 'Ergebnisse'}
          </Link>
        </div>
      </div>
    </footer>
  );
}
