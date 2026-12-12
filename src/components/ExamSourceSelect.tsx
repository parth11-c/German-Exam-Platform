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
];

export function normalizeExamSource(value: string | null | undefined): ExamSource {
  return value === 'pruefungstraining' ? 'pruefungstraining' : 'petra';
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
    <div className="inline-flex items-center gap-2">
      <label htmlFor={id} className="text-xs font-medium text-slate-500">
        {isEn ? 'Series' : 'Reihe'}
      </label>
      <div className="relative inline-flex items-center">
        <select
          id={id}
          name="examSource"
          value={value}
          onChange={(e) => onChange(e.target.value as ExamSource)}
          className="telc-level-select min-h-9 cursor-pointer rounded-full border border-slate-900/15 bg-white py-1.5 pr-8 pl-3.5 text-base font-semibold text-slate-900 shadow-2xs transition-colors hover:border-slate-900/30 sm:text-xs"
        >
          {EXAM_SOURCES.map((src) => (
            <option key={src.id} value={src.id}>
              {src.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-slate-500"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
