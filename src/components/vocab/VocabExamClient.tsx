'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Globe,
  Infinity as InfinityIcon,
  Play,
  Send,
  Timer,
} from 'lucide-react';
import type { ExamMode } from '@/types/exam';
import type { VocabAttemptRecord } from '@/types/vocab';
import { useClerkAppUser } from '@/lib/clerk-user';
import { syncVocabMarkToClerk } from '@/lib/clerk-marks-sync';
import { useIsHydrated } from '@/lib/local-store-utils';
import {
  createLocalVocabAttempt,
  saveLocalVocabAttemptProgress,
  submitLocalVocabAttempt,
} from '@/lib/vocab-attempts';
import {
  formatVocabQuestionSentence,
  getVocabTestById,
  VOCAB_CATEGORY_LABELS,
} from '@/lib/vocab-bank';
import { useSiteLocale } from '@/components/SiteLanguageContext';

interface VocabExamClientProps {
  testId: string;
}

function formatCountdown(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function VocabExamClient({ testId }: VocabExamClientProps) {
  const router = useRouter();
  const { locale, toggleLocale } = useSiteLocale();
  const isEn = locale === 'en';
  const hydrated = useIsHydrated();
  const { isLoaded, user, clerkUser } = useClerkAppUser();

  const test = useMemo(() => getVocabTestById(testId), [testId]);

  const [mode, setMode] = useState<ExamMode>('strict');
  const [attempt, setAttempt] = useState<VocabAttemptRecord | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const submittedOnceRef = useRef(false);
  const answersRef = useRef(answers);
  const flaggedRef = useRef(flaggedIds);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    flaggedRef.current = flaggedIds;
  }, [flaggedIds]);

  const finalizeAndSubmit = useCallback(() => {
    if (!attempt || submittedOnceRef.current) return;
    submittedOnceRef.current = true;
    const finalized = submitLocalVocabAttempt(
      attempt.id,
      answersRef.current,
      flaggedRef.current
    );
    if (finalized) {
      void syncVocabMarkToClerk(clerkUser, finalized);
      router.replace(`/vocab/results/${finalized.id}`);
    } else {
      router.replace('/vocab');
    }
  }, [attempt, clerkUser, router]);

  // Countdown timer for timed exam mode
  useEffect(() => {
    if (!attempt || attempt.mode !== 'strict') return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          finalizeAndSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [attempt, finalizeAndSubmit]);

  const activeQuestion = test?.questions[currentIndex];

  // Keyboard shortcuts when inside active test (not modal)
  useEffect(() => {
    if (!attempt || !activeQuestion || showSubmitModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toLowerCase();
      let pickedId: 'a' | 'b' | 'c' | 'd' | null = null;
      if (key === '1' || key === 'a') pickedId = 'a';
      if (key === '2' || key === 'b') pickedId = 'b';
      if (key === '3' || key === 'c') pickedId = 'c';
      if (key === '4' || key === 'd') pickedId = 'd';

      if (pickedId) {
        e.preventDefault();
        setAnswers((prev) => {
          const next = { ...prev, [activeQuestion.id]: pickedId! };
          saveLocalVocabAttemptProgress(attempt.id, { answers: next });
          return next;
        });
      } else if (e.key === 'ArrowRight' && test) {
        setCurrentIndex((idx) => Math.min(test.questions.length - 1, idx + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((idx) => Math.max(0, idx - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeQuestion, attempt, showSubmitModal, test]);

  if (!test) {
    return (
      <div className="studio-backdrop flex min-h-dvh flex-col items-center justify-center px-4 text-center">
        <div className="studio-card max-w-md rounded-3xl p-8">
          <h1 className="text-lg font-semibold text-slate-950">
            {isEn ? 'Vocabulary test not found' : 'Wortschatz-Test nicht gefunden'}
          </h1>
          <Link
            href="/vocab"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-5 py-2 text-xs font-semibold text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isEn ? 'Back to Vocabulary' : 'Zur Übersicht'}</span>
          </Link>
        </div>
      </div>
    );
  }

  if (!hydrated || !isLoaded || !user) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#FAFAFB] text-sm font-semibold text-slate-600">
        {isEn ? 'Loading vocabulary test…' : 'Wortschatz-Test wird geladen…'}
      </div>
    );
  }

  const handleStartTest = () => {
    setErrorMsg(null);
    submittedOnceRef.current = false;
    const { attempt: created, error } = createLocalVocabAttempt(
      user.id,
      test,
      mode
    );
    if (!created) {
      setErrorMsg(error ?? 'Error starting test');
      return;
    }
    setAnswers({});
    setFlaggedIds([]);
    setCurrentIndex(0);
    setSecondsLeft(test.recommendedMinutes * 60);
    setAttempt(created);
  };

  // Phase 1: Preflight start screen (clean restart, zero Resume buttons)
  if (!attempt) {
    return (
      <div
        lang={locale}
        className="studio-backdrop flex min-h-dvh flex-col items-center justify-center px-4 py-12"
      >
        <div className="studio-card w-full max-w-2xl rounded-3xl p-7 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/vocab"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-950"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEn ? 'Back to Vocabulary' : 'Zur Wortschatz-Übersicht'}</span>
            </Link>
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEn ? 'Deutsch' : 'English'}</span>
            </button>
          </div>

          <div className="mt-5">
            <span className="inline-flex items-center rounded-full bg-amber-100/80 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
              {test.cefrLevel} · {isEn ? 'Vocabulary & Verbs' : 'Wortschatz & Verben'}
            </span>
            <h1 className="studio-heading mt-3 text-2xl font-semibold tracking-tight text-slate-950">
              {isEn ? test.titleEn : test.titleDe}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {isEn ? test.descriptionEn : test.descriptionDe}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
              <div className="text-[10px] font-bold tracking-wide text-amber-900 uppercase">
                {isEn ? 'Part 1 (1–8)' : 'Teil 1 (1–8)'}
              </div>
              <div className="mt-1 text-xs font-semibold text-slate-950">
                {VOCAB_CATEGORY_LABELS.meaning_match[isEn ? 'en' : 'de']}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
              <div className="text-[10px] font-bold tracking-wide text-indigo-800 uppercase">
                {isEn ? 'Part 2 (9–14)' : 'Teil 2 (9–14)'}
              </div>
              <div className="mt-1 text-xs font-semibold text-slate-950">
                {VOCAB_CATEGORY_LABELS.verb_preposition[isEn ? 'en' : 'de']}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
              <div className="text-[10px] font-bold tracking-wide text-emerald-800 uppercase">
                {isEn ? 'Part 3 (15–20)' : 'Teil 3 (15–20)'}
              </div>
              <div className="mt-1 text-xs font-semibold text-slate-950">
                {VOCAB_CATEGORY_LABELS.multi_meaning[isEn ? 'en' : 'de']}
              </div>
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2 text-xs font-semibold text-slate-700">
              {isEn ? 'Choose test mode' : 'Testmodus wählen'}
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setMode('strict')}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                  mode === 'strict'
                    ? 'border-slate-950 bg-white ring-2 ring-slate-950/15'
                    : 'border-slate-200 bg-white/70 hover:bg-white'
                }`}
              >
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white">
                  <Timer className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs font-bold text-slate-950">
                    {isEn
                      ? `Timed Mode (${test.recommendedMinutes} min)`
                      : `Prüfungsmodus (${test.recommendedMinutes} Min.)`}
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-600">
                    {isEn
                      ? 'Simulates focused B1 exam pacing with automatic submission when time ends.'
                      : 'Simuliert zügiges Prüfungstempo mit Countdown und automatischer Abgabe.'}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setMode('practice')}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                  mode === 'practice'
                    ? 'border-slate-950 bg-white ring-2 ring-slate-950/15'
                    : 'border-slate-200 bg-white/70 hover:bg-white'
                }`}
              >
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-900">
                  <InfinityIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs font-bold text-slate-950">
                    {isEn
                      ? 'Untimed Practice Mode'
                      : 'Übungsmodus (ohne Zeitdruck)'}
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-600">
                    {isEn
                      ? 'Take your time analyzing each context sentence; full explanations unlock after submitting.'
                      : 'In Ruhe jeden Kontextsatz prüfen; ausführliche Erklärungen erscheinen direkt nach Abgabe.'}
                  </p>
                </div>
              </button>
            </div>
          </div>

          {errorMsg && (
            <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-800">
              {errorMsg}
            </p>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-5">
            <div className="text-xs text-slate-500">
              {isEn
                ? `20 questions · Pass threshold ${test.passThreshold}/20 (60%)`
                : `20 Aufgaben · Bestanden ab ${test.passThreshold}/20 (60 %)`}
            </div>
            <button
              type="button"
              onClick={handleStartTest}
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-slate-950 px-6 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-indigo-600"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {isEn ? 'Start Vocabulary Test' : 'Wortschatz-Test starten'}
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Phase 2: Active Question Workspace
  const q = activeQuestion!;
  const selectedAns = answers[q.id];
  const isFlagged = flaggedIds.includes(q.id);
  const answeredCount = test.questions.filter(
    (item) => (answers[item.id] ?? '').trim().length > 0
  ).length;
  const blankCount = test.questions.length - answeredCount;
  const selectedOptionText = selectedAns
    ? q.options.find((o) => o.id === selectedAns)?.text
    : undefined;
  const formattedContext = formatVocabQuestionSentence(q, selectedOptionText);

  const handleSelectOption = (optionId: 'a' | 'b' | 'c' | 'd') => {
    const nextAnswers = { ...answers, [q.id]: optionId };
    setAnswers(nextAnswers);
    saveLocalVocabAttemptProgress(attempt.id, { answers: nextAnswers });
  };

  const handleToggleFlag = () => {
    const nextFlagged = isFlagged
      ? flaggedIds.filter((id) => id !== q.id)
      : [...flaggedIds, q.id];
    setFlaggedIds(nextFlagged);
    saveLocalVocabAttemptProgress(attempt.id, {
      flaggedQuestionIds: nextFlagged,
    });
  };

  const categoryBadgeClass =
    q.category === 'meaning_match'
      ? 'bg-amber-100/90 text-amber-900'
      : q.category === 'verb_preposition'
        ? 'bg-indigo-100/90 text-indigo-900'
        : 'bg-emerald-100/90 text-emerald-900';

  return (
    <div
      lang={locale}
      className="studio-backdrop flex min-h-dvh flex-col text-slate-900"
    >
      {/* Top Exam Header */}
      <header className="sticky top-0 z-30 border-b border-slate-900/[0.08] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/vocab"
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">
                {isEn ? 'Exit' : 'Abbrechen'}
              </span>
            </Link>
            <div className="min-w-0">
              <div className="truncate text-xs font-semibold text-slate-950 sm:text-sm">
                {isEn ? test.titleEn : test.titleDe}
              </div>
              <div className="text-[11px] text-slate-500">
                {isEn
                  ? `Answered ${answeredCount}/${test.questions.length}`
                  : `Beantwortet ${answeredCount}/${test.questions.length}`}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {attempt.mode === 'strict' && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-bold tabular-nums ${
                  secondsLeft <= 120
                    ? 'border-red-300 bg-red-50 text-red-700'
                    : 'border-slate-200 bg-white text-slate-800'
                }`}
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{formatCountdown(secondsLeft)}</span>
              </span>
            )}

            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex h-8 items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              aria-label={isEn ? 'Switch language to German' : 'Sprache auf Englisch'}
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">
                {isEn ? 'DE' : 'EN'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowSubmitModal(true)}
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-slate-950 px-3.5 text-xs font-semibold text-white transition hover:bg-indigo-600"
            >
              <Send className="h-3 w-3" aria-hidden="true" />
              <span>{isEn ? 'Submit' : 'Abgeben'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Question Card */}
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-8 sm:px-6">
        <div className="studio-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-slate-950 px-2.5 py-1 font-mono text-xs font-bold text-white tabular-nums">
                {String(q.itemNumber).padStart(2, '0')} / {test.questions.length}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${categoryBadgeClass}`}
              >
                {VOCAB_CATEGORY_LABELS[q.category][isEn ? 'shortEn' : 'shortDe']}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                {isEn ? q.partOfSpeechEn : q.partOfSpeechDe}
              </span>
            </div>

            <button
              type="button"
              onClick={handleToggleFlag}
              aria-pressed={isFlagged}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                isFlagged
                  ? 'border-amber-400 bg-amber-50 text-amber-900'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {isFlagged
                  ? isEn
                    ? 'Marked'
                    : 'Markiert'
                  : isEn
                    ? 'Mark'
                    : 'Merken'}
              </span>
            </button>
          </div>

          <h1 className="mt-5 text-base font-semibold text-slate-950 sm:text-lg">
            {isEn ? q.promptEn : q.promptDe}
          </h1>

          <div className="mt-4 rounded-2xl border border-slate-200/90 bg-white/95 p-4 sm:p-5">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold tracking-wide text-slate-400 uppercase">
                {isEn ? 'German Context Sentence' : 'Deutscher Kontextsatz'}
              </span>
              <span className="rounded-md bg-amber-50 px-2 py-0.5 font-mono text-xs font-bold text-amber-900">
                {q.targetTerm}
              </span>
            </div>
            <p className="text-base leading-relaxed font-medium text-slate-900">
              {formattedContext}
            </p>
          </div>

          <div
            role="radiogroup"
            aria-label={isEn ? q.promptEn : q.promptDe}
            className="mt-5 space-y-2.5"
          >
            {q.options.map((opt, idx) => {
              const isSelected = selectedAns === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectOption(opt.id)}
                  className={`flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition ${
                    isSelected
                      ? 'border-slate-950 bg-white shadow-xs ring-2 ring-slate-950/15'
                      : 'border-slate-200 bg-white/80 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold uppercase transition ${
                      isSelected
                        ? 'bg-slate-950 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {opt.id}
                  </span>
                  <span className="flex-1 text-sm font-medium text-slate-900">
                    {opt.text}
                  </span>
                  <span className="hidden font-mono text-[10px] text-slate-400 sm:inline">
                    [{idx + 1}]
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-200/80 pt-5">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEn ? 'Previous' : 'Zurück'}</span>
            </button>

            {currentIndex < test.questions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((i) =>
                    Math.min(test.questions.length - 1, i + 1)
                  )
                }
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-slate-950 px-5 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-600"
              >
                <span>{isEn ? 'Next' : 'Weiter'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowSubmitModal(true)}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-indigo-600 px-5 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-950"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isEn ? 'Finish & Submit' : 'Test abschließen'}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Question Navigator Grid */}
        <nav
          aria-label={isEn ? 'Question navigator' : 'Aufgaben-Navigation'}
          className="studio-card mt-5 rounded-2xl p-4"
        >
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
            <span>
              {isEn
                ? 'Jump to item (1–8 Meaning · 9–14 Verb+Prep · 15–20 Multi-Meaning)'
                : 'Aufgaben-Übersicht (1–8 Bedeutung · 9–14 Verb+Präp. · 15–20 Mehrdeutig)'}
            </span>
            <span className="hidden sm:inline">
              {isEn ? 'Keys 1–4 select · ←/→ navigate' : 'Tasten 1–4 · ←/→'}
            </span>
          </div>
          <div className="grid grid-cols-10 gap-1.5">
            {test.questions.map((item, idx) => {
              const isCurr = idx === currentIndex;
              const isAns = Boolean((answers[item.id] ?? '').trim());
              const isMark = flaggedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-current={isCurr ? 'step' : undefined}
                  className={`relative flex h-8 items-center justify-center rounded-lg font-mono text-xs font-bold tabular-nums transition ${
                    isCurr
                      ? 'bg-slate-950 text-white ring-2 ring-slate-950/20'
                      : isAns
                        ? 'border border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                        : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {idx + 1}
                  {isMark && (
                    <span
                      className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-amber-500"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </main>

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="vocab-submit-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 px-4 backdrop-blur-xs"
        >
          <div className="studio-card w-full max-w-md rounded-3xl p-6 shadow-xl">
            <h2
              id="vocab-submit-title"
              className="text-base font-bold text-slate-950"
            >
              {isEn ? 'Submit vocabulary test?' : 'Wortschatz-Test abgeben?'}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {blankCount === 0
                ? isEn
                  ? 'All 20 questions are answered. Submit now to see your score, mistakes, and detailed explanations.'
                  : 'Alle 20 Aufgaben sind beantwortet. Geben Sie jetzt ab, um Ihre Auswertung und alle Erklärungen zu sehen.'
                : isEn
                  ? `You answered ${answeredCount} of ${test.questions.length} questions (${blankCount} left blank). Unanswered questions score 0 points.`
                  : `Sie haben ${answeredCount} von ${test.questions.length} Aufgaben beantwortet (${blankCount} offen). Offene Fragen zählen 0 Punkte.`}
            </p>
            <div className="mt-5 flex flex-wrap justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="inline-flex min-h-9 items-center rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                {isEn ? 'Continue test' : 'Zurück zum Test'}
              </button>
              <button
                type="button"
                onClick={finalizeAndSubmit}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-slate-950 px-5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-600"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isEn
                    ? 'Submit & See Solutions'
                    : 'Abgeben & Lösungen ansehen'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
