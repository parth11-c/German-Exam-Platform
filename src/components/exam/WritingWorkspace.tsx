'use client';

import React, { useRef } from 'react';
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

  const textSizeClass =
    fontSizeScale <= -1
      ? 'text-[12.5px] leading-relaxed'
      : fontSizeScale === 0
        ? 'text-[13.5px] leading-[1.52]'
        : 'text-[15.5px] leading-relaxed';

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-[#E3E5E9] pt-4 pb-6">
      <div className="flex min-h-0 w-full flex-1 flex-col px-5 sm:px-8">
        {/* Centered Yellow Instruction Banner (instructions only, no Leitpunkte/questions) */}
        <div className="mx-auto mb-5 w-full max-w-[620px] rounded-[8px] border border-[#C2BC73] bg-[#F7F5B4] px-4 py-2.5 text-[13px] font-normal leading-[1.42] text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
          <div>
            Die zur Verfügung stehende Zeit ist begrenzt auf 30 Minuten!
          </div>
          <p className="mt-0.5">{prompt.closingNote}</p>
        </div>

        {/* Two-Column Split with crisp rounded borders & wide gap */}
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-8 overflow-hidden lg:grid-cols-2">
          {/* Left: Clean White Rounded Prompt Card */}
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
              <p className="mb-1.5 text-[12.5px] font-bold text-[#111827]">
                {prompt.instruction}
              </p>
              <ul className="list-disc space-y-1 pl-5 text-[12.5px] text-[#111827]">
                {prompt.leitpunkte.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Right: Pure Minimal White Writing Canvas */}
          <section
            aria-label="Schreibfeld"
            className="flex min-h-0 flex-col overflow-hidden rounded-[8px] border border-[#C0C6D0] bg-white shadow-[0_2px_6px_rgba(0,0,0,0.14)]"
          >
            <label htmlFor="sa-editor" className="sr-only">
              Antworttext
            </label>
            <textarea
              id="sa-editor"
              ref={textareaRef}
              value={writingText}
              onChange={(e) => onChangeWritingText(e.target.value)}
              spellCheck={false}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              className={`min-h-[280px] flex-1 resize-none border-0 bg-white p-5 font-normal text-slate-950 focus:outline-none ${textSizeClass}`}
            />
          </section>
        </div>
      </div>
    </div>
  );
}
