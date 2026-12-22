'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, Flag, Lock, Pause, Play, Save, Volume2 } from 'lucide-react';
import type { ExamCategory, ExamMode, ExamModuleId, ExamPartId } from '@/types/exam';
import { getModuleDurationMinutes } from '@/lib/exam-categories';

interface HeaderAudioProps {
  audioUrl: string;
  maxPlaysStrict: number;
  playsUsed: number;
  mode: ExamMode;
  partKey: 'hv1' | 'hv2' | 'hv3';
  onIncrementPlayCount: (partId: 'hv1' | 'hv2' | 'hv3') => void;
}

interface ExamHeaderBarProps {
  examLevel?: string;
  examCategory?: ExamCategory;
  allowedParts?: ExamPartId[];
  currentModule: ExamModuleId;
  activePart: ExamPartId;
  remainingSeconds: number;
  saveStatus: 'saved' | 'saving' | 'error';
  partCompletion: Record<ExamPartId, { answered: number; total: number }>;
  partMaxPoints?: Record<ExamPartId, number>;
  headerAudio?: HeaderAudioProps;
  onSelectPart: (part: ExamPartId) => void;
  onManualSave: () => void;
  onRequestSubmit: () => void;
}

export function formatExamTime(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

interface PartTileDef {
  id: ExamPartId;
  line1: string;
  line2: string;
  points: string;
  breadcrumb: string;
}

const MODULE_TILES: Record<ExamModuleId, PartTileDef[]> = {
  reading_language: [
    {
      id: 'lv1',
      line1: 'Leseverstehen',
      line2: 'Teil 1',
      points: '(25 Punkte )',
      breadcrumb: 'Leseverstehen, TEIL 1',
    },
    {
      id: 'lv2',
      line1: 'Leseverstehen',
      line2: 'Teil 2',
      points: '(25 Punkte )',
      breadcrumb: 'Leseverstehen, TEIL 2',
    },
    {
      id: 'lv3',
      line1: 'Leseverstehen',
      line2: 'Teil 3',
      points: '(25 Punkte )',
      breadcrumb: 'Leseverstehen, TEIL 3',
    },
    {
      id: 'sb1',
      line1: 'Sprachbausteine',
      line2: 'Teil 1',
      points: '(15 Punkte )',
      breadcrumb: 'Sprachbausteine, TEIL 1',
    },
    {
      id: 'sb2',
      line1: 'Sprachbausteine',
      line2: 'Teil 2',
      points: '(15 Punkte )',
      breadcrumb: 'Sprachbausteine, TEIL 2',
    },
  ],
  listening: [
    {
      id: 'hv1',
      line1: 'Hörverstehen',
      line2: 'Teil 1',
      points: '(25 Punkte )',
      breadcrumb: 'Hörverstehen, TEIL 1',
    },
    {
      id: 'hv2',
      line1: 'Hörverstehen',
      line2: 'Teil 2',
      points: '(25 Punkte )',
      breadcrumb: 'Hörverstehen, TEIL 2',
    },
    {
      id: 'hv3',
      line1: 'Hörverstehen',
      line2: 'Teil 3',
      points: '(25 Punkte )',
      breadcrumb: 'Hörverstehen, TEIL 3',
    },
  ],
  writing: [
    {
      id: 'sa',
      line1: 'Schreiben',
      line2: 'Teil 1',
      points: '(45 Punkte )',
      breadcrumb: 'Schreiben, TEIL 1',
    },
  ],
};

const MODULE_TOTAL_MINUTES: Record<ExamModuleId, number> = {
  reading_language: 90,
  listening: 30,
  writing: 30,
};

function HeaderPillAudioPlayer({
  audioUrl,
  maxPlaysStrict,
  playsUsed,
  mode,
  partKey,
  onIncrementPlayCount,
}: HeaderAudioProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.95);
  const [counted, setCounted] = useState(false);
  const [audioError, setAudioError] = useState(false);

  const strictLockedOut =
    mode === 'strict' && playsUsed >= maxPlaysStrict && !isPlaying;

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      if (mode === 'strict') return;
      audio.pause();
      setIsPlaying(false);
      return;
    }

    if (mode === 'strict' && playsUsed >= maxPlaysStrict) return;

    if (audioError) {
      setAudioError(false);
      audio.load();
    }

    try {
      await audio.play();
      if (!counted) {
        onIncrementPlayCount(partKey);
        setCounted(true);
      }
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setAudioError(true);
    }
  };

  const progressPct =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      className="flex h-[42px] items-center gap-2.5 rounded-full border border-[#8E99A8] bg-white px-3.5 text-slate-900 shadow-sm"
      aria-label="Hörverstehen Audio-Player"
    >
      <audio
        ref={audioRef}
        src={audioUrl}
        preload="metadata"
        onLoadedMetadata={(e) => {
          setAudioError(false);
          setDuration(e.currentTarget.duration || 0);
        }}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        onError={() => {
          setIsPlaying(false);
          setAudioError(true);
        }}
        onEnded={() => {
          setIsPlaying(false);
          setCounted(false);
        }}
      />

      <button
        type="button"
        onClick={handleToggle}
        disabled={strictLockedOut || (mode === 'strict' && isPlaying)}
        title={
          audioError
            ? 'Audio konnte nicht geladen werden – erneut versuchen'
            : strictLockedOut
              ? `Wiedergabe abgeschlossen (${playsUsed}/${maxPlaysStrict})`
              : isPlaying
                ? 'Wiedergabe läuft'
                : 'Audio abspielen'
        }
        className={`inline-flex h-6 w-6 items-center justify-center rounded-full transition-colors ${
          strictLockedOut
            ? 'cursor-not-allowed text-slate-400'
            : audioError
              ? 'text-[#CE1329] hover:bg-red-50'
              : 'text-slate-900 hover:bg-slate-200'
        }`}
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
        ) : strictLockedOut ? (
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
        )}
      </button>

      <span className="font-mono text-[11px] font-semibold text-slate-800 tabular-nums">
        {formatExamTime(currentTime)} /{' '}
        {duration > 0 ? formatExamTime(duration) : '--:--'}
      </span>

      {mode === 'practice' ? (
        <input
          type="range"
          aria-label="Audioposition"
          min={0}
          max={duration || 100}
          step={0.5}
          value={currentTime}
          onChange={(e) => {
            const next = Number(e.target.value);
            setCurrentTime(next);
            if (audioRef.current) audioRef.current.currentTime = next;
          }}
          className="h-1 w-14 accent-slate-800"
        />
      ) : (
        <div className="h-1 w-14 overflow-hidden rounded-full bg-slate-300">
          <div
            className="h-full bg-slate-800 transition-all"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      )}

      <div className="flex items-center">
        <Volume2 className="h-4 w-4 text-slate-800" aria-hidden="true" />
        <input
          type="range"
          aria-label="Lautstärke"
          min={0}
          max={1}
          step={0.1}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="ml-1 w-10 accent-slate-800"
        />
      </div>
    </div>
  );
}

export function ExamHeaderBar({
  examLevel = 'B1',
  examCategory = 'mock',
  allowedParts,
  currentModule,
  activePart,
  remainingSeconds,
  saveStatus,
  partCompletion,
  partMaxPoints,
  headerAudio,
  onSelectPart,
  onManualSave,
  onRequestSubmit,
}: ExamHeaderBarProps) {
  const rawTiles = MODULE_TILES[currentModule];
  const tiles = allowedParts
    ? rawTiles.filter((t) => allowedParts.includes(t.id))
    : rawTiles;
  const activeTile = tiles.find((t) => t.id === activePart) ?? tiles[0];
  const isCritical = remainingSeconds <= 180;
  const displayMinutes =
    getModuleDurationMinutes(examCategory, currentModule) ||
    MODULE_TOTAL_MINUTES[currentModule];

  return (
    <header className="shrink-0 select-none border-b border-[#0B1D3E] bg-[#0D2754]">
      {/* Main Top TELC Navy Header */}
      <div className="border-b border-[#071530] bg-gradient-to-b from-[#0A1F44] to-[#0D2754] py-2 text-white">
        <div className="flex w-full flex-wrap items-center justify-between gap-3 px-4 sm:px-7">
          {/* Left: Iconic Red telc Square + (optional Audio Pill in Listening) + Part Tiles */}
          <div className="flex flex-wrap items-center gap-4">
            {/* telc LANGUAGE TESTS red block */}
            <div
              className="flex h-[68px] w-[72px] shrink-0 flex-col justify-between border border-[#A00D1E] bg-[#CE1329] p-1.5 shadow-sm"
              aria-label="telc Language Tests"
            >
              <div className="flex items-start justify-start pt-0.5">
                <span className="mr-0.5 mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-white/90" />
                <span className="text-[24px] font-extrabold leading-none tracking-tight text-white">
                  telc
                </span>
              </div>
              <div className="text-[6.5px] font-bold tracking-[0.09em] text-white/95 uppercase">
                LANGUAGE TESTS
              </div>
            </div>

            {/* White Pill Audio Player in Hörverstehen */}
            {currentModule === 'listening' && headerAudio && (
              <HeaderPillAudioPlayer key={headerAudio.partKey} {...headerAudio} />
            )}

            {/* Square Part Selector Tiles */}
            <nav
              role="tablist"
              aria-label="Prüfungsteile"
              className="flex flex-wrap items-center gap-2.5"
            >
              {tiles.map((tile) => {
                const isSelected = activePart === tile.id;
                const comp = partCompletion[tile.id];
                const isComplete =
                  comp && comp.total > 0 && comp.answered === comp.total;
                const hasAny = comp && comp.answered > 0;

                return (
                  <button
                    key={tile.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectPart(tile.id)}
                    className={`relative flex h-[64px] w-[96px] flex-col items-center justify-center rounded-[5px] border px-1.5 text-center transition-all ${
                      isSelected
                        ? 'border-[#D1D5DB] bg-white text-[#111827] shadow-[0_2px_4px_rgba(0,0,0,0.35)]'
                        : 'border-[#5F6978] bg-[#949CA9] text-[#111827] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] hover:bg-[#A6AEBA]'
                    }`}
                  >
                    <span className="text-[10.5px] font-bold leading-tight">
                      {tile.line1}
                    </span>
                    <span className="text-[11px] font-bold leading-tight">
                      {tile.line2}
                    </span>
                    <span className="mt-0.5 text-[10px] font-semibold leading-tight text-slate-800">
                      {partMaxPoints
                        ? `(${partMaxPoints[tile.id]} Punkte )`
                        : tile.points}
                    </span>

                    {(isComplete || hasAny) && (
                      <span
                        title={`${comp.answered}/${comp.total} bearbeitet`}
                        className={`absolute bottom-1 right-1 inline-flex h-4 w-4 items-center justify-center rounded-full border shadow-2xs ${
                          isComplete
                            ? 'border-[#94A3B8] bg-white text-[#2EA043]'
                            : 'border-[#94A3B8] bg-white text-[#64748B]'
                        }`}
                      >
                        <Check
                          className="h-3 w-3 stroke-[3]"
                          aria-hidden="true"
                        />
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right: Level, Timers & Glossy Blue ABGABE / SPEICHERN */}
          <div className="ml-auto flex items-center gap-4">
            <div className="space-y-0.5 text-left text-xs leading-snug">
              <div className="font-bold text-white">Deutsch - {examLevel}</div>
              <div className="text-[11px] font-semibold text-slate-200">
                Verbleibende Zeit: {displayMinutes} Min
              </div>
              <div
                className={`font-mono text-xs font-bold tabular-nums ${
                  isCritical ? 'animate-pulse text-red-300' : 'text-white'
                }`}
              >
                Restzeit: {formatExamTime(remainingSeconds)}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                onClick={onRequestSubmit}
                className="inline-flex h-7 w-[112px] items-center justify-center gap-1.5 rounded border border-[#6BA8FA] bg-gradient-to-b from-[#2B82F6] to-[#1158C7] px-2.5 text-[11px] font-extrabold tracking-wide text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_1px_2px_rgba(0,0,0,0.4)] hover:brightness-110"
              >
                <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>ABGABE</span>
              </button>
              <button
                type="button"
                onClick={onManualSave}
                className="inline-flex h-7 w-[112px] items-center justify-center gap-1.5 rounded border border-[#5B8FD6] bg-gradient-to-b from-[#245EB8] to-[#133D84] px-2.5 text-[11px] font-extrabold tracking-wide text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_1px_2px_rgba(0,0,0,0.4)] hover:brightness-110"
              >
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{saveStatus === 'saving' ? 'SPEICHERT…' : 'SPEICHERN'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-Header Ribbon (#1B3B71) — Strictly breadcrumb text only */}
      <div className="border-t border-white/15 bg-[#1B3B71] py-1.5 text-white">
        <div className="w-full px-4 sm:px-7">
          <h1 className="text-[14px] font-bold tracking-wide text-white">
            {activeTile.breadcrumb}
          </h1>
        </div>
      </div>
    </header>
  );
}
