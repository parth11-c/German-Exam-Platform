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
  Infinity as InfinityIcon,
  Lightbulb,
  Lock,
  Play,
  Send,
  Timer,
  XCircle,
} from 'lucide-react';
import type { ExamMode } from '@/types/exam';
import type { VocabAttemptRecord } from '@/types/vocab';
import { useClerkAppUser } from '@/lib/clerk-user';
import { syncVocabMarkToClerk } from '@/lib/clerk-marks-sync';
import { useIsHydrated } from '@/lib/local-store-utils';
import {
  createLocalVocabAttempt,
  getLocalVocabAttemptById,
  saveLocalVocabAttemptProgress,
  submitLocalVocabAttempt,
  VOCAB_RETAKE_EVENT,
  VOCAB_RETAKE_STORAGE_KEY,
} from '@/lib/vocab-attempts';
import {
  formatVocabQuestionSentence,
  getVocabTestById,
  VOCAB_CATEGORY_LABELS,
} from '@/lib/vocab-bank';
import { buildVocabQuestionExplanation } from '@/lib/vocab-explanation';
import { LanguageSelect } from '@/components/LanguageSelect';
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
  const { locale } = useSiteLocale();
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

  const resetExamSession = useCallback(() => {
    submittedOnceRef.current = false;
    setAttempt(null);
    setAnswers({});
    setFlaggedIds([]);
    setCurrentIndex(0);
    setSecondsLeft(0);
    setShowSubmitModal(false);
    setErrorMsg(null);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const retakeFlag = window.sessionStorage.getItem(VOCAB_RETAKE_STORAGE_KEY);
        if (retakeFlag === testId) {
          window.sessionStorage.removeItem(VOCAB_RETAKE_STORAGE_KEY);
          resetExamSession();
          return;
        }
      } catch {
        // Ignore storage restrictions
      }
      if (attempt && getLocalVocabAttemptById(attempt.id)?.status === 'submitted') {
        resetExamSession();
      }
    }, 0);

    const handleResetEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ testId?: string }>).detail;
      if (!detail?.testId || detail.testId === testId) {
        try {
          window.sessionStorage.removeItem(VOCAB_RETAKE_STORAGE_KEY);
        } catch {
          // Ignore
        }
        resetExamSession();
      }
    };

    const handlePageRestore = (e: PageTransitionEvent) => {
      if (e.persisted) {
        resetExamSession();
      } else if (
        attempt &&
        getLocalVocabAttemptById(attempt.id)?.status === 'submitted'
      ) {
        resetExamSession();
      }
    };

    window.addEventListener(VOCAB_RETAKE_EVENT, handleResetEvent);
    window.addEventListener('pageshow', handlePageRestore);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(VOCAB_RETAKE_EVENT, handleResetEvent);
      window.removeEventListener('pageshow', handlePageRestore);
    };
  }, [attempt, resetExamSession, testId]);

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
          if ((prev[activeQuestion.id] ?? '').trim().length > 0) {
            return prev;
          }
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
    setShowSubmitModal(false);
    setSecondsLeft(test.recommendedMinutes * 60);
    setAttempt(created);
  };

  const activeAttemptRecord =
    attempt && getLocalVocabAttemptById(attempt.id)?.status !== 'submitted'
      ? attempt
      : null;

  // Phase 1: Preflight start screen (clean restart, zero Resume buttons)
  if (!activeAttemptRecord) {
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
            <LanguageSelect id="vocab-intro-language-select" />
          </div>

          <div className="mt-5">
            <span className="text-[11px] font-semibold tracking-wide text-indigo-700 uppercase">
              {test.cefrLevel} · {VOCAB_CATEGORY_LABELS[test.testType][isEn ? 'en' : 'de']}
            </span>
            <h1 className="studio-heading mt-1.5 text-2xl font-semibold tracking-tight text-slate-950">
              {isEn ? test.titleEn : test.titleDe}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              {isEn ? test.descriptionEn : test.descriptionDe}
            </p>
            <p className="mt-3 text-xs text-slate-500">
              {isEn
                ? `${test.questions.length} questions · ${test.recommendedMinutes} min · Answer revealed after each question (locked once chosen)`
                : `${test.questions.length} Aufgaben · ${test.recommendedMinutes} Min. · Lösung direkt nach jeder Frage (danach gesperrt)`}
            </p>
          </div>

          <div className="mt-6">
            <div className="mb-2 text-xs font-semibold text-slate-700">
              {isEn ? 'Mode' : 'Modus'}
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setMode('strict')}
                className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
                  mode === 'strict'
                    ? 'border-slate-950 bg-white ring-2 ring-slate-950/12'
                    : 'border-slate-200 bg-white/70 hover:bg-white'
                }`}
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white">
                  <Timer className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-slate-950">
                    {isEn
                      ? `Timed (${test.recommendedMinutes} min)`
                      : `Mit Zeitlimit (${test.recommendedMinutes} Min.)`}
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {isEn ? 'Auto-submits when time ends' : 'Automatische Abgabe am Ende'}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setMode('practice')}
                className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
                  mode === 'practice'
                    ? 'border-slate-950 bg-white ring-2 ring-slate-950/12'
                    : 'border-slate-200 bg-white/70 hover:bg-white'
                }`}
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                  <InfinityIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-slate-950">
                    {isEn ? 'Untimed Practice' : 'Ohne Zeitdruck'}
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {isEn ? 'Learn at your own pace' : 'In Ruhe üben'}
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

          <div className="mt-6 flex items-center justify-end border-t border-slate-200/80 pt-5">
            <button
              type="button"
              onClick={handleStartTest}
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-slate-950 px-6 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-indigo-600"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEn ? 'Start Test' : 'Test starten'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const activeAttempt = activeAttemptRecord!;
  // Phase 2: Active Question Workspace
  const q = activeQuestion!;
  const selectedAns = answers[q.id];
  const isAnswered = Boolean((selectedAns ?? '').trim());
  const isUserCorrect = isAnswered && selectedAns === q.correctOption;
  const correctOpt = q.options.find((o) => o.id === q.correctOption)!;
  const liveExplanation = isAnswered
    ? buildVocabQuestionExplanation(q, selectedAns, isEn)
    : null;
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
    if (isAnswered) return;
    const nextAnswers = { ...answers, [q.id]: optionId };
    setAnswers(nextAnswers);
    saveLocalVocabAttemptProgress(activeAttempt.id, { answers: nextAnswers });
  };

  const handleToggleFlag = () => {
    const nextFlagged = isFlagged
      ? flaggedIds.filter((id) => id !== q.id)
      : [...flaggedIds, q.id];
    setFlaggedIds(nextFlagged);
    saveLocalVocabAttemptProgress(activeAttempt.id, {
      flaggedQuestionIds: nextFlagged,
    });
  };

  const categoryBadgeClass =
    q.category === 'meaning_match'
      ? 'bg-amber-100/90 text-amber-900'
      : q.category === 'verb_preposition'
        ? 'bg-indigo-100/90 text-indigo-900'
        : q.category === 'petra_book'
          ? 'bg-teal-100/90 text-teal-900'
          : q.category === 'extreme_important'
            ? 'bg-rose-100/90 text-rose-900'
            : 'bg-sky-100/90 text-sky-900';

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
            {activeAttempt.mode === 'strict' && (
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

            <LanguageSelect id="vocab-exam-language-select" />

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
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-6 sm:px-6 sm:py-8">
        <div className="studio-card rounded-3xl p-6 sm:p-8">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-mono font-bold text-slate-950 tabular-nums">
                {String(q.itemNumber).padStart(2, '0')} / {test.questions.length}
              </span>
              <span className="text-slate-300">·</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${categoryBadgeClass}`}
              >
                {VOCAB_CATEGORY_LABELS[q.category][isEn ? 'shortEn' : 'shortDe']}
              </span>
            </div>

            <button
              type="button"
              onClick={handleToggleFlag}
              aria-pressed={isFlagged}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                isFlagged
                  ? 'border-amber-400 bg-amber-50 text-amber-900'
                  : 'border-slate-200 bg-white text-slate-500 hover:text-slate-900'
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

          <h1 className="mt-4 text-base font-semibold text-slate-950 sm:text-lg">
            {isEn ? q.promptEn : q.promptDe}
          </h1>

          <div className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-50/75 px-4 py-3.5 sm:px-5 sm:py-4">
            <p className="text-base leading-relaxed font-medium text-slate-900">
              {formattedContext}
            </p>
            <div className="mt-1.5 flex items-center gap-2 text-[11px] font-medium text-slate-500">
              <span className="font-mono font-semibold text-slate-700">
                {q.targetTerm}
              </span>
              <span>·</span>
              <span>{isEn ? q.partOfSpeechEn : q.partOfSpeechDe}</span>
            </div>
          </div>

          <div
            role="radiogroup"
            aria-label={isEn ? q.promptEn : q.promptDe}
            className="mt-5 space-y-2.5"
          >
            {q.options.map((opt) => {
              const isSelected = selectedAns === opt.id;
              const isCorrectOption = opt.id === q.correctOption;
              const isWrongSelected = isAnswered && isSelected && !isCorrectOption;

              const optionCardClass = isAnswered
                ? isCorrectOption
                  ? 'border-emerald-500 bg-emerald-50/90 text-emerald-950 ring-1 ring-emerald-500/30 cursor-default'
                  : isWrongSelected
                    ? 'border-red-400 bg-red-50/90 text-red-950 ring-1 ring-red-400/30 cursor-default'
                    : 'border-slate-200/70 bg-slate-50/40 text-slate-400 cursor-default'
                : isSelected
                  ? 'border-slate-950 bg-white shadow-xs ring-2 ring-slate-950/15'
                  : 'border-slate-200 bg-white/80 hover:border-slate-300 hover:bg-white';

              const letterBadgeClass = isAnswered
                ? isCorrectOption
                  ? 'bg-emerald-600 text-white'
                  : isWrongSelected
                    ? 'bg-red-600 text-white'
                    : 'bg-slate-100 text-slate-400'
                : isSelected
                  ? 'bg-slate-950 text-white'
                  : 'bg-slate-100 text-slate-600';

              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(opt.id)}
                  className={`flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition ${optionCardClass}`}
                >
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold uppercase transition ${letterBadgeClass}`}
                  >
                    {opt.id}
                  </span>
                  <span className="flex-1 text-sm font-medium">
                    {opt.text}
                  </span>
                  {isAnswered && isCorrectOption && (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                  )}
                  {isWrongSelected && (
                    <XCircle
                      className="h-4 w-4 shrink-0 text-red-600"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && liveExplanation && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-5 rounded-2xl border p-4 text-xs ${
                isUserCorrect
                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                  : 'border-red-200 bg-red-50/65 text-red-950'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 font-semibold">
                  {isUserCorrect ? (
                    <>
                      <CheckCircle2
                        className="h-4 w-4 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span className="text-emerald-900">
                        {isEn ? 'Correct!' : 'Richtig!'}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle
                        className="h-4 w-4 text-red-600"
                        aria-hidden="true"
                      />
                      <span className="text-red-900">
                        {isEn
                          ? `Correct answer: (${q.correctOption.toUpperCase()}) ${correctOpt.text}`
                          : `Richtige Antwort: (${q.correctOption.toUpperCase()}) ${correctOpt.text}`}
                      </span>
                    </>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-medium text-slate-500">
                  <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                  {isEn ? 'Locked' : 'Gespeichert'}
                </span>
              </div>

              {!isUserCorrect && liveExplanation.shortMistake && (
                <p className="mt-2 leading-relaxed text-red-900/90">
                  {liveExplanation.shortMistake}
                </p>
              )}

              <p className="mt-1.5 font-medium leading-relaxed text-slate-800">
                {liveExplanation.shortSolution}
              </p>

              {liveExplanation.contextTranslationEn && (
                <p className="mt-1 text-[11px] text-slate-600 italic">
                  “{liveExplanation.contextTranslationEn}”
                </p>
              )}

              {liveExplanation.grammarHint && (
                <div className="mt-2.5 flex items-start gap-1.5 rounded-xl bg-white/80 px-3 py-2 text-[11px] leading-relaxed text-slate-700">
                  <Lightbulb
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600"
                    aria-hidden="true"
                  />
                  <span>{liveExplanation.grammarHint}</span>
                </div>
              )}
            </div>
          )}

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

        {/* Minimal Question Navigator */}
        <nav
          aria-label={isEn ? 'Question navigator' : 'Aufgaben-Navigation'}
          className="mt-4 grid grid-cols-10 gap-1.5 px-1"
        >
          {test.questions.map((item, idx) => {
            const isCurr = idx === currentIndex;
            const itemAns = (answers[item.id] ?? '').trim();
            const isAns = Boolean(itemAns);
            const isItemCorrect = isAns && itemAns === item.correctOption;
            const isMark = flaggedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-current={isCurr ? 'step' : undefined}
                aria-label={`${isEn ? 'Question' : 'Frage'} ${idx + 1}`}
                className={`relative flex h-8 items-center justify-center rounded-xl font-mono text-xs font-semibold tabular-nums transition ${
                  isCurr
                    ? 'bg-slate-950 text-white shadow-xs'
                    : isItemCorrect
                      ? 'border border-emerald-200 bg-emerald-50/90 text-emerald-800 hover:bg-emerald-100'
                      : isAns
                        ? 'border border-red-200 bg-red-50/90 text-red-700 hover:bg-red-100'
                        : 'border border-slate-200/90 bg-white text-slate-600 hover:bg-slate-50'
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
