'use client';

import React, { useState } from 'react';
import { Heart, Monitor } from 'lucide-react';
import type { SafeUser } from '@/types/exam';

interface QuestionNavigatorFooterProps {
  user: SafeUser;
  saveStatus: 'saved' | 'saving' | 'error';
  statusMessage: string;
}

const GERMAN_CHARS = ['ä', 'ö', 'ü', 'Ä', 'Ö', 'Ü', 'ß', '„', '“', '–', '€'];

export function QuestionNavigatorFooter({
  user,
  saveStatus,
  statusMessage,
}: QuestionNavigatorFooterProps) {
  const [showChars, setShowChars] = useState(false);
  const [copiedChar, setCopiedChar] = useState('');

  const handleCharClick = async (ch: string) => {
    const active = document.activeElement;
    if (
      active instanceof HTMLTextAreaElement ||
      active instanceof HTMLInputElement
    ) {
      const start = active.selectionStart ?? active.value.length;
      const end = active.selectionEnd ?? active.value.length;
      const next =
        active.value.slice(0, start) + ch + active.value.slice(end);
      const setter = Object.getOwnPropertyDescriptor(
        Object.getPrototypeOf(active),
        'value'
      )?.set;
      setter?.call(active, next);
      active.dispatchEvent(new Event('input', { bubbles: true }));
      requestAnimationFrame(() => {
        active.focus();
        active.setSelectionRange(start + ch.length, start + ch.length);
      });
      setCopiedChar(`Eingefügt: ${ch}`);
      return;
    }

    try {
      await navigator.clipboard.writeText(ch);
      setCopiedChar(`Kopiert: ${ch}`);
    } catch {
      setCopiedChar(ch);
    }
  };

  const displayedMessage =
    copiedChar ||
    statusMessage ||
    (saveStatus === 'saving'
      ? 'Speichere…'
      : saveStatus === 'error'
        ? 'Speicherfehler'
        : '');

  return (
    <footer className="relative shrink-0 select-none border-t border-[#1D355E] bg-[#0A1E44] py-1.5 text-white">
      {showChars && (
        <div
          role="dialog"
          aria-label="Sonderzeichen"
          className="absolute bottom-10 left-36 z-40 rounded border-2 border-[#7E8696] bg-white p-2 text-slate-900 shadow-lg"
        >
          <div className="mb-1 flex items-center justify-between gap-4 text-[11px] font-bold text-slate-700">
            <span>Deutsche Sonderzeichen</span>
            <button
              type="button"
              onClick={() => setShowChars(false)}
              className="rounded border border-slate-300 px-1.5 py-0.5 text-slate-600 hover:bg-slate-100"
            >
              ✕
            </button>
          </div>
          <div className="flex flex-wrap gap-1">
            {GERMAN_CHARS.map((ch) => (
              <button
                key={ch}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => void handleCharClick(ch)}
                className="inline-flex h-8 min-w-[2rem] items-center justify-center rounded border border-[#757CD6] bg-[#B6BAF8] px-2 text-sm font-bold text-slate-900 hover:bg-[#9FA5F4]"
              >
                {ch}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex w-full items-center justify-between gap-3 px-4 sm:px-7">
        {/* Left: Candidate Name + Blue CHARACTERS button */}
        <div className="flex items-center gap-6">
          <span className="text-xs font-extrabold tracking-wide text-white uppercase">
            {user.name}
          </span>
          <button
            type="button"
            onClick={() => {
              setShowChars((s) => !s);
              setCopiedChar('');
            }}
            className="rounded border border-[#6BA8FA] bg-gradient-to-b from-[#2B82F6] to-[#1158C7] px-3 py-0.5 text-[11px] font-extrabold tracking-wide text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] hover:brightness-110"
          >
            CHARACTERS
          </button>
        </div>

        {/* Center-Right: Meldung: [ white status box ] */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-200">Meldung:</span>
          <div
            aria-live="polite"
            className="h-5 min-w-[180px] max-w-[260px] truncate border border-[#8E96A4] bg-white px-2 text-[11px] leading-5 font-medium text-slate-800 sm:w-[230px]"
          >
            {displayedMessage}
          </div>
        </div>

        {/* Far Right: Heart + Monitor icon */}
        <div className="flex items-center gap-2">
          <Heart
            className="h-3.5 w-3.5 fill-[#CE1329] text-[#CE1329]"
            aria-hidden="true"
          />
          <Monitor className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
}
