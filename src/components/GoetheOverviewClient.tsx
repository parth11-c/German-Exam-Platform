'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Headphones,
  MessageSquare,
  PenLine,
} from 'lucide-react';
import { useClerkAppUser } from '@/lib/clerk-user';
import {
  CefrLevelSelect,
  getCefrLevelMeta,
  type CefrLevel,
} from './CefrLevelSelect';
import { SiteNavbar } from './SiteNavbar';
import { SiteFooter } from './SiteFooter';
import { useSiteLocale } from './SiteLanguageContext';

export function GoetheOverviewClient() {
  const { user } = useClerkAppUser();
  const { locale } = useSiteLocale();
  const isEn = locale === 'en';
  const [selectedLevel, setSelectedLevel] = useState<CefrLevel>('B1');
  const levelMeta = getCefrLevelMeta(selectedLevel);

  const modules = isEn
    ? [
        {
          title: 'Reading (Lesen)',
          meta: '65 min · 5 parts · 30 items',
          icon: BookOpen,
        },
        {
          title: 'Listening (Hören)',
          meta: '40 min · 4 parts · 30 items',
          icon: Headphones,
        },
        {
          title: 'Writing (Schreiben)',
          meta: '60 min · 3 tasks',
          icon: PenLine,
        },
        {
          title: 'Speaking (Sprechen)',
          meta: 'approx. 15 min · 3 parts',
          icon: MessageSquare,
        },
      ]
    : [
        {
          title: 'Modul Lesen',
          meta: '65 Min · 5 Teile · 30 Aufgaben',
          icon: BookOpen,
        },
        {
          title: 'Modul Hören',
          meta: '40 Min · 4 Teile · 30 Aufgaben',
          icon: Headphones,
        },
        {
          title: 'Modul Schreiben',
          meta: '60 Min · 3 Schreibaufgaben',
          icon: PenLine,
        },
        {
          title: 'Modul Sprechen',
          meta: 'ca. 15 Min · 3 Teile',
          icon: MessageSquare,
        },
      ];

  return (
    <div
      lang={locale}
      className="studio-backdrop flex min-h-dvh flex-col text-slate-900"
    >
      <SiteNavbar user={user} />

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-8 px-4 py-12 sm:px-6">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isEn ? 'Home' : 'Start'}</span>
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="inline-flex h-8 items-center justify-center rounded-lg bg-emerald-700 px-2.5 text-xs font-bold tracking-tight text-white">
              Goethe
            </span>
            <h1 className="studio-heading text-[clamp(1.65rem,1.3rem+1.4vw,2.15rem)] font-semibold tracking-[-0.025em] text-slate-950">
              Goethe-Zertifikat {selectedLevel}
            </h1>
            <CefrLevelSelect
              id="goethe-level-select"
              value={selectedLevel}
              onChange={setSelectedLevel}
              availableLevels={[]}
              isEn={isEn}
            />
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              {isEn ? 'Coming Soon' : 'In Vorbereitung'}
            </span>
          </div>
          <p className="studio-prose mt-2 text-sm text-slate-500">
            {isEn ? levelMeta.goetheSubtitleEn : levelMeta.goetheSubtitleDe}
          </p>
        </div>

        <div className="studio-card overflow-hidden rounded-3xl divide-y divide-slate-100">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.title}
                className="flex flex-wrap items-center justify-between gap-4 px-6 py-4.5"
              >
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-slate-950">
                    {mod.title}
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {mod.meta}
                </span>
              </div>
            );
          })}
        </div>

        <div className="studio-card flex flex-wrap items-center justify-between gap-4 rounded-3xl px-7 py-5">
          <p className="text-sm text-slate-600">
            {isEn
              ? 'Ready to practice now? Open the available telc B1 tests.'
              : 'Sofort trainieren? Öffnen Sie die verfügbaren telc B1 Tests.'}
          </p>
          <Link
            href="/telc"
            className="inline-flex min-h-9 items-center gap-2 rounded-full bg-slate-950 px-4.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#CE1329]"
          >
            <span>{isEn ? 'Open telc Tests' : 'telc Tests öffnen'}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
