'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  FileText,
  Headphones,
  MinusCircle,
  XCircle,
} from 'lucide-react';
import {
  buildHvExplanation,
  buildLv1Explanation,
  buildLv2Explanation,
  buildLv3Explanation,
  buildSaExplanation,
  buildSb1Explanation,
  buildSb2Explanation,
  type StructuredQuestionExplanation,
} from '@/lib/answer-explanation';
import type {
  AttemptRecord,
  ExamPartId,
  TelcB1ExamContent,
} from '@/types/exam';

interface ReviewSectionProps {
  content: TelcB1ExamContent;
  answers: Record<string, string>;
  mistakesOnly: boolean;
  missingUserAnswers?: boolean;
  isEn: boolean;
}

function isAnswerCorrect(
  userAnswer: string | undefined,
  correctAnswer: string
): boolean {
  return (
    (userAnswer ?? '').trim().toLowerCase() ===
    correctAnswer.trim().toLowerCase()
  );
}

function shouldShowItem(
  userAnswer: string | undefined,
  correctAnswer: string,
  mistakesOnly: boolean
): boolean {
  if (!mistakesOnly) return true;
  return !isAnswerCorrect(userAnswer, correctAnswer);
}

function AnswerStatusBadge({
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
  const correct = isAnswerCorrect(userAnswer, correctAnswer);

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

function AnswerComparisonBoxes({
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

function QuestionExplanationPanel({
  data,
  hideUserMistake,
  isEn,
}: {
  data: StructuredQuestionExplanation;
  hideUserMistake?: boolean;
  isEn: boolean;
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
                {isEn
                  ? 'Grammar & Conjugation Rule'
                  : 'Grammatik- & Konjugationsregel'}
              </div>
              <p className="mt-1 leading-relaxed">{data.grammarHint}</p>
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

/**
 * Renders cloze paragraphs (`[[21]]`..`[[40]]`) with inline visual markers showing
 * the user's chosen word alongside the correct word in context.
 */
function ClozeReviewParagraphs({
  paragraphs,
  answers,
  correctByItem,
  wordLookup,
  displayOffset,
  hideUserMistake,
}: {
  paragraphs: string[];
  answers: Record<string, string>;
  correctByItem: Map<number, string>;
  wordLookup: Record<string, string>;
  displayOffset: number;
  hideUserMistake?: boolean;
}) {
  const renderParagraph = (para: string, pIdx: number) => {
    const regex = /\[\[(\d+)\]\]/g;
    const nodes: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(para)) !== null) {
      if (match.index > lastIndex) {
        nodes.push(para.slice(lastIndex, match.index));
      }
      const itemNum = Number(match[1]);
      const displayNum = itemNum - displayOffset;
      const userAns = answers[String(itemNum)];
      const correctAns = correctByItem.get(itemNum) ?? '';
      const userWord = userAns
        ? wordLookup[`${itemNum}:${userAns}`] ?? wordLookup[userAns] ?? userAns
        : '';
      const correctWord =
        wordLookup[`${itemNum}:${correctAns}`] ??
        wordLookup[correctAns] ??
        correctAns;
      const correct = isAnswerCorrect(userAns, correctAns);

      nodes.push(
        <span
          key={`gap-${itemNum}-${match.index}`}
          className={`mx-1 inline-flex flex-wrap items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-semibold align-baseline ${
            correct || hideUserMistake
              ? 'border-emerald-300 bg-emerald-100/80 text-emerald-950'
              : 'border-red-300 bg-red-50 text-slate-900'
          }`}
        >
          <span className="font-mono text-[11px] font-bold text-slate-600">
            {displayNum}.
          </span>
          {correct || hideUserMistake ? (
            <span className="text-emerald-800">✓ {correctWord}</span>
          ) : (
            <>
              <span className="text-red-700 line-through">
                {userWord || '—'}
              </span>
              <span aria-hidden="true" className="text-slate-400">
                →
              </span>
              <span className="font-bold text-emerald-800">
                ✓ {correctWord}
              </span>
            </>
          )}
        </span>
      );
      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < para.length) {
      nodes.push(para.slice(lastIndex));
    }

    return (
      <p key={pIdx} className="whitespace-pre-line">
        {nodes}
      </p>
    );
  };

  return (
    <div className="space-y-3 text-sm leading-relaxed text-slate-800">
      {paragraphs.map(renderParagraph)}
    </div>
  );
}

export function LvReviewSection({
  content,
  answers,
  mistakesOnly,
  missingUserAnswers,
  isEn,
}: ReviewSectionProps) {
  const headlineById = new Map(
    content.lv1.headlines.map((h) => [h.id.toLowerCase(), h.text])
  );
  const adById = new Map(
    content.lv3.ads.map((ad) => [ad.id.toLowerCase(), ad])
  );

  const lv1Visible = content.lv1.items.filter((item) =>
    shouldShowItem(answers[String(item.itemNumber)], item.correctOption, mistakesOnly)
  );
  const lv2Visible = content.lv2.items.filter((q) =>
    shouldShowItem(answers[String(q.itemNumber)], q.correctOption, mistakesOnly)
  );
  const lv3Visible = content.lv3.items.filter((sit) =>
    shouldShowItem(answers[String(sit.itemNumber)], sit.correctOption, mistakesOnly)
  );

  return (
    <div className="space-y-6">
      {/* LV Teil 1 */}
      <section className="studio-card rounded-3xl p-5 sm:p-6">
        <h3 className="text-base font-bold text-slate-950">
          Leseverstehen Teil 1 (Aufgaben 1–5)
        </h3>
        <p className="mt-1 text-xs text-slate-600">{content.lv1.instruction}</p>

        {/* Full Headlines A-J */}
        <details
          open
          className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-4"
        >
          <summary className="cursor-pointer text-xs font-bold text-slate-900">
            {isEn
              ? 'All Headlines (A–J)'
              : 'Alle Überschriften (A–J)'}
          </summary>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {content.lv1.headlines.map((hl) => (
              <div
                key={hl.id}
                className="flex items-start gap-2 rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-xs text-slate-800"
              >
                <span className="font-mono font-bold uppercase text-slate-950">
                  {hl.id.toUpperCase()}.
                </span>
                <span>{hl.text}</span>
              </div>
            ))}
          </div>
        </details>

        <div className="mt-4 space-y-4">
          {lv1Visible.length === 0 ? (
            <p className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-xs font-medium text-emerald-800">
              {isEn
                ? 'No mistakes in Leseverstehen Teil 1.'
                : 'Keine Fehler in Leseverstehen Teil 1.'}
            </p>
          ) : (
            lv1Visible.map((item) => {
              const userAns = answers[String(item.itemNumber)];
              const userNorm = (userAns ?? '').trim().toLowerCase();
              const corNorm = item.correctOption.trim().toLowerCase();
              const userText = userNorm ? headlineById.get(userNorm) : undefined;
              const corText = headlineById.get(corNorm);
              const correct = isAnswerCorrect(userAns, item.correctOption);

              return (
                <div
                  key={item.itemNumber}
                  className="rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-950">
                      Aufgabe {item.itemNumber} ({item.label})
                    </span>
                    <AnswerStatusBadge
                      userAnswer={userAns}
                      correctAnswer={item.correctOption}
                      hideUserMistake={missingUserAnswers}
                      isEn={isEn}
                    />
                  </div>
                  <p className="mt-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-sm leading-relaxed text-slate-800">
                    {item.body}
                  </p>
                  <AnswerComparisonBoxes
                    userLabel={
                      userNorm
                        ? `${userNorm.toUpperCase()}${userText ? ` · ${userText}` : ''}`
                        : isEn
                          ? '— Not answered'
                          : '— Nicht beantwortet'
                    }
                    correctLabel={`${corNorm.toUpperCase()}${corText ? ` · ${corText}` : ''}`}
                    isCorrect={correct}
                    hasUserAnswer={Boolean(userNorm)}
                    hideUserMistake={missingUserAnswers}
                    isEn={isEn}
                  />
                  <QuestionExplanationPanel
                    data={buildLv1Explanation(
                      item,
                      content.lv1.headlines,
                      content.lv1.items,
                      answers,
                      isEn
                    )}
                    hideUserMistake={missingUserAnswers}
                    isEn={isEn}
                  />
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* LV Teil 2 */}
      <section className="studio-card rounded-3xl p-5 sm:p-6">
        <h3 className="text-base font-bold text-slate-950">
          Leseverstehen Teil 2 (Aufgaben 6–10)
        </h3>
        <p className="mt-1 text-xs text-slate-600">{content.lv2.instruction}</p>

        {/* Full Reading Passage */}
        <details
          open
          className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
        >
          <summary className="cursor-pointer text-xs font-bold text-slate-900">
            {isEn ? 'Reading Article: ' : 'Lesetext: '}
            {content.lv2.articleTitle}
          </summary>
          <article className="mt-3 rounded-xl border border-slate-200/80 bg-white p-4">
            <h4 className="text-sm font-bold text-slate-950">
              {content.lv2.articleTitle}
            </h4>
            {content.lv2.articleSubtitle && (
              <p className="mt-0.5 text-xs text-slate-600">
                {content.lv2.articleSubtitle}
              </p>
            )}
            <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-800 md:columns-2 md:gap-6">
              {content.lv2.articleParagraphs.map((para, idx) => (
                <p key={idx} className="break-inside-avoid">
                  {para}
                </p>
              ))}
            </div>
          </article>
        </details>

        <div className="mt-4 space-y-4">
          {lv2Visible.length === 0 ? (
            <p className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-xs font-medium text-emerald-800">
              {isEn
                ? 'No mistakes in Leseverstehen Teil 2.'
                : 'Keine Fehler in Leseverstehen Teil 2.'}
            </p>
          ) : (
            lv2Visible.map((q) => {
              const userAns = answers[String(q.itemNumber)];
              const userNorm = (userAns ?? '').trim().toLowerCase();

              return (
                <div
                  key={q.itemNumber}
                  className="rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-950">
                      {q.itemNumber}. {q.prompt}
                    </span>
                    <AnswerStatusBadge
                      userAnswer={userAns}
                      correctAnswer={q.correctOption}
                      hideUserMistake={missingUserAnswers}
                      isEn={isEn}
                    />
                  </div>

                  <div className="mt-3 space-y-1.5">
                    {q.options.map((opt) => {
                      const isUserChoice = userNorm === opt.id;
                      const isRightOption = q.correctOption === opt.id;
                      return (
                        <div
                          key={opt.id}
                          className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${
                            isRightOption
                              ? 'border-emerald-300 bg-emerald-50/80 font-semibold text-emerald-950'
                              : isUserChoice
                                ? 'border-red-300 bg-red-50/80 font-semibold text-red-950'
                                : 'border-slate-200 bg-slate-50/40 text-slate-700'
                          }`}
                        >
                          <span>
                            <strong className="mr-1.5 uppercase">
                              {opt.id})
                            </strong>
                            {opt.text}
                          </span>
                          <span className="flex items-center gap-1.5 text-[11px] font-bold">
                            {isUserChoice && (
                              <span
                                className={`rounded-full px-2 py-0.5 ${
                                  isRightOption
                                    ? 'bg-emerald-200/80 text-emerald-900'
                                    : 'bg-red-200/80 text-red-900'
                                }`}
                              >
                                {isEn ? 'Your answer' : 'Ihre Antwort'}
                              </span>
                            )}
                            {isRightOption && (
                              <span className="rounded-full bg-emerald-200/80 px-2 py-0.5 text-emerald-900">
                                {isEn ? 'Correct' : 'Richtig'}
                              </span>
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <QuestionExplanationPanel
                    data={buildLv2Explanation(q, answers, isEn)}
                    hideUserMistake={missingUserAnswers}
                    isEn={isEn}
                  />
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* LV Teil 3 */}
      <section className="studio-card rounded-3xl p-5 sm:p-6">
        <h3 className="text-base font-bold text-slate-950">
          Leseverstehen Teil 3 (Aufgaben 11–20)
        </h3>
        <p className="mt-1 text-xs text-slate-600">{content.lv3.instruction}</p>

        {/* Full Classified Ads A-L */}
        <details
          open
          className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-4"
        >
          <summary className="cursor-pointer text-xs font-bold text-slate-900">
            {isEn
              ? 'All Classified Ads (A–L)'
              : 'Alle Anzeigen (A–L)'}
          </summary>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {content.lv3.ads.map((ad) => (
              <article
                key={ad.id}
                className="rounded-xl border border-slate-200/80 bg-white p-3 text-xs"
              >
                <div className="font-bold text-slate-950">
                  <span className="mr-1.5 inline-block rounded bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] uppercase text-white">
                    {ad.id.toUpperCase()}
                  </span>
                  {ad.title}
                </div>
                <p className="mt-1.5 leading-relaxed text-slate-700">
                  {ad.body}
                </p>
                {ad.contact && (
                  <p className="mt-1 text-[11px] font-medium text-slate-500">
                    {ad.contact}
                  </p>
                )}
              </article>
            ))}
          </div>
        </details>

        <div className="mt-4 space-y-4">
          {lv3Visible.length === 0 ? (
            <p className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-xs font-medium text-emerald-800">
              {isEn
                ? 'No mistakes in Leseverstehen Teil 3.'
                : 'Keine Fehler in Leseverstehen Teil 3.'}
            </p>
          ) : (
            lv3Visible.map((sit) => {
              const userAns = answers[String(sit.itemNumber)];
              const userNorm = (userAns ?? '').trim().toLowerCase();
              const corNorm = sit.correctOption.trim().toLowerCase();
              const userAd =
                userNorm && userNorm !== 'x' ? adById.get(userNorm) : undefined;
              const corAd =
                corNorm && corNorm !== 'x' ? adById.get(corNorm) : undefined;
              const correct = isAnswerCorrect(userAns, sit.correctOption);

              const formatAdChoice = (
                code: string,
                adObj: typeof corAd
              ): string => {
                if (!code) {
                  return isEn ? '— Not answered' : '— Nicht beantwortet';
                }
                if (code === 'x') {
                  return isEn
                    ? 'X · No ad fits'
                    : 'X · Keine Anzeige passt';
                }
                return `${code.toUpperCase()}${adObj ? ` · ${adObj.title}` : ''}`;
              };

              return (
                <div
                  key={sit.itemNumber}
                  className="rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-950">
                      {sit.itemNumber}. {sit.text}
                    </span>
                    <AnswerStatusBadge
                      userAnswer={userAns}
                      correctAnswer={sit.correctOption}
                      hideUserMistake={missingUserAnswers}
                      isEn={isEn}
                    />
                  </div>

                  <AnswerComparisonBoxes
                    userLabel={formatAdChoice(userNorm, userAd)}
                    correctLabel={formatAdChoice(corNorm, corAd)}
                    isCorrect={correct}
                    hasUserAnswer={Boolean(userNorm)}
                    hideUserMistake={missingUserAnswers}
                    isEn={isEn}
                  />

                  <QuestionExplanationPanel
                    data={buildLv3Explanation(
                      sit,
                      content.lv3.ads,
                      content.lv3.items,
                      answers,
                      isEn
                    )}
                    hideUserMistake={missingUserAnswers}
                    isEn={isEn}
                  />
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}

export function SbReviewSection({
  content,
  answers,
  mistakesOnly,
  missingUserAnswers,
  isEn,
}: ReviewSectionProps) {
  const sb1CorrectMap = new Map(
    content.sb1.items.map((g) => [g.itemNumber, g.correctOption])
  );
  const sb1Lookup: Record<string, string> = {};
  for (const gap of content.sb1.items) {
    for (const opt of gap.options) {
      sb1Lookup[`${gap.itemNumber}:${opt.id}`] = opt.text;
    }
  }

  const sb2CorrectMap = new Map(
    content.sb2.items.map((g) => [g.itemNumber, g.correctOption])
  );
  const sb2Lookup: Record<string, string> = {};
  for (const w of content.sb2.wordBank) {
    sb2Lookup[w.id] = w.word;
  }

  const sb1Visible = content.sb1.items.filter((g) =>
    shouldShowItem(answers[String(g.itemNumber)], g.correctOption, mistakesOnly)
  );
  const sb2Visible = content.sb2.items.filter((g) =>
    shouldShowItem(answers[String(g.itemNumber)], g.correctOption, mistakesOnly)
  );

  return (
    <div className="space-y-6">
      {/* SB Teil 1 */}
      <section className="studio-card rounded-3xl p-5 sm:p-6">
        <h3 className="text-base font-bold text-slate-950">
          Sprachbausteine Teil 1 (Aufgaben 21–30)
        </h3>
        <p className="mt-1 text-xs text-slate-600">{content.sb1.instruction}</p>

        {/* Full Cloze Letter with inline right/wrong gaps */}
        <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
          {content.sb1.textTitle && (
            <h4 className="mb-2.5 text-sm font-bold text-slate-950">
              {content.sb1.textTitle}
            </h4>
          )}
          <ClozeReviewParagraphs
            paragraphs={content.sb1.paragraphs}
            answers={answers}
            correctByItem={sb1CorrectMap}
            wordLookup={sb1Lookup}
            displayOffset={0}
            hideUserMistake={missingUserAnswers}
          />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {sb1Visible.length === 0 ? (
            <p className="col-span-full rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-xs font-medium text-emerald-800">
              {isEn
                ? 'No mistakes in Sprachbausteine Teil 1.'
                : 'Keine Fehler in Sprachbausteine Teil 1.'}
            </p>
          ) : (
            sb1Visible.map((gap) => {
              const userAns = answers[String(gap.itemNumber)];
              const userNorm = (userAns ?? '').trim().toLowerCase();

              return (
                <div
                  key={gap.itemNumber}
                  className="rounded-2xl border border-slate-200 bg-white p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-950">
                      Lücke {gap.itemNumber}
                    </span>
                    <AnswerStatusBadge
                      userAnswer={userAns}
                      correctAnswer={gap.correctOption}
                      hideUserMistake={missingUserAnswers}
                      isEn={isEn}
                    />
                  </div>

                  <div className="mt-2.5 space-y-1">
                    {gap.options.map((opt) => {
                      const isUserChoice = userNorm === opt.id;
                      const isRightOption = gap.correctOption === opt.id;
                      return (
                        <div
                          key={opt.id}
                          className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-xs ${
                            isRightOption
                              ? 'border-emerald-300 bg-emerald-50/80 font-semibold text-emerald-950'
                              : isUserChoice
                                ? 'border-red-300 bg-red-50/80 font-semibold text-red-950'
                                : 'border-slate-200 bg-slate-50/40 text-slate-700'
                          }`}
                        >
                          <span>
                            <strong className="mr-1 uppercase">{opt.id})</strong>
                            {opt.text}
                          </span>
                          <span className="flex items-center gap-1 text-[10px] font-bold">
                            {isUserChoice && (
                              <span
                                className={`rounded-full px-1.5 py-0.5 ${
                                  isRightOption
                                    ? 'bg-emerald-200 text-emerald-900'
                                    : 'bg-red-200 text-red-900'
                                }`}
                              >
                                {isEn ? 'Yours' : 'Ihre'}
                              </span>
                            )}
                            {isRightOption && (
                              <span className="rounded-full bg-emerald-200 px-1.5 py-0.5 text-emerald-900">
                                {isEn ? 'Correct' : 'Richtig'}
                              </span>
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <QuestionExplanationPanel
                    data={buildSb1Explanation(
                      gap,
                      content.sb1.paragraphs,
                      answers,
                      content.sb1.items,
                      isEn
                    )}
                    hideUserMistake={missingUserAnswers}
                    isEn={isEn}
                  />
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* SB Teil 2 */}
      <section className="studio-card rounded-3xl p-5 sm:p-6">
        <h3 className="text-base font-bold text-slate-950">
          Sprachbausteine Teil 2 (Aufgaben 31–40)
        </h3>
        <p className="mt-1 text-xs text-slate-600">{content.sb2.instruction}</p>

        {/* Full Cloze Text with inline gaps */}
        <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
          {content.sb2.textTitle && (
            <h4 className="mb-2.5 text-sm font-bold text-slate-950">
              {content.sb2.textTitle}
            </h4>
          )}
          <ClozeReviewParagraphs
            paragraphs={content.sb2.paragraphs}
            answers={answers}
            correctByItem={sb2CorrectMap}
            wordLookup={sb2Lookup}
            displayOffset={0}
            hideUserMistake={missingUserAnswers}
          />
        </div>

        {/* Word Bank A-O */}
        <details
          open
          className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-4"
        >
          <summary className="cursor-pointer text-xs font-bold text-slate-900">
            {isEn ? 'Word Bank (A–O)' : 'Wortliste (A–O)'}
          </summary>
          <div className="mt-3 flex flex-wrap gap-2">
            {content.sb2.wordBank.map((w) => (
              <span
                key={w.id}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-800"
              >
                <strong className="font-mono uppercase text-slate-950">
                  {w.id.toUpperCase()}.
                </strong>
                <span>{w.word}</span>
              </span>
            ))}
          </div>
        </details>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {sb2Visible.length === 0 ? (
            <p className="col-span-full rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-xs font-medium text-emerald-800">
              {isEn
                ? 'No mistakes in Sprachbausteine Teil 2.'
                : 'Keine Fehler in Sprachbausteine Teil 2.'}
            </p>
          ) : (
            sb2Visible.map((gap) => {
              const userAns = answers[String(gap.itemNumber)];
              const userNorm = (userAns ?? '').trim().toLowerCase();
              const corNorm = gap.correctOption.trim().toLowerCase();
              const userWord = userNorm ? sb2Lookup[userNorm] : undefined;
              const corWord = sb2Lookup[corNorm];
              const correct = isAnswerCorrect(userAns, gap.correctOption);

              return (
                <div
                  key={gap.itemNumber}
                  className="rounded-2xl border border-slate-200 bg-white p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-950">
                      Lücke {gap.itemNumber}
                    </span>
                    <AnswerStatusBadge
                      userAnswer={userAns}
                      correctAnswer={gap.correctOption}
                      hideUserMistake={missingUserAnswers}
                      isEn={isEn}
                    />
                  </div>
                  <AnswerComparisonBoxes
                    userLabel={
                      userNorm
                        ? `${userNorm.toUpperCase()}${userWord ? ` · ${userWord}` : ''}`
                        : isEn
                          ? '— Not answered'
                          : '— Nicht beantwortet'
                    }
                    correctLabel={`${corNorm.toUpperCase()}${corWord ? ` · ${corWord}` : ''}`}
                    isCorrect={correct}
                    hasUserAnswer={Boolean(userNorm)}
                    hideUserMistake={missingUserAnswers}
                    isEn={isEn}
                  />
                  <QuestionExplanationPanel
                    data={buildSb2Explanation(
                      gap,
                      content.sb2.paragraphs,
                      content.sb2.wordBank,
                      answers,
                      isEn
                    )}
                    hideUserMistake={missingUserAnswers}
                    isEn={isEn}
                  />
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}

export function HvReviewSection({
  content,
  answers,
  mistakesOnly,
  missingUserAnswers,
  isEn,
}: ReviewSectionProps) {
  const formatRf = (code: string | undefined) => {
    const norm = (code ?? '').trim().toUpperCase();
    if (norm === 'R') return 'R · Richtig';
    if (norm === 'F') return 'F · Falsch';
    return isEn ? '— Not answered' : '— Nicht beantwortet';
  };

  return (
    <div className="space-y-6">
      {(['hv1', 'hv2', 'hv3'] as const).map((partKey, idx) => {
        const part = content[partKey];
        const visibleItems = part.items.filter((item) =>
          shouldShowItem(
            answers[String(item.itemNumber)],
            item.correctOption,
            mistakesOnly
          )
        );

        return (
          <section key={partKey} className="studio-card rounded-3xl p-5 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <h3 className="flex items-center gap-2 text-base font-bold text-slate-950">
                  <Headphones
                    className="h-4 w-4 text-[#C8102E]"
                    aria-hidden="true"
                  />
                  <span>Hörverstehen Teil {idx + 1}</span>
                </h3>
                <p className="mt-0.5 text-xs text-slate-600">
                  {part.instruction}
                </p>
              </div>
              <audio controls src={part.audioUrl} className="h-9" />
            </div>

            <div className="space-y-3">
              {visibleItems.length === 0 ? (
                <p className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-xs font-medium text-emerald-800">
                  {isEn
                    ? `No mistakes in Hörverstehen Teil ${idx + 1}.`
                    : `Keine Fehler in Hörverstehen Teil ${idx + 1}.`}
                </p>
              ) : (
                visibleItems.map((item) => {
                  const userAns = answers[String(item.itemNumber)];
                  const correct = isAnswerCorrect(userAns, item.correctOption);
                  return (
                    <div
                      key={item.itemNumber}
                      className="rounded-2xl border border-slate-200 bg-white p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-slate-950">
                          {item.itemNumber}. {item.statement}
                        </span>
                        <AnswerStatusBadge
                          userAnswer={userAns}
                          correctAnswer={item.correctOption}
                          hideUserMistake={missingUserAnswers}
                          isEn={isEn}
                        />
                      </div>
                      <AnswerComparisonBoxes
                        userLabel={formatRf(userAns)}
                        correctLabel={formatRf(item.correctOption)}
                        isCorrect={correct}
                        hasUserAnswer={Boolean((userAns ?? '').trim())}
                        hideUserMistake={missingUserAnswers}
                        isEn={isEn}
                      />
                      <QuestionExplanationPanel
                        data={buildHvExplanation(
                          item,
                          part.transcript,
                          answers,
                          isEn
                        )}
                        hideUserMistake={missingUserAnswers}
                        isEn={isEn}
                      />
                    </div>
                  );
                })
              )}
            </div>

            <details className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
              <summary className="cursor-pointer text-xs font-bold text-slate-800">
                {isEn
                  ? 'Show audio transcript'
                  : 'Hörtext-Transkript anzeigen'}
              </summary>
              <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-slate-700">
                {part.transcript}
              </p>
            </details>
          </section>
        );
      })}
    </div>
  );
}

export function SaReviewSection({
  content,
  attempt,
  missingUserAnswers,
  isEn,
}: {
  content: TelcB1ExamContent;
  attempt: AttemptRecord;
  missingUserAnswers?: boolean;
  isEn: boolean;
}) {
  const score = attempt.scoreSummary!;
  const rubric = attempt.writingRubric ?? score.writingAnalysis.suggestedRubric;
  const explanationData = buildSaExplanation(
    content.sa,
    attempt.writingText,
    score.writingAnalysis,
    rubric,
    isEn
  );

  return (
    <div className="space-y-5">
      {/* Original Writing Task Prompt */}
      <section className="studio-card rounded-3xl p-5 sm:p-6">
        <h3 className="text-base font-bold text-slate-950">
          {isEn ? 'Writing Task Prompt: ' : 'Schreibaufgabe: '}
          {content.sa.scenarioTitle}
        </h3>
        <p className="mt-1 text-xs font-medium text-slate-500">
          {isEn ? 'From:' : 'Von:'} {content.sa.senderName}
          {content.sa.senderSubject
            ? ` · ${isEn ? 'Subject:' : 'Betreff:'} ${content.sa.senderSubject}`
            : ''}
        </p>
        <div className="mt-3 whitespace-pre-line rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-sm leading-relaxed text-slate-800">
          {content.sa.incomingMessage}
        </div>
        <div className="mt-3">
          <p className="text-xs font-bold text-slate-900">
            {content.sa.instruction}
          </p>
          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-slate-700">
            {content.sa.leitpunkte.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="studio-card rounded-3xl p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-2">
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-950">
              <FileText
                className="h-4 w-4 text-[#C8102E]"
                aria-hidden="true"
              />
              <span>
                {isEn ? 'Your Submitted Answer' : 'Ihre abgegebene E-Mail'}
              </span>
            </h3>
            <span className="font-mono text-xs font-bold text-slate-600">
              {score.writingAnalysis.wordCount}{' '}
              {isEn ? 'words' : 'Wörter'} · {score.schriftlicherAusdruckPoints}{' '}
              / 45 {isEn ? 'pts' : 'Pkt.'}
            </span>
          </div>
          <div className="min-h-[220px] whitespace-pre-line rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-900">
            {attempt.writingText ||
              (missingUserAnswers
                ? isEn
                  ? '— Text stored on original device (Clerk syncs scores only for Writing) —'
                  : '— Text auf dem Prüfungsgerät gespeichert (Clerk synchronisiert nur Punktzahlen) —'
                : isEn
                  ? '— No text submitted —'
                  : '— Kein Text abgegeben —')}
          </div>
        </section>

        <section className="studio-card rounded-3xl p-5 sm:p-6">
          <h3 className="mb-3 border-b border-slate-200 pb-2 text-base font-bold text-slate-950">
            {isEn
              ? 'Model Solution (B1 Reference)'
              : 'Musterlösung (B1-Referenztext)'}
          </h3>
          <div className="whitespace-pre-line rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4 text-sm leading-relaxed text-slate-800">
            {content.sa.sampleResponse}
          </div>
        </section>
      </div>

      {/* Mistake summary, solution approach, and expandable detailed explanation */}
      <section className="studio-card rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-950">
            {isEn
              ? 'Writing Mistake & Solution Analysis'
              : 'Fehleranalyse & Musterlösungs-Erklärung'}
          </h3>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-slate-700">
            {score.schriftlicherAusdruckPoints} / 45 {isEn ? 'pts' : 'Pkt.'}
          </span>
        </div>
        <QuestionExplanationPanel
          data={explanationData}
          hideUserMistake={missingUserAnswers}
          isEn={isEn}
        />
      </section>
    </div>
  );
}

export function countMistakesForParts(
  content: TelcB1ExamContent,
  answers: Record<string, string>,
  parts: ExamPartId[]
): { totalQuestions: number; mistakeCount: number } {
  let totalQuestions = 0;
  let mistakeCount = 0;

  const checkList = (
    items: Array<{ itemNumber: number; correctOption: string }>
  ) => {
    for (const item of items) {
      totalQuestions += 1;
      if (!isAnswerCorrect(answers[String(item.itemNumber)], item.correctOption)) {
        mistakeCount += 1;
      }
    }
  };

  if (parts.includes('lv1')) checkList(content.lv1.items);
  if (parts.includes('lv2')) checkList(content.lv2.items);
  if (parts.includes('lv3')) checkList(content.lv3.items);
  if (parts.includes('sb1')) checkList(content.sb1.items);
  if (parts.includes('sb2')) checkList(content.sb2.items);
  if (parts.includes('hv1')) checkList(content.hv1.items);
  if (parts.includes('hv2')) checkList(content.hv2.items);
  if (parts.includes('hv3')) checkList(content.hv3.items);

  return { totalQuestions, mistakeCount };
}
