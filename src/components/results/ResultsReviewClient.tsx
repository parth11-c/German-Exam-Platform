'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  FileText,
  Headphones,
  Printer,
  Save,
  XCircle,
} from 'lucide-react';
import type {
  AttemptRecord,
  ExamCategory,
  ExamRecord,
  OralScoreInput,
  SafeUser,
  WritingRubric,
} from '@/types/exam';
import { getCategorySpec, normalizeExamCategory } from '@/lib/exam-categories';
import { exitFullscreenSafe } from '@/lib/fullscreen';
import { useClerkAppUser } from '@/lib/clerk-user';
import { syncAttemptMarkToClerk } from '@/lib/clerk-marks-sync';
import { updateLocalAttemptEvaluation } from '@/lib/local-attempts';

interface ResultsReviewClientProps {
  exam: ExamRecord;
  initialAttempt: AttemptRecord;
  user: SafeUser;
}

const RUBRIC_STEPS = [
  { label: 'A (5,0)', value: 5 },
  { label: 'B (3,5)', value: 3.5 },
  { label: 'C (1,5)', value: 1.5 },
  { label: 'D (0)', value: 0 },
];

export function ResultsReviewClient({
  exam,
  initialAttempt,
  user,
}: ResultsReviewClientProps) {
  const { clerkUser } = useClerkAppUser();
  const [attempt, setAttempt] = useState<AttemptRecord>(initialAttempt);
  const score = attempt.scoreSummary!;
  const category: ExamCategory = normalizeExamCategory(
    score.category ?? exam.category
  );
  const categorySpec = getCategorySpec(category);
  const isStandalone = category !== 'mock';
  const focusPoints = score.focusTotalPoints ?? score.writtenTotalPoints;
  const focusMax = score.focusMaxPoints ?? categorySpec.maxPoints;
  const focusThreshold = score.focusPassThreshold ?? categorySpec.passThreshold;
  const categoryResultTitle: Record<ExamCategory, string> = {
    mock: 'telc Deutsch B1 · Ergebnisübersicht',
    lesen: 'telc Deutsch B1 · Lesen-Test Ergebnis',
    grammar: 'telc Deutsch B1 · Grammatik-Test Ergebnis',
    listening: 'telc Deutsch B1 · Hörverstehen-Test Ergebnis',
  };
  const focusSummaryLabel: Record<ExamCategory, string> = {
    mock: 'Schriftlich gesamt',
    lesen: 'Leseverstehen gesamt',
    grammar: 'Sprachbausteine gesamt',
    listening: 'Hörverstehen gesamt',
  };
  const [activeTab, setActiveTab] = useState<
    'overview' | 'lv' | 'sb' | 'hv' | 'sa'
  >('overview');

  const [rubric, setRubric] = useState<WritingRubric>(
    attempt.writingRubric ?? score.writingAnalysis.suggestedRubric
  );
  const [oral, setOral] = useState<OralScoreInput>(
    attempt.oralScore ?? { teil1: 12, teil2: 24, teil3: 24 }
  );
  const [includeOral, setIncludeOral] = useState<boolean>(
    Boolean(attempt.oralScore)
  );
  const [savingEval, setSavingEval] = useState(false);
  const [evalSavedMsg, setEvalSavedMsg] = useState('');

  useEffect(() => {
    void exitFullscreenSafe();
  }, []);

  const saveEvaluation = () => {
    setSavingEval(true);
    setEvalSavedMsg('');
    const res = updateLocalAttemptEvaluation(
      attempt.id,
      exam,
      rubric,
      includeOral ? oral : null
    );
    if (res.attempt) {
      setAttempt(res.attempt);
      void syncAttemptMarkToClerk(clerkUser, res.attempt);
      setEvalSavedMsg('Bewertung lokal & in Clerk gespeichert.');
    } else {
      setEvalSavedMsg(
        res.error ?? 'Bewertung konnte nicht gespeichert werden.'
      );
    }
    setSavingEval(false);
  };

  const { content } = exam;
  const answers = attempt.answers;

  const renderStatusPill = (userAns: string | undefined, correctAns: string) => {
    const isCorrect =
      (userAns ?? '').trim().toLowerCase() === correctAns.trim().toLowerCase();
    return isCorrect ? (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        Richtig ({correctAns.toUpperCase()})
      </span>
    ) : (
      <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2 py-0.5 text-xs font-bold text-red-800">
        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
        Ihre Antwort: {userAns ? userAns.toUpperCase() : '—'} · Lösung:{' '}
        {correctAns.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="studio-backdrop flex min-h-dvh flex-col text-slate-900">
      {/* Header */}
      <header className="no-print border-b border-slate-900/[0.06] bg-white/85 px-4 py-3 backdrop-blur-md sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 items-center justify-center rounded-xl bg-[#CE1329] px-2.5 text-xs font-extrabold tracking-tight text-white">
              telc
            </span>
            <div>
              <h1 className="text-sm font-semibold text-slate-950 sm:text-base">
                {exam.title.replace(/^telc Deutsch B1\s*·\s*/i, '')}
              </h1>
              <p className="text-xs text-slate-500">
                {user.name} · {user.candidateNumber}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:bg-slate-50"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Drucken / PDF</span>
            </button>
            <Link
              href={`/telc/${category}`}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-slate-950 px-3.5 py-1.5 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#CE1329]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Zurück zu den Tests</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8 sm:px-6">
        {/* Official Score Certificate Header */}
        <section className="studio-card rounded-3xl p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-[#C8102E]">
                <Award className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {categoryResultTitle[category]}
                </h2>
                <p className="text-xs text-slate-500" suppressHydrationWarning>
                  Abgegeben am{' '}
                  {attempt.submittedAt
                    ? new Date(attempt.submittedAt).toLocaleString('de-DE', {
                        dateStyle: 'long',
                        timeStyle: 'short',
                        timeZone: 'Europe/Berlin',
                      })
                    : '—'}
                </p>
              </div>
            </div>

            <div className="text-right">
              <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Gesamtprädikat
              </div>
              <div
                className={`mt-0.5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-sm font-extrabold uppercase ${
                  score.overallPassed
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {score.gradeLabel}
              </div>
            </div>
          </div>

          {/* Subtests Summary Grid */}
          {!isStandalone ? (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <div className="rounded border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-xs font-semibold text-slate-500">
                  Leseverstehen
                </div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900">
                  {score.leseverstehenPoints}{' '}
                  <span className="text-sm font-normal text-slate-500">/ 75</span>
                </div>
              </div>
              <div className="rounded border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-xs font-semibold text-slate-500">
                  Sprachbausteine
                </div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900">
                  {score.sprachbausteinePoints}{' '}
                  <span className="text-sm font-normal text-slate-500">/ 30</span>
                </div>
              </div>
              <div className="rounded border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-xs font-semibold text-slate-500">
                  Hörverstehen
                </div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900">
                  {score.hoerverstehenPoints}{' '}
                  <span className="text-sm font-normal text-slate-500">/ 75</span>
                </div>
              </div>
              <div className="rounded border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-xs font-semibold text-slate-500">
                  Schriftlicher Ausdruck
                </div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900">
                  {score.schriftlicherAusdruckPoints}{' '}
                  <span className="text-sm font-normal text-slate-500">/ 45</span>
                </div>
              </div>
              <div
                className={`rounded border p-3.5 ${
                  score.writtenPassed
                    ? 'border-emerald-300 bg-emerald-50/70'
                    : 'border-red-300 bg-red-50/70'
                }`}
              >
                <div className="text-xs font-bold uppercase text-slate-700">
                  {focusSummaryLabel.mock}
                </div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900">
                  {score.writtenTotalPoints}{' '}
                  <span className="text-sm font-normal text-slate-600">/ 225</span>
                </div>
                <div className="mt-0.5 text-[11px] font-bold text-slate-600">
                  Bestehensgrenze: 135 Pkt. (60 %)
                </div>
              </div>
            </div>
          ) : (
            <div
              className={`mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 ${
                score.sections.length === 2 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
              }`}
            >
              {score.sections.map((sec) => (
                <div
                  key={sec.id}
                  className="rounded border border-slate-200 bg-slate-50 p-3.5"
                >
                  <div className="text-xs font-semibold text-slate-500">
                    {sec.label}
                  </div>
                  <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900">
                    {sec.pointsEarned}{' '}
                    <span className="text-sm font-normal text-slate-500">
                      / {sec.maxPoints}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-slate-500">
                    {sec.correctCount} / {sec.totalItems} richtig
                  </div>
                </div>
              ))}
              <div
                className={`rounded border p-3.5 ${
                  score.writtenPassed
                    ? 'border-emerald-300 bg-emerald-50/70'
                    : 'border-red-300 bg-red-50/70'
                }`}
              >
                <div className="text-xs font-bold uppercase text-slate-700">
                  {focusSummaryLabel[category]}
                </div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900">
                  {focusPoints}{' '}
                  <span className="text-sm font-normal text-slate-600">
                    / {focusMax}
                  </span>
                </div>
                <div className="mt-0.5 text-[11px] font-bold text-slate-600">
                  Bestehensgrenze: {focusThreshold} Pkt. (60 %)
                </div>
              </div>
            </div>
          )}

          {!isStandalone && score.combinedTotalPoints !== null && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded border border-slate-300 bg-[#182230] px-4 py-3 text-white">
              <div>
                <span className="text-xs text-slate-300">
                  Mündliche Prüfung: {score.oralTotalPoints} / 75 Pkt. (
                  {score.oralPassed ? 'bestanden' : 'nicht bestanden'})
                </span>
                <div className="text-sm font-bold">
                  Gesamtpunktzahl (Schriftlich + Mündlich):{' '}
                  <span className="font-mono text-lg text-amber-300">
                    {score.combinedTotalPoints} / 300 Punkte
                  </span>
                </div>
              </div>
              <span className="rounded bg-[#C8102E] px-3 py-1 text-xs font-extrabold uppercase">
                Prädikat: {score.gradeLabel}
              </span>
            </div>
          )}
        </section>

        {/* Sub-navigation Tabs */}
        <div
          role="tablist"
          aria-label="Detailansicht der Prüfungsteile"
          className="studio-card no-print flex gap-1 overflow-x-auto rounded-2xl p-1.5"
        >
          {[
            {
              id: 'overview',
              label: isStandalone
                ? 'Teilpunktzahlen'
                : 'Teilpunktzahlen & Bewertung',
            },
            ...(category === 'mock' || category === 'lesen'
              ? [{ id: 'lv', label: 'Leseverstehen (1–20)' }]
              : []),
            ...(category === 'mock' || category === 'grammar'
              ? [{ id: 'sb', label: 'Sprachbausteine (21–40)' }]
              : []),
            ...(category === 'mock' || category === 'listening'
              ? [{ id: 'hv', label: 'Hörverstehen (41–60) & Transkripte' }]
              : []),
            ...(category === 'mock'
              ? [{ id: 'sa', label: 'Schriftlicher Ausdruck & Musterlösung' }]
              : []),
          ].map((tab) => {
            const isSel = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSel}
                onClick={() =>
                  setActiveTab(tab.id as 'overview' | 'lv' | 'sb' | 'hv' | 'sa')
                }
                className={`shrink-0 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  isSel
                    ? 'bg-slate-950 text-white shadow-2xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: Overview, Writing Rubric & Oral Calculator */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Section Table */}
            <section className="rounded-md border border-slate-300 bg-white p-5 shadow-xs">
              <h3 className="mb-3 text-base font-bold text-slate-900">
                Punktetabelle nach Subtests
              </h3>
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-left text-xs font-bold uppercase text-slate-500">
                    <th scope="col" className="py-2">
                      Subtest
                    </th>
                    <th scope="col" className="py-2 text-right">
                      Richtig
                    </th>
                    <th scope="col" className="py-2 text-right">
                      Punkte
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {score.sections.map((sec) => (
                    <tr key={sec.id}>
                      <td className="py-2.5 font-medium text-slate-800">
                        {sec.label}
                      </td>
                      <td className="py-2.5 text-right font-mono text-xs text-slate-600">
                        {sec.correctCount} / {sec.totalItems}
                      </td>
                      <td className="py-2.5 text-right font-mono font-bold text-slate-900">
                        {sec.pointsEarned} / {sec.maxPoints}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            {/* Interactive telc B1 Writing Rubric + Oral Score (Full Mock only) */}
            {!isStandalone ? (
              <section className="space-y-5 rounded-md border border-slate-300 bg-white p-5 shadow-xs">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Bewertungsraster Schriftlicher Ausdruck (max. 45 Pkt.)
                </h3>
                <p className="mt-0.5 text-xs text-slate-600">
                  Automatische Vorabschätzung anhand von Wortanzahl und Leitpunkten – hier feinjustierbar nach den 3 offiziellen telc-Kriterien (jeweils ×3 gewichtet):
                </p>
              </div>

              <div className="space-y-3">
                {(
                  [
                    ['aufgabenbewaeltigung', 'I. Aufgabenbewältigung (Leitpunkte)'],
                    ['kommunikativeGestaltung', 'II. Kommunikative Gestaltung'],
                    ['formaleRichtigkeit', 'III. Formale Richtigkeit (Grammatik/Lexik)'],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key}>
                    <div className="mb-1 text-xs font-bold text-slate-700">
                      {label}
                    </div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {RUBRIC_STEPS.map((st) => {
                        const active = rubric[key] === st.value;
                        return (
                          <button
                            key={st.label}
                            type="button"
                            onClick={() =>
                              setRubric((prev) => ({ ...prev, [key]: st.value }))
                            }
                            className={`rounded border py-1.5 text-xs font-bold ${
                              active
                                ? 'border-[#C8102E] bg-[#C8102E] text-white'
                                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {st.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Oral Score Calculator */}
              <div className="border-t border-slate-200 pt-4">
                <label className="flex cursor-pointer items-center gap-2 text-sm font-bold text-slate-900">
                  <input
                    type="checkbox"
                    checked={includeOral}
                    onChange={(e) => setIncludeOral(e.target.checked)}
                    className="h-4 w-4 accent-[#C8102E]"
                  />
                  <span>Mündliche Prüfung (75 Pkt.) für Gesamtnote einbeziehen</span>
                </label>

                {includeOral && (
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div>
                      <label
                        htmlFor="oral-1"
                        className="mb-1 block text-xs font-semibold text-slate-600"
                      >
                        Teil 1 (max. 15)
                      </label>
                      <input
                        id="oral-1"
                        type="number"
                        min={0}
                        max={15}
                        step={0.5}
                        value={oral.teil1}
                        onChange={(e) =>
                          setOral((p) => ({
                            ...p,
                            teil1: Math.min(15, Math.max(0, Number(e.target.value))),
                          }))
                        }
                        className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm font-mono"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="oral-2"
                        className="mb-1 block text-xs font-semibold text-slate-600"
                      >
                        Teil 2 (max. 30)
                      </label>
                      <input
                        id="oral-2"
                        type="number"
                        min={0}
                        max={30}
                        step={0.5}
                        value={oral.teil2}
                        onChange={(e) =>
                          setOral((p) => ({
                            ...p,
                            teil2: Math.min(30, Math.max(0, Number(e.target.value))),
                          }))
                        }
                        className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm font-mono"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="oral-3"
                        className="mb-1 block text-xs font-semibold text-slate-600"
                      >
                        Teil 3 (max. 30)
                      </label>
                      <input
                        id="oral-3"
                        type="number"
                        min={0}
                        max={30}
                        step={0.5}
                        value={oral.teil3}
                        onChange={(e) =>
                          setOral((p) => ({
                            ...p,
                            teil3: Math.min(30, Math.max(0, Number(e.target.value))),
                          }))
                        }
                        className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-sm font-mono"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="text-xs font-semibold text-emerald-700">
                  {evalSavedMsg}
                </span>
                <button
                  type="button"
                  disabled={savingEval}
                  onClick={saveEvaluation}
                  className="inline-flex items-center gap-1.5 rounded bg-[#182230] px-4 py-2 text-xs font-bold text-white hover:bg-[#243246] disabled:opacity-50"
                >
                  <Save className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{savingEval ? 'Speichert…' : 'Bewertung übernehmen'}</span>
                </button>
              </div>
            </section>
            ) : (
              <section className="flex flex-col justify-between space-y-5 rounded-md border border-slate-300 bg-white p-5 shadow-xs">
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-slate-900">
                    Auswertung · {focusSummaryLabel[category]}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600">
                    Dieser separate Test bewertet ausschließlich die Aufgaben dieses
                    Prüfungsteils aus dem Modelltest. Die Bestehensgrenze von 60 %
                    entspricht <strong>{focusThreshold}</strong> von{' '}
                    <strong>{focusMax} Punkten</strong>.
                  </p>
                  <div className="rounded border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700">
                    <div className="flex items-center justify-between py-1">
                      <span>Erreichte Punktzahl</span>
                      <span className="font-mono font-bold text-slate-900">
                        {focusPoints} / {focusMax} Pkt.
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-200 py-1">
                      <span>Prüfungszeit</span>
                      <span className="font-mono font-semibold text-slate-800">
                        {categorySpec.totalMinutes} Min.
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-200 py-1">
                      <span>Status</span>
                      <span
                        className={`font-bold ${
                          score.writtenPassed
                            ? 'text-emerald-700'
                            : 'text-red-700'
                        }`}
                      >
                        {score.gradeLabel}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <Link
                    href={`/telc/${category}`}
                    className="inline-flex items-center gap-1.5 rounded bg-[#182230] px-4 py-2 text-xs font-bold text-white hover:bg-[#243246]"
                  >
                    Weitere Tests dieser Kategorie
                  </Link>
                  <Link
                    href="/telc/mock"
                    className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50"
                  >
                    Zum kompletten Modelltest (225 Pkt.)
                  </Link>
                </div>
              </section>
            )}
          </div>
        )}

        {/* TAB 2: Leseverstehen Review */}
        {activeTab === 'lv' && (
          <div className="space-y-4">
            <section className="rounded-md border border-slate-300 bg-white p-5 shadow-xs">
              <h3 className="mb-3 text-base font-bold text-slate-900">
                Leseverstehen Teil 1 (Aufgaben 1–5)
              </h3>
              <div className="space-y-3">
                {content.lv1.items.map((item) => (
                  <div
                    key={item.itemNumber}
                    className="rounded border border-slate-200 p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-slate-900">
                        Aufgabe {item.itemNumber} ({item.label})
                      </span>
                      {renderStatusPill(
                        answers[String(item.itemNumber)],
                        item.correctOption
                      )}
                    </div>
                    <p className="mt-1.5 text-sm text-slate-700">{item.body}</p>
                    <p className="mt-2 rounded bg-slate-50 px-2.5 py-1.5 text-xs text-slate-600">
                      <strong>Begründung:</strong> {item.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-md border border-slate-300 bg-white p-5 shadow-xs">
              <h3 className="mb-3 text-base font-bold text-slate-900">
                Leseverstehen Teil 2 (Aufgaben 6–10)
              </h3>
              <div className="space-y-3">
                {content.lv2.items.map((q) => (
                  <div
                    key={q.itemNumber}
                    className="rounded border border-slate-200 p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-slate-900">
                        {q.itemNumber}. {q.prompt}
                      </span>
                      {renderStatusPill(
                        answers[String(q.itemNumber)],
                        q.correctOption
                      )}
                    </div>
                    <p className="mt-2 rounded bg-slate-50 px-2.5 py-1.5 text-xs text-slate-600">
                      <strong>Begründung:</strong> {q.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-md border border-slate-300 bg-white p-5 shadow-xs">
              <h3 className="mb-3 text-base font-bold text-slate-900">
                Leseverstehen Teil 3 (Aufgaben 11–20)
              </h3>
              <div className="space-y-3">
                {content.lv3.items.map((sit) => (
                  <div
                    key={sit.itemNumber}
                    className="rounded border border-slate-200 p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-slate-900">
                        {sit.itemNumber}. {sit.text}
                      </span>
                      {renderStatusPill(
                        answers[String(sit.itemNumber)],
                        sit.correctOption
                      )}
                    </div>
                    <p className="mt-2 rounded bg-slate-50 px-2.5 py-1.5 text-xs text-slate-600">
                      <strong>Begründung:</strong> {sit.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB 3: Sprachbausteine Review */}
        {activeTab === 'sb' && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <section className="rounded-md border border-slate-300 bg-white p-5 shadow-xs">
              <h3 className="mb-3 text-base font-bold text-slate-900">
                Sprachbausteine Teil 1 (21–30)
              </h3>
              <div className="space-y-2.5">
                {content.sb1.items.map((gap) => {
                  const ans = answers[String(gap.itemNumber)];
                  const corOpt = gap.options.find(
                    (o) => o.id === gap.correctOption
                  );
                  return (
                    <div
                      key={gap.itemNumber}
                      className="rounded border border-slate-200 p-3 text-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold">
                          Lücke {gap.itemNumber} ({gap.correctOption}) {corOpt?.text}
                        </span>
                        {renderStatusPill(ans, gap.correctOption)}
                      </div>
                      <p className="mt-1.5 text-xs text-slate-600">
                        {gap.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="rounded-md border border-slate-300 bg-white p-5 shadow-xs">
              <h3 className="mb-3 text-base font-bold text-slate-900">
                Sprachbausteine Teil 2 (31–40)
              </h3>
              <div className="space-y-2.5">
                {content.sb2.items.map((gap) => {
                  const ans = answers[String(gap.itemNumber)];
                  const corWord = content.sb2.wordBank.find(
                    (w) => w.id === gap.correctOption
                  );
                  return (
                    <div
                      key={gap.itemNumber}
                      className="rounded border border-slate-200 p-3 text-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold">
                          Lücke {gap.itemNumber} ({gap.correctOption}){' '}
                          {corWord?.word}
                        </span>
                        {renderStatusPill(ans, gap.correctOption)}
                      </div>
                      <p className="mt-1.5 text-xs text-slate-600">
                        {gap.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* TAB 4: Hörverstehen Review + Audio + Transcripts */}
        {activeTab === 'hv' && (
          <div className="space-y-5">
            {(['hv1', 'hv2', 'hv3'] as const).map((partKey, idx) => {
              const part = content[partKey];
              return (
                <section
                  key={partKey}
                  className="rounded-md border border-slate-300 bg-white p-5 shadow-xs"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                    <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                      <Headphones className="h-4 w-4 text-[#C8102E]" aria-hidden="true" />
                      <span>Hörverstehen Teil {idx + 1}</span>
                    </h3>
                    <audio controls src={part.audioUrl} className="h-9" />
                  </div>

                  <div className="space-y-2.5">
                    {part.items.map((item) => (
                      <div
                        key={item.itemNumber}
                        className="rounded border border-slate-200 p-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-bold text-slate-900">
                            {item.itemNumber}. {item.statement}
                          </span>
                          {renderStatusPill(
                            answers[String(item.itemNumber)],
                            item.correctOption
                          )}
                        </div>
                        <p className="mt-1 text-xs text-slate-600">
                          {item.explanation}
                        </p>
                      </div>
                    ))}
                  </div>

                  <details className="mt-4 rounded border border-slate-200 bg-slate-50 p-3">
                    <summary className="cursor-pointer text-xs font-bold text-slate-800">
                      Hörtext-Transkript anzeigen
                    </summary>
                    <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-slate-700">
                      {part.transcript}
                    </p>
                  </details>
                </section>
              );
            })}
          </div>
        )}

        {/* TAB 5: Schriftlicher Ausdruck & Sample */}
        {activeTab === 'sa' && (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <section className="rounded-md border border-slate-300 bg-white p-5 shadow-xs">
              <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-2">
                <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
                  <FileText className="h-4 w-4 text-[#C8102E]" aria-hidden="true" />
                  <span>Ihre abgegebene E-Mail</span>
                </h3>
                <span className="font-mono text-xs font-bold text-slate-600">
                  {score.writingAnalysis.wordCount} Wörter
                </span>
              </div>
              <div className="min-h-[220px] whitespace-pre-line rounded border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-900">
                {attempt.writingText || '— Kein Text abgegeben —'}
              </div>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-slate-700">
                {score.writingAnalysis.feedbackNotes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-md border border-slate-300 bg-white p-5 shadow-xs">
              <h3 className="mb-3 border-b border-slate-200 pb-2 text-base font-bold text-slate-900">
                Musterlösung (B1-Referenztext)
              </h3>
              <div className="whitespace-pre-line rounded border border-emerald-200 bg-emerald-50/40 p-4 text-sm leading-relaxed text-slate-800">
                {content.sa.sampleResponse}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
