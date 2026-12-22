'use client';

import React from 'react';
import { ChevronDown } from 'lucide-react';
import type { ExamSource } from '@/types/exam';

export interface ExamSourceMeta {
  id: ExamSource;
  label: string;
  subtitleDe: string;
  subtitleEn: string;
}

export const EXAM_SOURCES: ExamSourceMeta[] = [
  {
    id: 'petra',
    label: 'Petra',
    subtitleDe:
      'Prüfungsreihe Petra (18 Tests je Modul) · Wählen Sie eine Kategorie.',
    subtitleEn:
      'Petra exam series (18 tests per module) · Select a practice category.',
  },
  {
    id: 'pruefungstraining',
    label: 'Prüfungstraining',
    subtitleDe:
      'Cornelsen Prüfungstraining telc Deutsch B1 + ähnliche Übungssets · Wählen Sie eine Kategorie.',
    subtitleEn:
      'Cornelsen Prüfungstraining telc Deutsch B1 + companion B1 sets · Select a category.',
  },
  {
    id: 'mit_erfolg',
    label: 'Mit Erfolg Format',
    subtitleDe:
      'Original B1-Tests im Format Mit Erfolg (4 Kurztests & 2 Modelltests) mit Audio · Wählen Sie eine Kategorie.',
    subtitleEn:
      'Original B1 sets modeled on the Mit Erfolg format (4 Kurztests & 2 full mock tests) with audio · Select a category.',
  },
];

export function normalizeExamSource(value: string | null | undefined): ExamSource {
  if (value === 'pruefungstraining') return 'pruefungstraining';
  if (value === 'mit_erfolg') return 'mit_erfolg';
  return 'petra';
}

export function getExamSourceMeta(source: ExamSource): ExamSourceMeta {
  return (
    EXAM_SOURCES.find((item) => item.id === source) ?? EXAM_SOURCES[0]
  );
}

interface ExamSourceSelectProps {
  id: string;
  value: ExamSource;
  onChange: (next: ExamSource) => void;
  isEn: boolean;
}

export function ExamSourceSelect({
  id,
  value,
  onChange,
  isEn,
}: ExamSourceSelectProps) {
  return (
    <div className="inline-flex h-9 items-center rounded-full border border-slate-900/12 bg-white pl-3 pr-0.5 shadow-2xs transition-colors hover:border-slate-900/25 focus-within:border-slate-900/30">
      <label
        htmlFor={id}
        className="mr-2 select-none text-[11px] font-medium tracking-wide text-slate-400"
      >
        {isEn ? 'Series' : 'Reihe'}
      </label>
      <span className="h-3.5 w-px bg-slate-200" aria-hidden="true" />
      <div className="relative inline-flex h-full items-center">
        <select
          id={id}
          name="examSource"
          value={value}
          onChange={(e) => onChange(e.target.value as ExamSource)}
          className="telc-level-select h-full cursor-pointer rounded-r-full pr-7 pl-2.5 text-base font-semibold text-slate-900 sm:text-xs"
        >
          {EXAM_SOURCES.map((src) => (
            <option key={src.id} value={src.id}>
              {src.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
