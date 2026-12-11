'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  MinusCircle,
  XCircle,
} from 'lucide-react';
import type { StructuredQuestionExplanation } from '@/lib/answer-explanation';

export function isReviewAnswerCorrect(
  userAnswer: string | undefined,
  correctAnswer: string
): boolean {
  return (
    (userAnswer ?? '').trim().toLowerCase() ===
    correctAnswer.trim().toLowerCase()
  );
}

export function AnswerStatusBadge({
  userAnswer,
  correctAnswer,
  hideUserMistake,
  isEn,
}: {
  userAnswer: string | undefined;
  correctAnswer: string;
  hideUserMistake?: boolean;
  isEn: boolean;
}) {
  if (hideUserMistake) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
        <BookOpen className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
        <span>{isEn ? 'Solution' : 'Lösung'}</span>
      </span>
    );
  }
  const trimmed = (userAnswer ?? '').trim();
  const correct = isReviewAnswerCorrect(userAnswer, correctAnswer);

  if (correct) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{isEn ? 'Correct' : 'Richtig'}</span>
      </span>
    );
  }

  if (!trimmed) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">
        <MinusCircle className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{isEn ? 'Not answered' : 'Nicht beantwortet'}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-800">
      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{isEn ? 'Incorrect' : 'Falsch'}</span>
    </span>
  );
}

export function AnswerComparisonBoxes({
  userLabel,
  correctLabel,
  isCorrect,
  hasUserAnswer,
  hideUserMistake,
  isEn,
}: {
  userLabel: string;
  correctLabel: string;
  isCorrect: boolean;
  hasUserAnswer: boolean;
  hideUserMistake?: boolean;
  isEn: boolean;
}) {
  const resolvedUserLabel = hideUserMistake
    ? isEn
      ? 'Synced score (saved on original device)'
      : 'Synchronisiert (auf Prüfungsgerät gespeichert)'
    : userLabel;

  return (
    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
      <div
        className={`rounded-lg border px-3 py-2 text-xs ${
          hideUserMistake
            ? 'border-slate-200 bg-slate-50/70 text-slate-600'
            : isCorrect
              ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
              : hasUserAnswer
                ? 'border-red-200 bg-red-50/70 text-red-950'
                : 'border-amber-200 bg-amber-50/70 text-amber-950'
        }`}
      >
        <div className="text-[10px] font-bold tracking-wide uppercase opacity-75">
          {isEn ? 'Your answer' : 'Ihre Antwort'}
        </div>
        <div className="mt-0.5 font-semibold">{resolvedUserLabel}</div>
      </div>

      <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs text-emerald-950">
        <div className="text-[10px] font-bold tracking-wide uppercase opacity-75">
          {isEn ? 'Correct answer' : 'Richtige Antwort'}
        </div>
        <div className="mt-0.5 font-semibold">{correctLabel}</div>
      </div>
    </div>
  );
}

export function QuestionExplanationPanel({
  data,
  hideUserMistake,
  isEn,
  grammarHeadingOverride,
}: {
  data: StructuredQuestionExplanation;
  hideUserMistake?: boolean;
  isEn: boolean;
  grammarHeadingOverride?: string;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mt-3 rounded-xl border border-slate-200/90 bg-slate-50/90 p-3 text-xs leading-relaxed text-slate-700">
      <div className="space-y-1.5">
        {!hideUserMistake && !data.isCorrect && data.shortMistake && (
          <p className="rounded-lg border border-red-200/80 bg-red-50/80 px-2.5 py-1.5 text-red-950">
            <strong className="font-bold">
              {isEn
                ? data.isUnanswered
                  ? 'Mistake (Blank): '
                  : 'Why your answer is wrong: '
                : data.isUnanswered
                  ? 'Fehler (Offen): '
                  : 'Warum Ihre Antwort nicht passt: '}
            </strong>
            <span>{data.shortMistake}</span>
          </p>
        )}

        <p className="rounded-lg border border-emerald-200/70 bg-emerald-50/60 px-2.5 py-1.5 text-slate-800">
          <strong className="font-bold text-emerald-950">
            {isEn ? 'Correct solution: ' : 'Richtige Lösung: '}
          </strong>
          <span>{data.shortSolution}</span>
        </p>
      </div>

      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
        className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-slate-300/90 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-800 transition hover:border-slate-400 hover:bg-slate-100"
      >
        <BookOpen className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
        <span>
          {isEn ? 'Detailed explanation' : 'Detaillierte Erklärung'}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-slate-500 transition-transform ${
            expanded ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {expanded && (
        <div className="mt-2.5 space-y-2.5 rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-700">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-800">
              {data.topicBadge}
            </span>
          </div>

          {(data.sentenceWithUser || data.sentenceWithCorrect) && (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {!hideUserMistake && !data.isCorrect && data.sentenceWithUser && (
                <div className="rounded-lg border border-red-200 bg-red-50/60 p-2.5">
                  <div className="text-[10px] font-bold tracking-wide text-red-800 uppercase">
                    {isEn ? 'Sentence with your answer' : 'Satz mit Ihrer Antwort'}
                  </div>
                  <p className="mt-1 text-slate-900">{data.sentenceWithUser}</p>
                </div>
              )}
              {data.sentenceWithCorrect && (
                <div
                  className={`rounded-lg border border-emerald-200 bg-emerald-50/60 p-2.5 ${
                    !hideUserMistake && !data.isCorrect && data.sentenceWithUser
                      ? ''
                      : 'sm:col-span-2'
                  }`}
                >
                  <div className="text-[10px] font-bold tracking-wide text-emerald-800 uppercase">
                    {isEn ? 'Complete correct sentence' : 'Korrekter Satz im Kontext'}
                  </div>
                  <p className="mt-1 font-medium text-slate-950">
                    {data.sentenceWithCorrect}
                  </p>
                  {data.contextTranslationEn && (
                    <p className="mt-1 text-[11px] text-slate-600 italic">
                      {data.contextTranslationEn}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {!hideUserMistake && !data.isCorrect && data.mistakeDetail && (
            <div className="rounded-lg bg-red-50/50 p-2.5 text-red-950">
              <div className="text-[10px] font-bold tracking-wide text-red-800 uppercase">
                {isEn ? 'Mistake analysis' : 'Fehleranalyse'}
              </div>
              <p className="mt-1 leading-relaxed">{data.mistakeDetail}</p>
            </div>
          )}

          <div className="rounded-lg bg-slate-50 p-2.5 text-slate-800">
            <div className="text-[10px] font-bold tracking-wide text-slate-600 uppercase">
              {isEn ? 'Detailed solution reasoning' : 'Ausführliche Begründung'}
            </div>
            <p className="mt-1 leading-relaxed">{data.solutionDetail}</p>
          </div>

          {data.grammarHint && (
            <div className="rounded-lg border border-indigo-200/80 bg-indigo-50/60 p-2.5 text-indigo-950">
              <div className="text-[10px] font-bold tracking-wide text-indigo-800 uppercase">
                {grammarHeadingOverride ??
                  (isEn
                    ? 'Grammar & Conjugation Rule'
                    : 'Grammatik- & Konjugationsregel')}
              </div>
              <p className="mt-1 leading-relaxed">{data.grammarHint}</p>
            </div>
          )}

          {data.meaningsBreakdown && data.meaningsBreakdown.length > 0 && (
            <div className="rounded-lg border border-amber-200/80 bg-amber-50/50 p-2.5 text-amber-950">
              <div className="mb-1.5 text-[10px] font-bold tracking-wide text-amber-900 uppercase">
                {isEn
                  ? 'All key meanings & B1 examples'
                  : 'Wichtige Bedeutungen & B1-Beispiele'}
              </div>
              <div className="space-y-1.5">
                {data.meaningsBreakdown.map((entry, idx) => (
                  <div
                    key={idx}
                    className="rounded-md border border-amber-200/70 bg-white/80 px-2.5 py-1.5"
                  >
                    <div className="font-semibold text-slate-900">
                      {entry.meaningEn}{' '}
                      <span className="font-normal text-slate-500">
                        ({entry.meaningDe})
                      </span>
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-700">
                      „{entry.exampleDe}“
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.optionBreakdown && data.optionBreakdown.length > 0 && (
            <div>
              <div className="mb-1.5 text-[10px] font-bold tracking-wide text-slate-500 uppercase">
                {isEn
                  ? 'Option-by-option breakdown'
                  : 'Alle Antwortoptionen erklärt'}
              </div>
              <div className="space-y-1.5">
                {data.optionBreakdown.map((opt) => (
                  <div
                    key={opt.id}
                    className={`rounded-lg border px-2.5 py-1.5 ${
                      opt.role === 'correct'
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                        : opt.role === 'user_wrong'
                          ? 'border-red-200 bg-red-50/70 text-red-950'
                          : 'border-slate-200 bg-slate-50/60 text-slate-700'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-1.5 font-semibold">
                      <span className="font-mono uppercase">{opt.id})</span>
                      <span>{opt.text}</span>
                      {opt.role === 'correct' && (
                        <span className="rounded-full bg-emerald-200/80 px-1.5 py-0.5 text-[10px] font-bold text-emerald-900">
                          {isEn ? 'Correct' : 'Richtig'}
                        </span>
                      )}
                      {opt.role === 'user_wrong' && (
                        <span className="rounded-full bg-red-200/80 px-1.5 py-0.5 text-[10px] font-bold text-red-900">
                          {isEn ? 'Your choice' : 'Ihre Wahl'}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] opacity-90">{opt.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.checklistBreakdown && data.checklistBreakdown.length > 0 && (
            <div>
              <div className="mb-1.5 text-[10px] font-bold tracking-wide text-slate-500 uppercase">
                {isEn
                  ? 'Criteria & Leitpunkte check'
                  : 'Kriterien- & Leitpunkte-Check'}
              </div>
              <div className="space-y-1.5">
                {data.checklistBreakdown.map((item, idx) => (
                  <div
                    key={idx}
                    className={`rounded-lg border px-2.5 py-1.5 ${
                      item.status === 'good'
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                        : item.status === 'warn'
                          ? 'border-amber-200 bg-amber-50/70 text-amber-950'
                          : 'border-red-200 bg-red-50/70 text-red-950'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5 font-semibold">
                      <span>{item.label}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          item.status === 'good'
                            ? 'bg-emerald-200/80 text-emerald-900'
                            : item.status === 'warn'
                              ? 'bg-amber-200/80 text-amber-900'
                              : 'bg-red-200/80 text-red-900'
                        }`}
                      >
                        {item.status === 'good'
                          ? isEn
                            ? 'Covered'
                            : 'Erfüllt'
                          : item.status === 'warn'
                            ? isEn
                              ? 'Needs work'
                              : 'Ausbauen'
                            : isEn
                              ? 'Missing'
                              : 'Fehlt'}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] opacity-90">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.adComparison &&
            (data.adComparison.userAd || data.adComparison.correctAd) && (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {data.adComparison.userAd && (
                  <div className="rounded-lg border border-red-200 bg-red-50/60 p-2.5">
                    <div className="text-[10px] font-bold tracking-wide text-red-800 uppercase">
                      {isEn ? 'Ad you selected' : 'Ihre gewählte Anzeige'} (
                      {data.adComparison.userAd.id.toUpperCase()})
                    </div>
                    <div className="mt-1 font-bold text-slate-900">
                      {data.adComparison.userAd.title}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-700">
                      {data.adComparison.userAd.body}
                    </p>
                  </div>
                )}
                {data.adComparison.correctAd && (
                  <div
                    className={`rounded-lg border border-emerald-200 bg-emerald-50/60 p-2.5 ${
                      data.adComparison.userAd ? '' : 'sm:col-span-2'
                    }`}
                  >
                    <div className="text-[10px] font-bold tracking-wide text-emerald-800 uppercase">
                      {isEn ? 'Matching ad' : 'Passende Anzeige'} (
                      {data.adComparison.correctAd.id.toUpperCase()})
                    </div>
                    <div className="mt-1 font-bold text-slate-900">
                      {data.adComparison.correctAd.title}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-700">
                      {data.adComparison.correctAd.body}
                    </p>
                  </div>
                )}
              </div>
            )}

          {data.transcriptExcerpt && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
              <div className="text-[10px] font-bold tracking-wide text-slate-600 uppercase">
                {isEn
                  ? 'Relevant audio transcript excerpt'
                  : 'Relevante Stelle im Hörtext'}
              </div>
              <p className="mt-1 whitespace-pre-line text-[11px] leading-relaxed text-slate-800">
                {data.transcriptExcerpt}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
