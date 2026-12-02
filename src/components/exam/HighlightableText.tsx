'use client';

import React, { useRef, useState } from 'react';
import type { HighlightSpan } from '@/types/exam';

export type HighlighterTool = 'off' | 'yellow' | 'green' | 'pink' | 'eraser';

interface HighlightableTextProps {
  paneId: string;
  text: string;
  highlights: HighlightSpan[];
  activeTool: HighlighterTool;
  onAddHighlight: (span: HighlightSpan) => void;
  onRemoveHighlight: (id: string) => void;
  className?: string;
  answers?: Record<string, string>;
  activeItem?: number;
  onSelectGap?: (itemNumber: number) => void;
  wordLookup?: Record<string, string>;
  gapVariant?: 'sb1' | 'sb2';
  gapDisplayOffset?: number;
  onDropWordOnGap?: (itemNumber: number, optionId: string) => void;
}

interface TextSegment {
  type: 'text' | 'gap';
  content: string;
  gapNumber?: number;
}

function splitGapTokens(text: string): TextSegment[] {
  const regex = /\[\[(\d+)\]\]/g;
  const parts: TextSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', content: text.slice(lastIndex, match.index) });
    }
    parts.push({
      type: 'gap',
      content: match[0],
      gapNumber: Number(match[1]),
    });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    parts.push({ type: 'text', content: text.slice(lastIndex) });
  }
  return parts;
}

function renderWithHighlights(
  segmentText: string,
  paneHighlights: HighlightSpan[],
  activeTool: HighlighterTool,
  onRemoveHighlight: (id: string) => void
): React.ReactNode {
  if (paneHighlights.length === 0) return segmentText;

  const matches: Array<{ start: number; end: number; span: HighlightSpan }> = [];
  for (const span of paneHighlights) {
    if (!span.text) continue;
    let searchFrom = 0;
    while (searchFrom < segmentText.length) {
      const idx = segmentText.indexOf(span.text, searchFrom);
      if (idx === -1) break;
      const before = segmentText.slice(Math.max(0, idx - 12), idx);
      const after = segmentText.slice(
        idx + span.text.length,
        idx + span.text.length + 12
      );
      const prefixOk =
        !span.prefix ||
        before.endsWith(span.prefix) ||
        span.prefix.endsWith(before);
      const suffixOk =
        !span.suffix ||
        after.startsWith(span.suffix) ||
        span.suffix.startsWith(after);
      if (prefixOk && suffixOk) {
        const overlaps = matches.some(
          (m) => !(idx + span.text.length <= m.start || idx >= m.end)
        );
        if (!overlaps) {
          matches.push({ start: idx, end: idx + span.text.length, span });
          break;
        }
      }
      searchFrom = idx + 1;
    }
  }

  if (matches.length === 0) return segmentText;
  matches.sort((a, b) => a.start - b.start);

  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  for (const m of matches) {
    if (m.start > cursor) {
      nodes.push(segmentText.slice(cursor, m.start));
    }
    const cls =
      m.span.color === 'green'
        ? 'telc-hl-green'
        : m.span.color === 'pink'
          ? 'telc-hl-pink'
          : 'telc-hl-yellow';
    nodes.push(
      <mark
        key={`${m.span.id}-${m.start}`}
        className={`${cls} ${activeTool === 'eraser' ? 'cursor-pointer ring-1 ring-red-500/70' : ''}`}
        title={activeTool === 'eraser' ? 'Markierung entfernen' : undefined}
        onClick={(e) => {
          if (activeTool === 'eraser') {
            e.stopPropagation();
            onRemoveHighlight(m.span.id);
          }
        }}
      >
        {segmentText.slice(m.start, m.end)}
      </mark>
    );
    cursor = m.end;
  }
  if (cursor < segmentText.length) {
    nodes.push(segmentText.slice(cursor));
  }
  return nodes;
}

export function HighlightableText({
  paneId,
  text,
  highlights,
  activeTool,
  onAddHighlight,
  onRemoveHighlight,
  className = '',
  answers,
  activeItem,
  onSelectGap,
  wordLookup,
  gapVariant = 'sb1',
  gapDisplayOffset = 0,
  onDropWordOnGap,
}: HighlightableTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dragOverGap, setDragOverGap] = useState<number | null>(null);
  const paneHighlights = highlights.filter((h) => h.paneId === paneId);

  const handleMouseUp = () => {
    if (activeTool === 'off' || activeTool === 'eraser') return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed) return;
    const selectedText = sel.toString().trim();
    if (selectedText.length < 2 || selectedText.length > 260) return;

    const container = containerRef.current;
    if (!container || !sel.anchorNode || !container.contains(sel.anchorNode))
      return;

    const fullText = container.textContent ?? '';
    const idx = fullText.indexOf(selectedText);
    const prefix = idx >= 0 ? fullText.slice(Math.max(0, idx - 12), idx) : '';
    const suffix =
      idx >= 0
        ? fullText.slice(
            idx + selectedText.length,
            idx + selectedText.length + 12
          )
        : '';

    onAddHighlight({
      id: `hl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      paneId,
      color: activeTool,
      text: selectedText,
      prefix,
      suffix,
    });
    sel.removeAllRanges();
  };

  const segments = splitGapTokens(text);

  return (
    <div
      ref={containerRef}
      onMouseUp={handleMouseUp}
      className={`${className} ${
        activeTool !== 'off' && activeTool !== 'eraser'
          ? 'cursor-text select-text'
          : ''
      }`}
    >
      {segments.map((seg, i) => {
        if (seg.type === 'gap' && seg.gapNumber !== undefined) {
          const gNum = seg.gapNumber;
          const displayNum = gNum - gapDisplayOffset;
          const ans = answers?.[String(gNum)];
          const resolvedWord = ans
            ? wordLookup?.[`${gNum}:${ans}`] ?? wordLookup?.[ans]
            : undefined;
          const isCurrent = activeItem === gNum;

          if (gapVariant === 'sb2') {
            const isHovered = dragOverGap === gNum;
            const label = resolvedWord
              ? resolvedWord.toUpperCase()
              : `...${displayNum}...`;

            return (
              <button
                key={`gap-${gNum}-${i}`}
                type="button"
                onClick={() => onSelectGap?.(gNum)}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverGap(gNum);
                }}
                onDragLeave={() => setDragOverGap(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOverGap(null);
                  const optionId = e.dataTransfer.getData('text/telc-sb2-word');
                  if (optionId) onDropWordOnGap?.(gNum, optionId);
                }}
                className={`mx-1 inline-flex min-w-[76px] items-center justify-center rounded border px-2.5 py-0.5 text-[0.9em] font-semibold transition-colors ${
                  isHovered || isCurrent
                    ? 'border-[#388E3C] bg-[#4CAF50] text-slate-950 shadow-xs'
                    : resolvedWord
                      ? 'border-[#7E85E0] bg-[#B6BAF8] text-slate-950'
                      : 'border-[#8D94E2] bg-[#B8BDF8] text-slate-800 hover:bg-[#A6ACF6]'
                }`}
              >
                {label}
              </button>
            );
          }

          // SB1 dark-navy inline pill matching Screenshot 5
          return (
            <button
              key={`gap-${gNum}-${i}`}
              type="button"
              onClick={() => onSelectGap?.(gNum)}
              className={`mx-1 inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[0.9em] font-semibold transition-colors ${
                isCurrent
                  ? 'border-[#0A1E44] bg-[#0A1E44] text-white ring-2 ring-[#2B82F6]'
                  : resolvedWord
                    ? 'border-[#25456D] bg-[#2D4E78] text-white hover:bg-[#1E3B60]'
                    : 'border-[#4D6A8F] bg-[#3B597F] text-white hover:bg-[#2D4E78]'
              }`}
            >
              <span className="inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-black/35 px-1 font-mono text-[11px] font-bold">
                {displayNum}
              </span>
              <span>{resolvedWord ?? '……'}</span>
            </button>
          );
        }

        return (
          <React.Fragment key={`txt-${i}`}>
            {renderWithHighlights(
              seg.content,
              paneHighlights,
              activeTool,
              onRemoveHighlight
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
