'use client';

import React, { useState } from 'react';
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
  ExamRecord,
  OralScoreInput,
  SafeUser,
  WritingRubric,
} from '@/types/exam';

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
  const [attempt, setAttempt] = useState<AttemptRecord>(initialAttempt);
  const score = attempt.scoreSummary!;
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

  const saveEvaluation = async () => {
    setSavingEval(true);
    setEvalSavedMsg('');
    try {
      const res = await fetch(`/api/attempts/${attempt.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'evaluate',
          writingRubric: rubric,
          oralScore: includeOral ? oral : null,
        }),
      });
      const data = (await res.json()) as { attempt?: AttemptRecord };
      if (res.ok && data.attempt) {
        setAttempt(data.attempt);
        setEvalSavedMsg('Bewertung aktualisiert.');
      }
    } finally {
      setSavingEval(false);
    }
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
    <div className="flex min-h-dvh flex-col bg-[#E3E5E9] text-slate-900">
      {/* Header */}
      <header className="no-print bg-gradient-to-b from-[#0A1F44] to-[#0D2754] px-4 py-2 text-white sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-[56px] w-[60px] shrink-0 flex-col justify-between bg-[#CE1329] p-1.5 shadow-sm">
              <div className="flex items-start pt-0.5">
                <span className="mr-0.5 mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-white/90" />
                <span className="text-[20px] font-extrabold leading-none tracking-tight text-white">
                  telc
                </span>
              </div>
              <div className="text-[6px] font-bold tracking-[0.09em] text-white/95 uppercase">
                LANGUAGE TESTS
              </div>
            </div>
            <div>
              <h1 className="text-sm font-bold sm:text-base">
                Ergebnisblatt &amp; Auswertung · {exam.title}
              </h1>
              <p className="text-xs text-slate-300">
                Teilnehmer/in: {user.name} · Kennung: {user.candidateNumber}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded border border-[#4E7DC2] bg-[#164A9E] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#1D5BBF]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Drucken / PDF</span>
            </button>
            <Link
              href="/telc"
              className="inline-flex items-center gap-1.5 rounded border border-[#5EA1F6] bg-gradient-to-b from-[#2B82F6] to-[#1158C7] px-3 py-1.5 text-xs font-bold text-white hover:brightness-110"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Zurück zu den telc Tests</span>
            </Link>
          </div>
        </div>
      </header>
      <div className="no-print bg-[#1B3B71] px-4 py-1.5 text-xs font-bold tracking-wide text-white sm:px-6">
        <div className="mx-auto max-w-6xl">AUSWERTUNG &amp; LÖSUNGSHINWEISE</div>
      </div>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {/* Official Score Certificate Header */}
        <section className="rounded-md border border-slate-300 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-[#C8102E]">
                <Award className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  telc Deutsch B1 · Ergebnisübersicht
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

          {/* 4 Subtests Summary Grid */}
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
                Schriftlich gesamt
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

          {score.combinedTotalPoints !== null && (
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
          className="no-print flex overflow-x-auto rounded-t-md border border-slate-300 bg-white"
        >
          {[
            { id: 'overview', label: 'Teilpunktzahlen & Bewertung' },
            { id: 'lv', label: 'Leseverstehen (1–20)' },
            { id: 'sb', label: 'Sprachbausteine (21–40)' },
            { id: 'hv', label: 'Hörverstehen (41–60) & Transkripte' },
            { id: 'sa', label: 'Schriftlicher Ausdruck & Musterlösung' },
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
                className={`relative shrink-0 px-4 py-3 text-xs font-bold transition-colors sm:text-sm ${
                  isSel
                    ? 'text-[#C8102E]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {tab.label}
                {isSel && (
                  <span className="absolute inset-x-0 bottom-0 h-[3px] bg-[#C8102E]" />
                )}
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

            {/* Interactive telc B1 Writing Rubric + Oral Score */}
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
