'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  Headphones,
  MessageSquare,
  PenLine,
} from 'lucide-react';
import type { SafeUser } from '@/types/exam';
import { SiteNavbar } from './SiteNavbar';
import { SiteFooter } from './SiteFooter';
import { useSiteLocale } from './SiteLanguageContext';

interface GoetheOverviewClientProps {
  initialUser: SafeUser | null;
}

export function GoetheOverviewClient({ initialUser }: GoetheOverviewClientProps) {
  const [user, setUser] = useState<SafeUser | null>(initialUser);
  const { locale } = useSiteLocale();
  const isEn = locale === 'en';

  const modules = isEn
    ? [
        {
          title: 'Reading Module (Lesen)',
          duration: '65 minutes',
          parts: '5 parts · 30 items',
          icon: BookOpen,
          summary:
            'Understand blog posts, newspaper articles, emails, reader letters, and official notices.',
        },
        {
          title: 'Listening Module (Hören)',
          duration: '40 minutes',
          parts: '4 parts · 30 items',
          icon: Headphones,
          summary:
            'Comprehend announcements, presentations, everyday conversations, and radio discussions in detail.',
        },
        {
          title: 'Writing Module (Schreiben)',
          duration: '60 minutes',
          parts: '3 writing tasks',
          icon: PenLine,
          summary:
            'Personal email, opinion post on a discussion topic, and a formal message.',
        },
        {
          title: 'Speaking Module (Sprechen)',
          duration: 'approx. 15 minutes',
          parts: '3 parts · paired exam',
          icon: MessageSquare,
          summary:
            'Plan an activity together, present a topic, and respond to follow-up questions.',
        },
      ]
    : [
        {
          title: 'Modul Lesen',
          duration: '65 Minuten',
          parts: '5 Teile · 30 Aufgaben',
          icon: BookOpen,
          summary:
            'Blogbeiträge, Zeitungsartikel, E-Mails, Leserbriefe und offizielle Hinweise verstehen.',
        },
        {
          title: 'Modul Hören',
          duration: '40 Minuten',
          parts: '4 Teile · 30 Aufgaben',
          icon: Headphones,
          summary:
            'Durchsagen, Vorträge, Alltagsgespräche und Radiodiskussionen im Detail erfassen.',
        },
        {
          title: 'Modul Schreiben',
          duration: '60 Minuten',
          parts: '3 Schreibaufgaben',
          icon: PenLine,
          summary:
            'Persönliche E-Mail, Meinungsäußerung zu einem Diskussionsthema und formelle Nachricht.',
        },
        {
          title: 'Modul Sprechen',
          duration: 'ca. 15 Minuten',
          parts: '3 Teile · Paarprüfung',
          icon: MessageSquare,
          summary:
            'Gemeinsam etwas planen, Thema präsentieren und Anschlussfragen beantworten.',
        },
      ];

  return (
    <div
      lang={locale}
      className="flex min-h-dvh flex-col bg-[#F8FAFC] text-slate-900"
    >
      <SiteNavbar user={user} onUserChange={setUser} />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-6">
        <div className="border-b border-slate-200 pb-6">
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

          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center rounded-md bg-emerald-700 px-2.5 py-1 text-xs font-extrabold tracking-wide text-white uppercase">
              Goethe
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 ring-1 ring-amber-600/20">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {isEn ? 'Simulation in preparation' : 'Simulation in Vorbereitung'}
            </span>
          </div>

          <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            Goethe-Zertifikat B1
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
            {isEn
              ? 'The Goethe-Zertifikat B1 consists of four separately taken modules (pass threshold: 60 of 100 points per module). Interactive mock tests for the Goethe format will be added soon.'
              : 'Das Goethe-Zertifikat B1 besteht aus vier einzeln ablegbaren Modulen (Bestehensgrenze je Modul: 60 von 100 Punkten). Interaktive Modelltests für das Goethe-Format werden demnächst ergänzt.'}
          </p>
        </div>

        <section aria-labelledby="goethe-modules-heading">
          <h2
            id="goethe-modules-heading"
            className="mb-4 text-lg font-bold text-slate-950"
          >
            {isEn
              ? 'Goethe-Zertifikat B1 Module Overview'
              : 'Modulübersicht Goethe-Zertifikat B1'}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {modules.map((mod) => {
              const Icon = mod.icon;
              return (
                <article
                  key={mod.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-slate-950">
                          {mod.title}
                        </h3>
                        <p className="text-xs font-semibold text-slate-500">
                          {mod.parts}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                      {mod.duration}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {mod.summary}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-slate-950">
                {isEn
                  ? 'Ready to start practicing B1 right now?'
                  : 'Sofort mit B1 starten?'}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {isEn
                  ? 'Full digital telc Deutsch B1 mock tests are available right now with the complete authentic exam interface.'
                  : 'Die vollständigen digitalen telc Deutsch B1 Modelltests stehen Ihnen ab sofort mit kompletter Prüfungsansicht zur Verfügung.'}
              </p>
            </div>
            <Link
              href="/telc"
              className="inline-flex items-center gap-2 rounded-xl bg-[#CE1329] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#A60D1F]"
            >
              <span>
                {isEn ? 'Switch to telc Tests' : 'Zu den telc Tests wechseln'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
