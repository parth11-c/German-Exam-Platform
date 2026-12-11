'use client';

import React, { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { countWords } from '@/lib/scoring';
import type { HighlightSpan, WritingPrompt } from '@/types/exam';
import { HighlightableText, type HighlighterTool } from './HighlightableText';

interface WritingWorkspaceProps {
  prompt: WritingPrompt;
  writingText: string;
  highlights: HighlightSpan[];
  activeHighlighter: HighlighterTool;
  fontSizeScale: number;
  onChangeWritingText: (next: string) => void;
  onAddHighlight: (span: HighlightSpan) => void;
  onRemoveHighlight: (id: string) => void;
}

const QUICK_GERMAN_CHARS = ['ä', 'ö', 'ü', 'Ä', 'Ö', 'Ü', 'ß'];

export function WritingWorkspace({
  prompt,
  writingText,
  highlights,
  activeHighlighter,
  fontSizeScale,
  onChangeWritingText,
  onAddHighlight,
  onRemoveHighlight,
}: WritingWorkspaceProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [checkedPoints, setCheckedPoints] = useState<boolean[]>(() =>
    prompt.leitpunkte.map(() => false)
  );

  const wordCount = countWords(writingText);
  const reachedMin = wordCount >= prompt.targetWordsMin;
  const needsDate = /datum/i.test(prompt.closingNote);
  const needsBetreff = /betreff/i.test(prompt.closingNote);

  const textSizeClass =
    fontSizeScale <= -1
      ? 'text-[12.5px] leading-relaxed'
      : fontSizeScale === 0
        ? 'text-[13.5px] leading-[1.52]'
        : 'text-[15.5px] leading-relaxed';

  const insertCharAtCursor = (ch: string) => {
    const el = textareaRef.current;
    if (!el) {
      onChangeWritingText(`${writingText}${ch}`);
      return;
    }
    const start = el.selectionStart ?? writingText.length;
    const end = el.selectionEnd ?? writingText.length;
    const nextValue =
      writingText.slice(0, start) + ch + writingText.slice(end);
    onChangeWritingText(nextValue);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + ch.length, start + ch.length);
    });
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-[#E3E5E9] pt-4 pb-6">
      <div className="flex min-h-0 w-full flex-1 flex-col px-5 sm:px-8">
        {/* Centered Yellow Instruction Banner */}
        <div className="mx-auto mb-5 w-full max-w-[680px] rounded-[8px] border border-[#C2BC73] bg-[#F7F5B4] px-4 py-2.5 text-[13px] font-normal leading-[1.42] text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
          <div className="flex flex-wrap items-center justify-between gap-2 font-semibold">
            <span>Die zur Verfügung stehende Zeit ist begrenzt auf 30 Minuten!</span>
            <span className="rounded bg-[#EAE69A] px-2 py-0.5 text-[11px] font-bold text-[#3D3809]">
              {prompt.register === 'informal'
                ? 'Anrede: Du (persönlich)'
                : 'Anrede: Sie (halbformell)'}
              {needsDate ? ' · mit Datum' : needsBetreff ? ' · mit Betreff' : ''}
            </span>
          </div>
          <p className="mt-1">{prompt.closingNote}</p>
        </div>

        {/* Two-Column Split with crisp rounded borders & wide gap */}
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-8 overflow-hidden lg:grid-cols-2">
          {/* Left: Clean Prompt Card */}
          <section
            aria-label="Aufgabenstellung"
            className="min-h-0 overflow-y-auto rounded-[8px] border border-[#C0C6D0] bg-white p-5 shadow-[0_2px_6px_rgba(0,0,0,0.14)]"
          >
            <h2 className="mb-3 text-[17px] font-bold text-[#0F172A]">
              {prompt.scenarioTitle}
            </h2>

            <div className="mb-3 text-[12.5px] font-semibold text-slate-700">
              <strong>Von:</strong> {prompt.senderName}
              {prompt.senderSubject ? ` · Betreff: ${prompt.senderSubject}` : ''}
            </div>

            <HighlightableText
              paneId="sa-incoming"
              text={prompt.incomingMessage}
              highlights={highlights}
              activeTool={activeHighlighter}
              onAddHighlight={onAddHighlight}
              onRemoveHighlight={onRemoveHighlight}
              className={`whitespace-pre-line font-normal text-[#111827] ${textSizeClass}`}
            />

            <div className="mt-4 border-t border-[#CBD5E1] pt-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-bold text-[#111827]">
                  {prompt.instruction}
                </p>
                <span className="font-mono text-[11px] font-semibold text-slate-500">
                  {checkedPoints.filter(Boolean).length}/{prompt.leitpunkte.length}
                </span>
              </div>
              <ul className="space-y-1.5 text-[12.5px] text-[#111827]">
                {prompt.leitpunkte.map((point, idx) => {
                  const isChecked = checkedPoints[idx] ?? false;
                  return (
                    <li key={idx}>
                      <label className="flex cursor-pointer items-start gap-2 rounded px-1.5 py-0.5 hover:bg-slate-50">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() =>
                            setCheckedPoints((prev) =>
                              prev.map((val, i) => (i === idx ? !val : val))
                            )
                          }
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#1B3B71]"
                        />
                        <span
                          className={
                            isChecked
                              ? 'text-slate-500 line-through'
                              : 'text-[#111827]'
                          }
                        >
                          {point}
                        </span>
                        {isChecked && (
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600"
                            aria-hidden="true"
                          />
                        )}
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          {/* Right: Writing Canvas with Word Count & Quick German Characters */}
          <section
            aria-label="Schreibfeld"
            className="flex min-h-0 flex-col overflow-hidden rounded-[8px] border border-[#C0C6D0] bg-white shadow-[0_2px_6px_rgba(0,0,0,0.14)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2 text-[11.5px]">
              <div className="flex flex-wrap items-center gap-1">
                {QUICK_GERMAN_CHARS.map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => insertCharAtCursor(ch)}
                    title={`Sonderzeichen ${ch} einfügen`}
                    className="inline-flex h-6 min-w-6 items-center justify-center rounded border border-slate-300 bg-white px-1.5 font-semibold text-slate-800 hover:border-slate-400 hover:bg-slate-100"
                  >
                    {ch}
                  </button>
                ))}
              </div>

              <div
                aria-live="polite"
                className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold tabular-nums ${
                  reachedMin
                    ? 'bg-emerald-100 text-emerald-800'
                    : wordCount > 0
                      ? 'bg-amber-100 text-amber-900'
                      : 'bg-slate-200/80 text-slate-700'
                }`}
              >
                Wörter: {wordCount} / {prompt.targetWordsMin}–{prompt.targetWordsMax}
              </div>
            </div>

            <label htmlFor="sa-editor" className="sr-only">
              Antworttext
            </label>
            <textarea
              id="sa-editor"
              ref={textareaRef}
              value={writingText}
              onChange={(e) => onChangeWritingText(e.target.value)}
              placeholder={
                needsBetreff
                  ? 'Betreff: …\n\nLiebe(r) …,\n\n...'
                  : 'Ort, den …\n\nLiebe(r) …,\n\n...'
              }
              spellCheck={false}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              className={`min-h-[280px] flex-1 resize-none border-0 bg-white p-5 font-normal text-slate-950 placeholder:text-slate-400 focus:outline-none ${textSizeClass}`}
            />
          </section>
        </div>
      </div>
    </div>
  );
}
