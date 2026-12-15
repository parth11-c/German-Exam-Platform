'use client';

import React from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { useSiteLocale, type SiteLocale } from './SiteLanguageContext';

interface LanguageSelectProps {
  id?: string;
  className?: string;
}

export function LanguageSelect({
  id = 'navbar-language-select',
  className = '',
}: LanguageSelectProps) {
  const { locale, setLocale } = useSiteLocale();
  const isEn = locale === 'en';

  return (
    <div
      className={`inline-flex h-8 items-center rounded-full border border-slate-900/[0.08] bg-white pl-2.5 pr-0.5 shadow-2xs transition-colors hover:border-slate-300 focus-within:border-slate-900/30 ${className}`.trim()}
    >
      <Globe
        className="mr-1.5 h-3.5 w-3.5 shrink-0 text-slate-400"
        aria-hidden="true"
      />
      <div className="relative inline-flex h-full items-center">
        <select
          id={id}
          name="siteLocale"
          value={locale}
          onChange={(e) => setLocale(e.target.value as SiteLocale)}
          aria-label={isEn ? 'Website language' : 'Sprache der Website'}
          className="telc-level-select telc-compact-select h-full cursor-pointer rounded-r-full pr-6 pl-0.5 text-xs font-medium text-slate-700 focus:outline-none"
        >
          <option value="en">English</option>
          <option value="de">Deutsch</option>
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-1.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
