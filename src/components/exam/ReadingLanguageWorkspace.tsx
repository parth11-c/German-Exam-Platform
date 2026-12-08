'use client';

import React, { useState } from 'react';
import type { ExamPartId, HighlightSpan, TelcB1ExamContent } from '@/types/exam';
import { HighlightableText, type HighlighterTool } from './HighlightableText';

interface ReadingLanguageWorkspaceProps {
  content: TelcB1ExamContent;
  activePart: Extract<ExamPartId, 'lv1' | 'lv2' | 'lv3' | 'sb1' | 'sb2'>;
  activeItem: number;
  answers: Record<string, string>;
  flagged: number[];
  strikethroughs: Record<string, string[]>;
  highlights: HighlightSpan[];
  activeHighlighter: HighlighterTool;
  fontSizeScale: number;
  onSelectItem: (itemNumber: number) => void;
  onSelectAnswer: (itemNumber: number, option: string) => void;
  onClearPartAnswers: (itemNumbers: number[]) => void;
  onToggleFlag: (itemNumber: number) => void;
  onToggleStrikethrough: (itemNumber: number, option: string) => void;
  onAddHighlight: (span: HighlightSpan) => void;
  onRemoveHighlight: (id: string) => void;
}

export function ReadingLanguageWorkspace({
  content,
  activePart,
  activeItem,
  answers,
  highlights,
  activeHighlighter,
  onSelectItem,
  onSelectAnswer,
  onClearPartAnswers,
  onAddHighlight,
  onRemoveHighlight,
}: ReadingLanguageWorkspaceProps) {
  const [dragOverLv1Target, setDragOverLv1Target] = useState<number | null>(null);
  const [dragOverLv3Ad, setDragOverLv3Ad] = useState<string | null>(null);
  const [selectedLv3Sit, setSelectedLv3Sit] = useState<number | null>(null);

  const sb2WordLookup: Record<string, string> = {};
  content.sb2.wordBank.forEach((w) => {
    sb2WordLookup[w.id] = w.word;
  });

  const sb1GapWordLookup: Record<string, string> = {};
  content.sb1.items.forEach((gap) => {
    gap.options.forEach((o) => {
      sb1GapWordLookup[`${gap.itemNumber}:${o.id}`] = o.text;
    });
  });

  const lv1HeadlineById = new Map<string, string>();
  content.lv1.headlines.forEach((h) => lv1HeadlineById.set(h.id, h.text));

  const usedLv1Ids = new Set<string>();
  content.lv1.items.forEach((it) => {
    const a = answers[String(it.itemNumber)];
    if (a) usedLv1Ids.add(a);
  });

  const lv3AdAssigned = new Map<string, { itemNumber: number; text: string }>();
  content.lv3.items.forEach((sit) => {
    const a = answers[String(sit.itemNumber)];
    if (a && a !== 'x') {
      lv3AdAssigned.set(a, { itemNumber: sit.itemNumber, text: sit.text });
    }
  });

  const usedSb2Ids = new Set<string>();
  content.sb2.items.forEach((it) => {
    const a = answers[String(it.itemNumber)];
    if (a) usedSb2Ids.add(a);
  });

  const instructionText =
    activePart === 'lv1'
      ? content.lv1.instruction
      : activePart === 'lv2'
        ? content.lv2.instruction
        : activePart === 'lv3'
          ? content.lv3.instruction
          : activePart === 'sb1'
            ? content.sb1.instruction
            : content.sb2.instruction;

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-[#E3E5E9] pt-3 pb-5">
      <div className="flex min-h-0 w-full flex-1 flex-col px-5 sm:px-8">
        {/* Yellow Instruction Banner aligned over the left pane */}
        <div className="mb-3 grid grid-cols-1 gap-8 lg:grid-cols-[1.25fr_1fr]">
          <div className="rounded-[8px] border border-[#C2BC73] bg-[#F7F5B4] px-4 py-2.5 text-[13.5px] font-semibold leading-[1.4] text-[#0F172A] shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
            {instructionText}
          </div>
          <div className="hidden lg:block" />
        </div>

        {/* ========================================================= */}
        {/* LV TEIL 1: Emails/Texts (left w/ bottom margin) + Big Right Card + Zurücksetzen */}
        {/* ========================================================= */}
        {activePart === 'lv1' && (
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-8 overflow-hidden lg:grid-cols-[1.25fr_1fr]">
            {/* Left: Scrollable email list with clean bottom breathing space */}
            <div className="mb-5 min-h-0 overflow-y-scroll pr-2 space-y-4">
              {content.lv1.items.map((item) => {
                const assignedId = answers[String(item.itemNumber)];
                const assignedTitle = assignedId
                  ? lv1HeadlineById.get(assignedId)
                  : undefined;
                const isDropHover = dragOverLv1Target === item.itemNumber;

                return (
                  <article
                    key={item.itemNumber}
                    onClick={() => onSelectItem(item.itemNumber)}
                    className="bg-[#ECEEF2] px-3 py-2.5"
                  >
                    {/* Top Periwinkle Dropzone Bar */}
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOverLv1Target(item.itemNumber);
                      }}
                      onDragLeave={() => setDragOverLv1Target(null)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragOverLv1Target(null);
                        const headlineId =
                          e.dataTransfer.getData('text/telc-lv1-hl');
                        if (headlineId) {
                          onSelectItem(item.itemNumber);
                          onSelectAnswer(item.itemNumber, headlineId);
                        }
                      }}
                      className={`mb-2.5 flex min-h-[28px] items-center rounded-[4px] border px-3 py-1 text-[13px] font-semibold transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] ${
                        isDropHover
                          ? 'border-[#388E3C] bg-[#4CAF50] text-white'
                          : assignedTitle
                            ? 'border-[#7E85D8] bg-[#B4B7F5] text-[#0F172A]'
                            : 'border-[#868CD6] bg-[#B4B7F5] text-[#111827]'
                      }`}
                    >
                      <span className="truncate">
                        {assignedTitle ? assignedTitle : `...${item.itemNumber}...`}
                      </span>
                    </div>

                    {/* Classic An / CC / Betreff white strips with clean gap before text box */}
                    <div className="mb-3.5 space-y-1.5 text-[12.5px] font-semibold text-[#0F172A]">
                      <div className="flex items-center gap-2">
                        <span className="w-14 shrink-0">An:</span>
                        <div className="h-[20px] flex-1 border border-[#D4D8DF] bg-white" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-14 shrink-0">CC:</span>
                        <div className="h-[20px] flex-1 border border-[#D4D8DF] bg-white" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-14 shrink-0">Betreff:</span>
                        <div className="h-[20px] flex-1 border border-[#D4D8DF] bg-white" />
                      </div>
                    </div>

                    {/* White Body Box */}
                    <div className="border border-[#C5CBD4] bg-white px-3.5 py-3">
                      <HighlightableText
                        paneId={`lv1-text-${item.itemNumber}`}
                        text={item.body}
                        highlights={highlights}
                        activeTool={activeHighlighter}
                        onAddHighlight={onAddHighlight}
                        onRemoveHighlight={onRemoveHighlight}
                        className="text-[13.5px] font-semibold leading-[1.48] text-[#0F172A]"
                      />
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Right: Full-area card with big clear A-J options + Zurücksetzen below */}
            <div className="flex min-h-0 flex-col items-center">
              <div className="flex min-h-0 w-full flex-1 flex-col justify-between overflow-y-auto rounded-[8px] border border-[#C0C6D0] bg-[#F5F6F8] px-5 py-4 shadow-[0_3px_8px_rgba(0,0,0,0.16)]">
                {content.lv1.headlines.map((hl) => {
                  const isUsed = usedLv1Ids.has(hl.id);
                  const isCurrent = answers[String(activeItem)] === hl.id;
                  return (
                    <div
                      key={hl.id}
                      className="flex items-center gap-3 text-[13.5px]"
                    >
                      <span className="w-5 shrink-0 font-bold uppercase text-[#0F172A]">
                        {hl.id.toUpperCase()}.
                      </span>
                      <button
                        type="button"
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData('text/telc-lv1-hl', hl.id);
                        }}
                        onClick={() => onSelectAnswer(activeItem, hl.id)}
                        className={`flex-1 cursor-grab rounded-[4px] border px-3.5 py-1.5 text-left text-[13.5px] leading-[1.35] font-semibold transition-colors active:cursor-grabbing shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] ${
                          isCurrent
                            ? 'border-[#1B3B71] bg-[#A5ABF4] font-bold text-[#0F172A] ring-1 ring-[#1B3B71]'
                            : isUsed
                              ? 'border-[#B4B9EA] bg-[#D8DAF7] text-[#6E748C]'
                              : 'border-[#7D84DA] bg-[#B4B7F5] text-[#0F172A] hover:bg-[#A6AAF5]'
                        }`}
                        title="Auf einen Text links ziehen oder klicken zum Zuordnen"
                      >
                        {hl.text}
                      </button>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() =>
                  onClearPartAnswers(content.lv1.items.map((i) => i.itemNumber))
                }
                className="mt-3 shrink-0 rounded-[4px] border border-[#0B469C] bg-gradient-to-b from-[#1E73E8] to-[#0E54B8] px-6 py-2 text-[13px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_1px_2px_rgba(0,0,0,0.28)] hover:brightness-110"
              >
                Zurücksetzen
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* LV TEIL 2: 2-Column Article (left) + 5 Full-Area Cards (right) */}
        {/* ========================================================= */}
        {activePart === 'lv2' && (
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-8 overflow-hidden lg:grid-cols-[1.25fr_1fr]">
            <div className="mb-4 min-h-0 overflow-y-scroll rounded-[4px] border border-[#C0C6D0] bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
              <article className="md:columns-2 md:gap-7">
                <h2 className="mb-2 break-after-avoid text-[15px] font-bold text-[#111827]">
                  {content.lv2.articleTitle}
                </h2>
                {content.lv2.articleSubtitle && (
                  <p className="mb-3 text-[13px] font-normal text-slate-700">
                    {content.lv2.articleSubtitle}
                  </p>
                )}
                <div className="space-y-3 text-[13.5px] font-normal leading-[1.48] text-[#111827]">
                  {content.lv2.articleParagraphs.map((para, idx) => (
                    <HighlightableText
                      key={idx}
                      paneId={`lv2-p-${idx}`}
                      text={para}
                      highlights={highlights}
                      activeTool={activeHighlighter}
                      onAddHighlight={onAddHighlight}
                      onRemoveHighlight={onRemoveHighlight}
                      className="text-justify"
                    />
                  ))}
                </div>
              </article>
            </div>

            <div className="mb-4 flex min-h-0 flex-col justify-between gap-2.5 overflow-y-auto pr-1">
              {content.lv2.items.map((q, idx) => {
                const selected = answers[String(q.itemNumber)];
                return (
                  <div
                    key={q.itemNumber}
                    onClick={() => onSelectItem(q.itemNumber)}
                    className="flex flex-1 flex-col justify-center rounded-[8px] border border-[#C0C6D0] bg-[#F5F6F8] px-4 py-2.5 shadow-[0_2px_5px_rgba(0,0,0,0.14)]"
                  >
                    <h3 className="mb-1.5 text-[13.5px] font-bold text-[#111827]">
                      {idx + 1}. {q.prompt}
                    </h3>
                    <div className="space-y-1 pl-2">
                      {q.options.map((opt) => {
                        const isChecked = selected === opt.id;
                        return (
                          <label
                            key={opt.id}
                            className="flex cursor-pointer items-start gap-2.5 text-[13px] font-normal leading-[1.38] text-[#111827] hover:text-black"
                          >
                            <input
                              type="radio"
                              name={`lv2-q-${q.itemNumber}`}
                              checked={isChecked}
                              onChange={() => {
                                onSelectItem(q.itemNumber);
                                onSelectAnswer(q.itemNumber, opt.id);
                              }}
                              className="mt-0.5 h-3.5 w-3.5 accent-[#1A6CD1]"
                            />
                            <span>{opt.text}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* LV TEIL 3: 2-Col Classified Ads (left) + Situations + Reset*/}
        {/* ========================================================= */}
        {activePart === 'lv3' && (
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-8 overflow-hidden lg:grid-cols-[1.25fr_1fr]">
            <div className="mb-5 min-h-0 overflow-y-scroll pr-2">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {content.lv3.ads.map((ad) => {
                  const assigned = lv3AdAssigned.get(ad.id);
                  const isDropHover = dragOverLv3Ad === ad.id;

                  return (
                    <article
                      key={ad.id}
                      onClick={() => {
                        if (selectedLv3Sit !== null) {
                          onSelectAnswer(selectedLv3Sit, ad.id);
                          setSelectedLv3Sit(null);
                        }
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOverLv3Ad(ad.id);
                      }}
                      onDragLeave={() => setDragOverLv3Ad(null)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragOverLv3Ad(null);
                        const sitNum = Number(
                          e.dataTransfer.getData('text/telc-lv3-sit')
                        );
                        if (sitNum) {
                          onSelectItem(sitNum);
                          onSelectAnswer(sitNum, ad.id);
                          setSelectedLv3Sit(null);
                        }
                      }}
                      className={`flex flex-col rounded-[4px] border bg-white p-3 shadow-[0_1px_3px_rgba(0,0,0,0.1)] transition-colors ${
                        selectedLv3Sit !== null
                          ? 'cursor-pointer hover:border-[#1B3B71]'
                          : ''
                      } ${
                        isDropHover
                          ? 'border-[#388E3C] ring-2 ring-[#4CAF50]'
                          : 'border-[#C0C6D0]'
                      }`}
                    >
                      <div
                        className={`mb-2 min-h-[28px] rounded-[4px] border px-2.5 py-1 text-[12px] font-medium leading-tight shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] ${
                          isDropHover
                            ? 'border-[#388E3C] bg-[#4CAF50] text-white'
                            : assigned
                              ? 'border-[#7E85D8] bg-[#B4B7F5] text-[#111827]'
                              : 'border-[#868CD6] bg-[#B4B7F5] text-[#1F2937]'
                        }`}
                      >
                        {assigned ? (
                          <span>{assigned.text}</span>
                        ) : (
                          <span className="font-mono uppercase opacity-75">
                            Anzeige {ad.id}
                          </span>
                        )}
                      </div>

                      <h3 className="mb-1 text-[13px] font-bold text-[#111827]">
                        {ad.title}
                      </h3>
                      <HighlightableText
                        paneId={`lv3-ad-${ad.id}`}
                        text={ad.body}
                        highlights={highlights}
                        activeTool={activeHighlighter}
                        onAddHighlight={onAddHighlight}
                        onRemoveHighlight={onRemoveHighlight}
                        className="flex-1 text-[12.5px] font-semibold leading-[1.42] text-[#0F172A]"
                      />
                      {ad.contact && (
                        <p className="mt-1.5 border-t border-slate-200 pt-1 text-[11.5px] font-medium text-slate-600">
                          {ad.contact}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="flex min-h-0 flex-col items-center">
              <div className="flex min-h-0 w-full flex-1 flex-col justify-between overflow-y-auto rounded-[8px] border border-[#C0C6D0] bg-[#F5F6F8] px-4 py-3 shadow-[0_3px_8px_rgba(0,0,0,0.16)]">
                {content.lv3.items.map((sit, idx) => {
                  const chosen = answers[String(sit.itemNumber)];
                  const isX = chosen === 'x';
                  const isMatchedAd = Boolean(chosen && chosen !== 'x');
                  const isPicked = selectedLv3Sit === sit.itemNumber;

                  return (
                    <div
                      key={sit.itemNumber}
                      className="flex items-center gap-2.5 text-[12.5px]"
                    >
                      <span className="w-5 shrink-0 font-semibold text-[#0F172A]">
                        {idx + 1}.
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectItem(sit.itemNumber);
                          onSelectAnswer(sit.itemNumber, 'x');
                          setSelectedLv3Sit(null);
                        }}
                        aria-pressed={isX}
                        title="Keine Anzeige passt (X)"
                        className="flex shrink-0 flex-col items-center justify-center leading-none"
                      >
                        <span className="mb-0.5 text-[10.5px] font-bold lowercase text-[#111827]">
                          x
                        </span>
                        <span
                          className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                            isX
                              ? 'border-[#1A6CD1] bg-[#1A6CD1]'
                              : 'border-slate-500 bg-white'
                          }`}
                        >
                          {isX && (
                            <span className="h-1.5 w-1.5 rounded-full bg-white" />
                          )}
                        </span>
                      </button>

                      <button
                        type="button"
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData(
                            'text/telc-lv3-sit',
                            String(sit.itemNumber)
                          );
                        }}
                        onClick={() => {
                          onSelectItem(sit.itemNumber);
                          setSelectedLv3Sit((prev) =>
                            prev === sit.itemNumber ? null : sit.itemNumber
                          );
                        }}
                        className={`flex-1 cursor-grab rounded-[4px] border px-3 py-1.5 text-left text-[12.5px] font-semibold leading-[1.3] transition-colors active:cursor-grabbing shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] ${
                          isPicked
                            ? 'border-[#1B3B71] bg-[#A5ABF4] font-bold text-[#0F172A] ring-1 ring-[#1B3B71]'
                            : isMatchedAd
                              ? 'border-[#B4B9EA] bg-[#D8DAF7] text-[#6E748C]'
                              : 'border-[#7D84DA] bg-[#B4B7F5] text-white hover:bg-[#A6AAF5]'
                        }`}
                        title="Auf eine Anzeige links ziehen oder anklicken und dann links Anzeige wählen"
                      >
                        {sit.text}
                      </button>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() =>
                  onClearPartAnswers(content.lv3.items.map((i) => i.itemNumber))
                }
                className="mt-3 shrink-0 rounded-[4px] border border-[#0B469C] bg-gradient-to-b from-[#1E73E8] to-[#0E54B8] px-6 py-2 text-[13px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_1px_2px_rgba(0,0,0,0.28)] hover:brightness-110"
              >
                Zurücksetzen
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SB TEIL 1: Cloze Letter (left) + 10 horizontal radio rows */}
        {/* ========================================================= */}
        {activePart === 'sb1' && (
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-8 overflow-hidden lg:grid-cols-[1.25fr_1fr]">
            <div className="mb-4 min-h-0 overflow-y-scroll rounded-[4px] border border-[#C0C6D0] bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
              {content.sb1.textTitle && (
                <h2 className="mb-3 text-[15px] font-bold text-[#111827]">
                  {content.sb1.textTitle}
                </h2>
              )}
              <div className="space-y-3.5 text-[14px] font-semibold leading-[1.68] text-[#0F172A]">
                {content.sb1.paragraphs.map((para, idx) => (
                  <HighlightableText
                    key={idx}
                    paneId={`sb1-p-${idx}`}
                    text={para}
                    highlights={highlights}
                    activeTool={activeHighlighter}
                    onAddHighlight={onAddHighlight}
                    onRemoveHighlight={onRemoveHighlight}
                    answers={answers}
                    activeItem={activeItem}
                    onSelectGap={onSelectItem}
                    wordLookup={sb1GapWordLookup}
                    gapVariant="sb1"
                    gapDisplayOffset={20}
                    className="whitespace-pre-line"
                  />
                ))}
              </div>
            </div>

            <div className="mb-4 flex min-h-0 flex-col overflow-y-auto">
              <div className="flex flex-1 flex-col overflow-hidden rounded-[6px] border border-[#C0C6D0] bg-white shadow-[0_2px_6px_rgba(0,0,0,0.14)]">
                {content.sb1.items.map((gap, idx) => {
                  const selected = answers[String(gap.itemNumber)];
                  const isCur = activeItem === gap.itemNumber;
                  return (
                    <div
                      key={gap.itemNumber}
                      onClick={() => onSelectItem(gap.itemNumber)}
                      className={`grid flex-1 grid-cols-[44px_1fr] items-center border-b border-[#D1D5DB] px-3.5 py-2 last:border-b-0 ${
                        isCur
                          ? 'bg-sky-50'
                          : idx % 2 === 1
                            ? 'bg-[#F3F4F6]'
                            : 'bg-white'
                      }`}
                    >
                      <span className="inline-flex h-6 w-8 items-center justify-center rounded border border-[#1B3452] bg-[#27496D] font-mono text-[12px] font-bold text-white">
                        {idx + 1}.
                      </span>
                      <div className="grid grid-cols-3 gap-3 pl-3">
                        {gap.options.map((opt) => {
                          const isChecked = selected === opt.id;
                          return (
                            <label
                              key={opt.id}
                              className="flex cursor-pointer items-center gap-2 text-[13.5px] font-semibold text-[#0F172A] hover:text-black"
                            >
                              <input
                                type="radio"
                                name={`sb1-q-${gap.itemNumber}`}
                                checked={isChecked}
                                onChange={() => {
                                  onSelectItem(gap.itemNumber);
                                  onSelectAnswer(gap.itemNumber, opt.id);
                                }}
                                className="h-4 w-4 accent-[#1A6CD1]"
                              />
                              <span className={isChecked ? 'font-bold' : ''}>
                                {opt.text}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* SB TEIL 2: Article w/ green/periwinkle gaps + Word Bank A-O*/}
        {/* ========================================================= */}
        {activePart === 'sb2' && (
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-8 overflow-hidden lg:grid-cols-[1.25fr_1fr]">
            <div className="mb-5 min-h-0 overflow-y-scroll rounded-[4px] border border-[#C0C6D0] bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
              {content.sb2.textTitle && (
                <h2 className="mb-3 text-[15px] font-bold text-[#111827]">
                  {content.sb2.textTitle}
                </h2>
              )}
              <div className="space-y-3.5 text-[14px] font-semibold leading-[1.68] text-[#0F172A]">
                {content.sb2.paragraphs.map((para, idx) => (
                  <HighlightableText
                    key={idx}
                    paneId={`sb2-p-${idx}`}
                    text={para}
                    highlights={highlights}
                    activeTool={activeHighlighter}
                    onAddHighlight={onAddHighlight}
                    onRemoveHighlight={onRemoveHighlight}
                    answers={answers}
                    activeItem={activeItem}
                    onSelectGap={onSelectItem}
                    wordLookup={sb2WordLookup}
                    gapVariant="sb2"
                    gapDisplayOffset={30}
                    onDropWordOnGap={(gapNum, optionId) => {
                      onSelectItem(gapNum);
                      onSelectAnswer(gapNum, optionId);
                    }}
                    className="whitespace-pre-line"
                  />
                ))}
              </div>
            </div>

            <div className="flex min-h-0 flex-col items-center">
              <div className="flex min-h-0 w-full flex-1 flex-col justify-between overflow-y-auto rounded-[8px] border border-[#C0C6D0] bg-[#F5F6F8] px-4 py-3 shadow-[0_3px_8px_rgba(0,0,0,0.16)]">
                {content.sb2.wordBank.map((w) => {
                  const targetSb2Gap =
                    activeItem >= 31 && activeItem <= 40
                      ? activeItem
                      : (content.sb2.items[0]?.itemNumber ?? 31);
                  const isUsed = usedSb2Ids.has(w.id);
                  const isCurrent = answers[String(targetSb2Gap)] === w.id;
                  return (
                    <div
                      key={w.id}
                      className="flex items-center gap-2.5 text-[12.5px]"
                    >
                      <span className="w-5 shrink-0 font-bold uppercase text-[#0F172A]">
                        {w.id.toUpperCase()}.
                      </span>
                      <button
                        type="button"
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData('text/telc-sb2-word', w.id);
                        }}
                        onClick={() => {
                          onSelectItem(targetSb2Gap);
                          onSelectAnswer(targetSb2Gap, w.id);
                        }}
                        className={`flex-1 cursor-grab rounded-[4px] border px-3 py-1 text-left text-[12.5px] font-semibold uppercase tracking-wide transition-colors active:cursor-grabbing shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] ${
                          isCurrent
                            ? 'border-[#1B3B71] bg-[#A5ABF4] font-bold text-[#0F172A] ring-1 ring-[#1B3B71]'
                            : isUsed
                              ? 'border-[#B4B9EA] bg-[#D8DAF7] text-[#6E748C]'
                              : 'border-[#7D84DA] bg-[#B4B7F5] text-[#0F172A] hover:bg-[#A6AAF5]'
                        }`}
                        title={
                          isUsed && !isCurrent
                            ? 'Bereits in anderer Lücke genutzt – Klick oder Ziehen verschiebt diese Option in die aktuelle Lücke'
                            : 'In eine Lücke links ziehen oder Lücke anklicken und Wort wählen'
                        }
                      >
                        {w.word}
                      </button>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() =>
                  onClearPartAnswers(content.sb2.items.map((i) => i.itemNumber))
                }
                className="mt-3 shrink-0 rounded-[4px] border border-[#0B469C] bg-gradient-to-b from-[#1E73E8] to-[#0E54B8] px-6 py-2 text-[13px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_1px_2px_rgba(0,0,0,0.28)] hover:brightness-110"
              >
                Zurücksetzen
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
