'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Cloud,
  Filter,
  Printer,
  RotateCcw,
  Save,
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
import { LanguageSelect } from '@/components/LanguageSelect';
import { useSiteLocale } from '@/components/SiteLanguageContext';
import {
  HvReviewSection,
  LvReviewSection,
  SaReviewSection,
  SbReviewSection,
  countMistakesForParts,
} from './ExamAnswerReviewSections';

interface ResultsReviewClientProps {
  exam: ExamRecord;
  initialAttempt: AttemptRecord;
  user: SafeUser;
  isSyncedFallback?: boolean;
  hasUserAnswers?: boolean;
}

type ReviewTab = 'all' | 'lv' | 'sb' | 'hv' | 'sa' | 'overview';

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
  isSyncedFallback = false,
  hasUserAnswers = true,
}: ResultsReviewClientProps) {
  const missingUserAnswers = !hasUserAnswers;
  const { clerkUser } = useClerkAppUser();
  const { locale } = useSiteLocale();
  const isEn = locale === 'en';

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
    mock: isEn
      ? 'telc Deutsch B1 · Results & Complete Review'
      : 'telc Deutsch B1 · Ergebnis & Testauswertung',
    lesen: isEn
      ? 'telc Deutsch B1 · Reading Test Review'
      : 'telc Deutsch B1 · Lesen-Test Auswertung',
    grammar: isEn
      ? 'telc Deutsch B1 · Grammar Test Review'
      : 'telc Deutsch B1 · Grammatik-Test Auswertung',
    listening: isEn
      ? 'telc Deutsch B1 · Listening Test Review'
      : 'telc Deutsch B1 · Hörverstehen-Test Auswertung',
    writing: isEn
      ? 'telc Deutsch B1 · Writing Test Review'
      : 'telc Deutsch B1 · Schreiben-Test Auswertung',
  };
  const focusSummaryLabel: Record<ExamCategory, string> = {
    mock: isEn ? 'Written Total' : 'Schriftlich gesamt',
    lesen: isEn ? 'Reading Total' : 'Leseverstehen gesamt',
    grammar: isEn ? 'Grammar Total' : 'Sprachbausteine gesamt',
    listening: isEn ? 'Listening Total' : 'Hörverstehen gesamt',
    writing: isEn ? 'Writing Score' : 'Schriftlicher Ausdruck',
  };

  const [activeTab, setActiveTab] = useState<ReviewTab>('all');
  const [mistakesOnly, setMistakesOnly] = useState(false);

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

  const { content } = exam;
  const answers = attempt.answers;

  const { totalQuestions, mistakeCount } = useMemo(
    () => countMistakesForParts(content, answers, categorySpec.parts),
    [answers, categorySpec.parts, content]
  );

  const hasLv = category === 'mock' || category === 'lesen';
  const hasSb = category === 'mock' || category === 'grammar';
  const hasHv = category === 'mock' || category === 'listening';
  const hasSa = category === 'mock' || category === 'writing';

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
      setEvalSavedMsg(
        isEn
          ? 'Grading saved locally & synced to Clerk.'
          : 'Bewertung lokal & in Clerk gespeichert.'
      );
    } else {
      setEvalSavedMsg(
        res.error ??
          (isEn
            ? 'Could not save grading.'
            : 'Bewertung konnte nicht gespeichert werden.')
      );
    }
    setSavingEval(false);
  };

  const tabs: Array<{ id: ReviewTab; label: string }> = [
    {
      id: 'all',
      label:
        category === 'writing'
          ? isEn
            ? 'Letter & Explanations'
            : 'E-Mail & Auswertung'
          : isEn
            ? 'Complete Test & Answers'
            : 'Kompletter Test & Lösungen',
    },
    ...(hasLv
      ? [{ id: 'lv' as const, label: 'Leseverstehen (1–20)' }]
      : []),
    ...(hasSb
      ? [{ id: 'sb' as const, label: 'Sprachbausteine (21–40)' }]
      : []),
    ...(hasHv
      ? [{ id: 'hv' as const, label: 'Hörverstehen (41–60)' }]
      : []),
    ...(!isStandalone && hasSa
      ? [{ id: 'sa' as const, label: 'Schriftlicher Ausdruck' }]
      : []),
    {
      id: 'overview',
      label:
        category === 'writing'
          ? isEn
            ? 'Rubric Grading & Breakdown'
            : 'Bewertungsraster & Punkte'
          : isStandalone
            ? isEn
              ? 'Score Breakdown'
              : 'Teilpunktzahlen'
            : isEn
              ? 'Score Table & Grading'
              : 'Punkte & Bewertung',
    },
  ];

  return (
    <div
      lang={locale}
      className="studio-backdrop flex min-h-dvh flex-col text-slate-900"
    >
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
          <div className="flex flex-wrap items-center gap-2">
            <LanguageSelect id="results-language-select" />
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:bg-slate-50"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEn ? 'Print / PDF' : 'Drucken / PDF'}</span>
            </button>
            <Link
              href={`/exam/${exam.id}/start`}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEn ? 'Retake' : 'Wiederholen'}</span>
            </Link>
            <Link
              href={`/telc/${category}`}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-slate-950 px-3.5 py-1.5 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#CE1329]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEn ? 'Back to tests' : 'Zurück zu den Tests'}</span>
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
                  {isEn ? 'Submitted on ' : 'Abgegeben am '}
                  {attempt.submittedAt
                    ? new Date(attempt.submittedAt).toLocaleString(
                        isEn ? 'en-GB' : 'de-DE',
                        {
                          dateStyle: 'long',
                          timeStyle: 'short',
                          timeZone: 'Europe/Berlin',
                        }
                      )
                    : '—'}
                </p>
              </div>
            </div>

            <div className="text-right">
              <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                {isEn ? 'Overall Grade' : 'Gesamtprädikat'}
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
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-xs font-semibold text-slate-500">
                  Leseverstehen
                </div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900">
                  {score.leseverstehenPoints}{' '}
                  <span className="text-sm font-normal text-slate-500">/ 75</span>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-xs font-semibold text-slate-500">
                  Sprachbausteine
                </div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900">
                  {score.sprachbausteinePoints}{' '}
                  <span className="text-sm font-normal text-slate-500">/ 30</span>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-xs font-semibold text-slate-500">
                  Hörverstehen
                </div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900">
                  {score.hoerverstehenPoints}{' '}
                  <span className="text-sm font-normal text-slate-500">/ 75</span>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-xs font-semibold text-slate-500">
                  Schriftlicher Ausdruck
                </div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900">
                  {score.schriftlicherAusdruckPoints}{' '}
                  <span className="text-sm font-normal text-slate-500">/ 45</span>
                </div>
              </div>
              <div
                className={`rounded-xl border p-3.5 ${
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
                  {isEn ? 'Pass mark' : 'Bestehensgrenze'}: 135 Pkt. (60 %)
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
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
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
                    {sec.correctCount} / {sec.totalItems}{' '}
                    {sec.id === 'sa'
                      ? 'Leitpunkte'
                      : isEn
                        ? 'correct'
                        : 'richtig'}
                  </div>
                </div>
              ))}
              <div
                className={`rounded-xl border p-3.5 ${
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
                  {isEn ? 'Pass mark' : 'Bestehensgrenze'}: {focusThreshold}{' '}
                  Pkt. (60 %)
                </div>
              </div>
            </div>
          )}

          {!isStandalone && score.combinedTotalPoints !== null && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-300 bg-[#182230] px-4 py-3 text-white">
              <div>
                <span className="text-xs text-slate-300">
                  {isEn ? 'Oral Exam' : 'Mündliche Prüfung'}:{' '}
                  {score.oralTotalPoints} / 75 Pkt. (
                  {score.oralPassed
                    ? isEn
                      ? 'passed'
                      : 'bestanden'
                    : isEn
                      ? 'not passed'
                      : 'nicht bestanden'}
                  )
                </span>
                <div className="text-sm font-bold">
                  {isEn
                    ? 'Total Score (Written + Oral):'
                    : 'Gesamtpunktzahl (Schriftlich + Mündlich):'}{' '}
                  <span className="font-mono text-lg text-amber-300">
                    {score.combinedTotalPoints} / 300{' '}
                    {isEn ? 'pts' : 'Punkte'}
                  </span>
                </div>
              </div>
              <span className="rounded bg-[#C8102E] px-3 py-1 text-xs font-extrabold uppercase">
                {isEn ? 'Grade' : 'Prädikat'}: {score.gradeLabel}
              </span>
            </div>
          )}
          {isSyncedFallback && missingUserAnswers && (
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-sky-200 bg-sky-50/80 px-4 py-3 text-xs leading-relaxed text-sky-950">
              <Cloud className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
              <span>
                {isEn
                  ? `Synced result (${focusPoints} / ${focusMax} pts) from another browser or earlier session. Your individual selections stayed on that device, so the complete test with all correct answers, solutions, and detailed explanations is shown below.`
                  : `Synchronisiertes Ergebnis (${focusPoints} / ${focusMax} Pkt.) aus einem anderen Browser bzw. Gerät. Ihre einzelnen Antworten blieben dort gespeichert – unten sehen Sie den gesamten Test mit allen richtigen Antworten, Lösungen und detaillierten Erklärungen.`}
              </span>
            </div>
          )}
        </section>

        {/* Sub-navigation Tabs + Mistakes Filter */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label={
              isEn
                ? 'Exam review sections'
                : 'Detailansicht der Prüfungsteile'
            }
            className="studio-card flex max-w-full gap-1 overflow-x-auto rounded-2xl p-1.5"
          >
            {tabs.map((tab) => {
              const isSel = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSel}
                  onClick={() => setActiveTab(tab.id)}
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

          {!missingUserAnswers &&
            activeTab !== 'overview' &&
            activeTab !== 'sa' &&
            totalQuestions > 0 && (
            <div className="flex items-center gap-1 rounded-full border border-slate-900/[0.08] bg-white p-1 shadow-2xs">
              <button
                type="button"
                onClick={() => setMistakesOnly(false)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  !mistakesOnly
                    ? 'bg-slate-950 text-white'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <span>
                  {isEn
                    ? `All (${totalQuestions})`
                    : `Alle (${totalQuestions})`}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setMistakesOnly(true)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  mistakesOnly
                    ? 'bg-[#CE1329] text-white'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <Filter className="h-3 w-3" aria-hidden="true" />
                <span>
                  {isEn
                    ? `Mistakes (${mistakeCount})`
                    : `Nur Fehler (${mistakeCount})`}
                </span>
              </button>
            </div>
          )}
        </div>

        {!missingUserAnswers &&
          mistakesOnly &&
          mistakeCount === 0 &&
          activeTab !== 'overview' &&
          activeTab !== 'sa' && (
          <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/80 px-5 py-4 text-sm font-semibold text-emerald-900">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
            <span>
              {isEn
                ? 'Zero mistakes! You answered every objective question correctly.'
                : '0 Fehler! Sie haben alle Aufgaben richtig beantwortet.'}
            </span>
          </div>
        )}

        {/* Complete Test & Answers (All sections sequentially) */}
        {activeTab === 'all' && (
          <div className="space-y-8">
            {hasLv && (
              <LvReviewSection
                content={content}
                answers={answers}
                mistakesOnly={!missingUserAnswers && mistakesOnly}
                missingUserAnswers={missingUserAnswers}
                isEn={isEn}
              />
            )}
            {hasSb && (
              <SbReviewSection
                content={content}
                answers={answers}
                mistakesOnly={!missingUserAnswers && mistakesOnly}
                missingUserAnswers={missingUserAnswers}
                isEn={isEn}
              />
            )}
            {hasHv && (
              <HvReviewSection
                content={content}
                answers={answers}
                mistakesOnly={!missingUserAnswers && mistakesOnly}
                missingUserAnswers={missingUserAnswers}
                isEn={isEn}
              />
            )}
            {hasSa && (
              <SaReviewSection
                content={content}
                attempt={attempt}
                missingUserAnswers={isSyncedFallback}
                isEn={isEn}
              />
            )}
          </div>
        )}

        {activeTab === 'lv' && hasLv && (
          <LvReviewSection
            content={content}
            answers={answers}
            mistakesOnly={!missingUserAnswers && mistakesOnly}
            missingUserAnswers={missingUserAnswers}
            isEn={isEn}
          />
        )}

        {activeTab === 'sb' && hasSb && (
          <SbReviewSection
            content={content}
            answers={answers}
            mistakesOnly={!missingUserAnswers && mistakesOnly}
            missingUserAnswers={missingUserAnswers}
            isEn={isEn}
          />
        )}

        {activeTab === 'hv' && hasHv && (
          <HvReviewSection
            content={content}
            answers={answers}
            mistakesOnly={!missingUserAnswers && mistakesOnly}
            missingUserAnswers={missingUserAnswers}
            isEn={isEn}
          />
        )}

        {activeTab === 'sa' && hasSa && (
          <SaReviewSection
            content={content}
            attempt={attempt}
            missingUserAnswers={isSyncedFallback}
            isEn={isEn}
          />
        )}

        {/* Score Breakdown, Writing Rubric & Oral Calculator */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Section Table */}
            <section className="studio-card rounded-3xl p-5 sm:p-6">
              <h3 className="mb-3 text-base font-bold text-slate-900">
                {isEn
                  ? 'Score Breakdown by Subtest'
                  : 'Punktetabelle nach Subtests'}
              </h3>
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-left text-xs font-bold uppercase text-slate-500">
                    <th scope="col" className="py-2">
                      Subtest
                    </th>
                    <th scope="col" className="py-2 text-right">
                      {isEn ? 'Correct' : 'Richtig'}
                    </th>
                    <th scope="col" className="py-2 text-right">
                      {isEn ? 'Points' : 'Punkte'}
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

            {/* Interactive telc B1 Writing Rubric + (Mock-only) Oral Calculator */}
            {hasSa ? (
              <section className="studio-card space-y-5 rounded-3xl p-5 sm:p-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {isEn
                      ? 'Writing Rubric (max. 45 pts)'
                      : 'Bewertungsraster Schriftlicher Ausdruck (max. 45 Pkt.)'}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {isEn
                      ? 'Automated estimate based on word count and bullet coverage — adjust using the 3 official telc criteria (each ×3 weighted):'
                      : 'Automatische Vorabschätzung anhand von Wortanzahl und Leitpunkten – hier feinjustierbar nach den 3 offiziellen telc-Kriterien (jeweils ×3 gewichtet):'}
                  </p>
                </div>

                <div className="space-y-3">
                  {(
                    [
                      [
                        'aufgabenbewaeltigung',
                        'I. Aufgabenbewältigung (Leitpunkte)',
                      ],
                      [
                        'kommunikativeGestaltung',
                        'II. Kommunikative Gestaltung',
                      ],
                      [
                        'formaleRichtigkeit',
                        'III. Formale Richtigkeit (Grammatik/Lexik)',
                      ],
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
                                setRubric((prev) => ({
                                  ...prev,
                                  [key]: st.value,
                                }))
                              }
                              className={`rounded-lg border py-1.5 text-xs font-bold ${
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

                {/* Oral Score Calculator (Full Mock only) */}
                {!isStandalone && (
                  <div className="border-t border-slate-200 pt-4">
                    <label className="flex cursor-pointer items-center gap-2 text-sm font-bold text-slate-900">
                      <input
                        type="checkbox"
                        checked={includeOral}
                        onChange={(e) => setIncludeOral(e.target.checked)}
                        className="h-4 w-4 accent-[#C8102E]"
                      />
                      <span>
                        {isEn
                          ? 'Include Oral Exam (75 pts) in final grade'
                          : 'Mündliche Prüfung (75 Pkt.) für Gesamtnote einbeziehen'}
                      </span>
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
                                teil1: Math.min(
                                  15,
                                  Math.max(0, Number(e.target.value))
                                ),
                              }))
                            }
                            className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono text-sm"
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
                                teil2: Math.min(
                                  30,
                                  Math.max(0, Number(e.target.value))
                                ),
                              }))
                            }
                            className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono text-sm"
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
                                teil3: Math.min(
                                  30,
                                  Math.max(0, Number(e.target.value))
                                ),
                              }))
                            }
                            className="w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono text-sm"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {category === 'writing' && (
                  <div className="flex flex-wrap gap-2.5 border-t border-slate-200 pt-4">
                    <Link
                      href="/telc/writing"
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-50"
                    >
                      {isEn
                        ? 'More Writing tests'
                        : 'Weitere Schreiben-Tests'}
                    </Link>
                    <Link
                      href="/telc/mock"
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-50"
                    >
                      {isEn
                        ? 'Open Full Mock Tests (225 pts)'
                        : 'Zum kompletten Modelltest (225 Pkt.)'}
                    </Link>
                  </div>
                )}

                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="text-xs font-semibold text-emerald-700">
                    {evalSavedMsg}
                  </span>
                  <button
                    type="button"
                    disabled={savingEval}
                    onClick={saveEvaluation}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#182230] px-4 py-2 text-xs font-bold text-white hover:bg-[#243246] disabled:opacity-50"
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {savingEval
                        ? isEn
                          ? 'Saving…'
                          : 'Speichert…'
                        : isEn
                          ? 'Save Grading'
                          : 'Bewertung übernehmen'}
                    </span>
                  </button>
                </div>
              </section>
            ) : (
              <section className="studio-card flex flex-col justify-between space-y-5 rounded-3xl p-5 sm:p-6">
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-slate-900">
                    {isEn ? 'Evaluation' : 'Auswertung'} ·{' '}
                    {focusSummaryLabel[category]}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {isEn
                      ? `This standalone test evaluates this exam section. The 60% pass mark is ${focusThreshold} out of ${focusMax} points.`
                      : `Dieser separate Test bewertet ausschließlich die Aufgaben dieses Prüfungsteils aus dem Modelltest. Die Bestehensgrenze von 60 % entspricht ${focusThreshold} von ${focusMax} Punkten.`}
                  </p>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700">
                    <div className="flex items-center justify-between py-1">
                      <span>
                        {isEn ? 'Points Earned' : 'Erreichte Punktzahl'}
                      </span>
                      <span className="font-mono font-bold text-slate-900">
                        {focusPoints} / {focusMax} Pkt.
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-200 py-1">
                      <span>{isEn ? 'Duration' : 'Prüfungszeit'}</span>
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
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#182230] px-4 py-2 text-xs font-bold text-white hover:bg-[#243246]"
                  >
                    {isEn
                      ? 'More tests in this category'
                      : 'Weitere Tests dieser Kategorie'}
                  </Link>
                  <Link
                    href="/telc/mock"
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50"
                  >
                    {isEn
                      ? 'Open Full Mock Tests (225 pts)'
                      : 'Zum kompletten Modelltest (225 Pkt.)'}
                  </Link>
                </div>
              </section>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
