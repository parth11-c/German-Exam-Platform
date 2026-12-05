'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { AttemptRecord, ExamCategory, SafeUser } from '@/types/exam';
import { getCategorySpec } from '@/lib/exam-categories';
import { SiteNavbar } from './SiteNavbar';
import { SiteFooter } from './SiteFooter';
import { useSiteLocale } from './SiteLanguageContext';

interface HistoryClientProps {
  initialUser: SafeUser;
  attempts: AttemptRecord[];
}

export function HistoryClient({ initialUser, attempts }: HistoryClientProps) {
  const [user, setUser] = useState<SafeUser | null>(initialUser);
  const [filter, setFilter] = useState<'all' | ExamCategory>('all');
  const { locale } = useSiteLocale();
  const isEn = locale === 'en';

  const filteredAttempts = attempts.filter((att) => {
    if (filter === 'all') return true;
    const cat = att.examCategory ?? att.scoreSummary?.category ?? 'mock';
    return cat === filter;
  });

  const trackLabel: Record<ExamCategory, string> = {
    mock: 'Mock',
    lesen: 'Lesen',
    grammar: 'Grammar',
    listening: 'Listening',
  };

  return (
    <div
      lang={locale}
      className="studio-backdrop flex min-h-dvh flex-col text-slate-900"
    >
      <SiteNavbar user={user} onUserChange={setUser} />

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-7 px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Link
              href="/telc"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-950"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEn ? 'Back to telc' : 'Zurück zu telc'}</span>
            </Link>
            <h1 className="studio-heading mt-3 text-[clamp(1.65rem,1.3rem+1.4vw,2.15rem)] font-semibold tracking-[-0.025em] text-slate-950">
              {isEn ? 'Results & History' : 'Ergebnisse & Verlauf'}
            </h1>
            <p className="studio-prose mt-1 text-sm text-slate-500">
              {isEn
                ? 'All completed and in-progress attempts.'
                : 'Alle abgeschlossenen und laufenden Prüfungen.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-1 rounded-full border border-slate-900/[0.06] bg-slate-100/70 p-1">
            {(['all', 'mock', 'lesen', 'grammar', 'listening'] as const).map(
              (key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    filter === key
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-500 hover:text-slate-950'
                  }`}
                >
                  {key === 'all' ? (isEn ? 'All' : 'Alle') : trackLabel[key]}
                </button>
              )
            )}
          </div>
        </div>

        {filteredAttempts.length === 0 ? (
          <div className="studio-card rounded-3xl p-12 text-center">
            <p className="text-sm text-slate-500">
              {isEn
                ? 'No attempts found in this category.'
                : 'Noch keine Versuche in dieser Kategorie.'}
            </p>
            <Link
              href="/telc"
              className="mt-5 inline-flex min-h-9 items-center gap-1.5 rounded-full bg-slate-950 px-5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#CE1329]"
            >
              <span>{isEn ? 'Browse tests' : 'Tests ansehen'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="history-table-caption"
            className="studio-card overflow-x-auto rounded-3xl"
          >
            <table className="w-full border-collapse text-left text-xs">
              <caption id="history-table-caption" className="sr-only">
                {isEn ? 'Results & History' : 'Ergebnisse & Verlauf'}
              </caption>
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                  <th scope="col" className="px-6 py-4">
                    {isEn ? 'Test' : 'Test'}
                  </th>
                  <th scope="col" className="px-5 py-4">
                    {isEn ? 'Category' : 'Bereich'}
                  </th>
                  <th scope="col" className="px-5 py-4">
                    {isEn ? 'Date' : 'Datum'}
                  </th>
                  <th scope="col" className="px-5 py-4">
                    {isEn ? 'Score' : 'Punkte'}
                  </th>
                  <th scope="col" className="px-5 py-4">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-4 text-right">
                    {isEn ? 'Action' : 'Öffnen'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAttempts.map((att) => {
                  const score = att.scoreSummary;
                  const cat = att.examCategory ?? score?.category ?? 'mock';
                  const spec = getCategorySpec(cat);
                  const maxPts = score?.focusMaxPoints ?? spec.maxPoints;
                  const pts = score
                    ? score.focusTotalPoints ?? score.writtenTotalPoints
                    : null;

                  return (
                    <tr
                      key={att.id}
                      className="transition-colors hover:bg-slate-50/70"
                    >
                      <td className="px-6 py-4 font-semibold text-slate-950">
                        {att.examTitle ?? att.examId}
                      </td>
                      <td className="px-5 py-4 text-slate-500">
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
                          {trackLabel[cat]}
                        </span>
                      </td>
                      <td
                        className="px-5 py-4 text-slate-500 tabular-nums"
                        suppressHydrationWarning
                      >
                        {new Date(att.startedAt).toLocaleDateString(
                          isEn ? 'en-GB' : 'de-DE',
                          {
                            dateStyle: 'medium',
                            timeZone: 'Europe/Berlin',
                          }
                        )}
                      </td>
                      <td className="px-5 py-4 font-mono font-semibold text-slate-950 tabular-nums">
                        {pts !== null ? `${pts} / ${maxPts}` : '—'}
                      </td>
                      <td className="px-5 py-4">
                        {att.status === 'in_progress' ? (
                          <span className="inline-flex items-center gap-1.5 font-medium text-amber-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                            {isEn ? 'In progress' : 'Laufend'}
                          </span>
                        ) : score?.writtenPassed ? (
                          <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                            <CheckCircle2
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            {isEn ? 'Passed' : 'Bestanden'}
                          </span>
                        ) : (
                          <span className="font-medium text-red-700">
                            {isEn ? 'Not passed' : 'Nicht bestanden'}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        {att.status === 'in_progress' ? (
                          <Link
                            href={`/attempt/${att.id}`}
                            className="inline-flex min-h-8 items-center gap-1 rounded-full bg-slate-950 px-3.5 py-1 font-semibold text-white transition-colors hover:bg-[#CE1329]"
                          >
                            {isEn ? 'Resume' : 'Fortsetzen'}
                          </Link>
                        ) : (
                          <Link
                            href={`/results/${att.id}`}
                            className="inline-flex min-h-8 items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-1 font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                          >
                            {isEn ? 'Results' : 'Details'}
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
      </main>

      <SiteFooter />
    </div>
  );
}
