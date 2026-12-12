'use client';

import React from 'react';
import { ChevronDown } from 'lucide-react';

export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface CefrLevelMeta {
  level: CefrLevel;
  telcSubtitleDe: string;
  telcSubtitleEn: string;
  goetheSubtitleDe: string;
  goetheSubtitleEn: string;
}

export const CEFR_LEVELS: CefrLevelMeta[] = [
  {
    level: 'A1',
    telcSubtitleDe: 'telc Deutsch A1 · Start Deutsch 1 — demnächst verfügbar.',
    telcSubtitleEn: 'telc Deutsch A1 · Beginner exams — coming soon.',
    goetheSubtitleDe: 'Goethe-Zertifikat A1 · Start Deutsch 1 — demnächst verfügbar.',
    goetheSubtitleEn: 'Goethe-Zertifikat A1 · Beginner exams — coming soon.',
  },
  {
    level: 'A2',
    telcSubtitleDe: 'telc Deutsch A2 · Grundstufe 2 — demnächst verfügbar.',
    telcSubtitleEn: 'telc Deutsch A2 · Elementary exams — coming soon.',
    goetheSubtitleDe: 'Goethe-Zertifikat A2 · Grundstufe 2 — demnächst verfügbar.',
    goetheSubtitleEn: 'Goethe-Zertifikat A2 · Elementary exams — coming soon.',
  },
  {
    level: 'B1',
    telcSubtitleDe:
      'Wählen Sie eine Kategorie, um die zugehörige Testübersicht zu öffnen.',
    telcSubtitleEn:
      'Select a practice category to open its dedicated test directory.',
    goetheSubtitleDe:
      'Vier einzeln ablegbare Module · Bestehensgrenze je Modul 60 / 100 Punkte.',
    goetheSubtitleEn:
      'Four independent modules · Pass mark 60 / 100 points per module.',
  },
  {
    level: 'B2',
    telcSubtitleDe: 'telc Deutsch B2 · Beruf & Allgemein — demnächst verfügbar.',
    telcSubtitleEn: 'telc Deutsch B2 · Upper-intermediate exams — coming soon.',
    goetheSubtitleDe: 'Goethe-Zertifikat B2 · Mittelstufe — demnächst verfügbar.',
    goetheSubtitleEn: 'Goethe-Zertifikat B2 · Upper-intermediate exams — coming soon.',
  },
  {
    level: 'C1',
    telcSubtitleDe: 'telc Deutsch C1 · Hochschule & Allgemein — demnächst verfügbar.',
    telcSubtitleEn: 'telc Deutsch C1 · Advanced exams — coming soon.',
    goetheSubtitleDe: 'Goethe-Zertifikat C1 · Oberstufe — demnächst verfügbar.',
    goetheSubtitleEn: 'Goethe-Zertifikat C1 · Advanced exams — coming soon.',
  },
  {
    level: 'C2',
    telcSubtitleDe: 'telc Deutsch C2 · Oberstufe — demnächst verfügbar.',
    telcSubtitleEn: 'telc Deutsch C2 · Mastery exams — coming soon.',
    goetheSubtitleDe: 'Goethe-Zertifikat C2 · GDS — demnächst verfügbar.',
    goetheSubtitleEn: 'Goethe-Zertifikat C2 · Mastery exams — coming soon.',
  },
];

export function getCefrLevelMeta(level: CefrLevel): CefrLevelMeta {
  return (
    CEFR_LEVELS.find((item) => item.level === level) ?? CEFR_LEVELS[2]
  );
}

interface CefrLevelSelectProps {
  id: string;
  value: CefrLevel;
  onChange: (next: CefrLevel) => void;
  availableLevels: readonly CefrLevel[];
  isEn: boolean;
}

export function CefrLevelSelect({
  id,
  value,
  onChange,
  availableLevels,
  isEn,
}: CefrLevelSelectProps) {
  const comingLabel = isEn ? 'Coming soon' : 'Demnächst';

  return (
    <div className="inline-flex h-9 items-center rounded-full border border-slate-900/12 bg-white pl-3 pr-0.5 shadow-2xs transition-colors hover:border-slate-900/25 focus-within:border-slate-900/30">
      <label
        htmlFor={id}
        className="mr-2 select-none text-[11px] font-medium tracking-wide text-slate-400"
      >
        {isEn ? 'Level' : 'Niveau'}
      </label>
      <span className="h-3.5 w-px bg-slate-200" aria-hidden="true" />
      <div className="relative inline-flex h-full items-center">
        <select
          id={id}
          name="examLevel"
          value={value}
          onChange={(e) => onChange(e.target.value as CefrLevel)}
          className="telc-level-select h-full cursor-pointer rounded-r-full pr-7 pl-2.5 text-base font-semibold text-slate-900 sm:text-xs"
        >
          {CEFR_LEVELS.map((item) => {
            const isAvailable = availableLevels.includes(item.level);
            return (
              <option key={item.level} value={item.level}>
                {isAvailable ? item.level : `${item.level} — ${comingLabel}`}
              </option>
            );
          })}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
