'use client';

import React from 'react';
import Link from 'next/link';
import { useSiteLocale } from './SiteLanguageContext';

export function SiteFooter() {
  const { locale } = useSiteLocale();
  const isEn = locale === 'en';

  return (
    <footer className="border-t border-slate-200 bg-white py-6 text-xs text-slate-600">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
        <p className="font-medium text-slate-700">
          {isEn
            ? 'DeutschPrüfung · Independent Practice Platform for telc & Goethe'
            : 'DeutschPrüfung · Unabhängige Trainingsplattform für telc & Goethe'}
        </p>
        <div className="flex items-center gap-4">
          <Link href="/" className="hover:text-slate-950">
            {isEn ? 'Home' : 'Startseite'}
          </Link>
          <Link href="/telc" className="hover:text-slate-950">
            {isEn ? 'telc Tests' : 'telc Tests'}
          </Link>
          <Link href="/goethe" className="hover:text-slate-950">
            {isEn ? 'Goethe-Zertifikat' : 'Goethe-Zertifikat'}
          </Link>
        </div>
      </div>
    </footer>
  );
}
