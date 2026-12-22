'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type {
  AttemptRecord,
  ExamModuleId,
  ExamPartId,
  ExamRecord,
  HighlightSpan,
  ModuleTimers,
  SafeUser,
} from '@/types/exam';
import {
  applyExamAnswerSelection,
  countWords,
  getExamPartMaxPoints,
} from '@/lib/scoring';
import { getCategorySpec } from '@/lib/exam-categories';
import { enterFullscreenSafe, exitFullscreenSafe } from '@/lib/fullscreen';
import { useClerkAppUser } from '@/lib/clerk-user';
import { syncAttemptMarkToClerk } from '@/lib/clerk-marks-sync';
import {
  getLocalAttemptById,
  saveLocalAttemptProgress,
  submitLocalAttempt,
} from '@/lib/local-attempts';
import { ExamHeaderBar } from './ExamHeaderBar';
import { type HighlighterTool } from './HighlightableText';
import { ReadingLanguageWorkspace } from './ReadingLanguageWorkspace';
import { ListeningWorkspace } from './ListeningWorkspace';
import { WritingWorkspace } from './WritingWorkspace';
import { QuestionNavigatorFooter } from './QuestionNavigatorFooter';

interface TelcExamShellProps {
  exam: ExamRecord;
  initialAttempt: AttemptRecord;
  user: SafeUser;
}

const PART_FIRST_ITEM: Record<ExamPartId, number> = {
  lv1: 1,
  lv2: 6,
  lv3: 11,
  sb1: 21,
  sb2: 31,
  hv1: 41,
  hv2: 46,
  hv3: 56,
  sa: 0,
};

function partForItem(item: number): ExamPartId {
  if (item <= 5) return 'lv1';
  if (item <= 10) return 'lv2';
  if (item <= 20) return 'lv3';
  if (item <= 30) return 'sb1';
  if (item <= 40) return 'sb2';
  if (item <= 45) return 'hv1';
  if (item <= 55) return 'hv2';
  return 'hv3';
}

type OverlayMode =
  | 'none'
  | 'confirm_submit'
  | 'post_module'
  | 'post_submit';

export function TelcExamShell({
  exam,
  initialAttempt,
  user,
}: TelcExamShellProps) {
  const router = useRouter();
  const { clerkUser } = useClerkAppUser();
  const { content } = exam;
  const categorySpec = useMemo(
    () => getCategorySpec(exam.category),
    [exam.category]
  );

  const initialModuleResolved: ExamModuleId = categorySpec.modules.includes(
    initialAttempt.currentModule
  )
    ? initialAttempt.currentModule
    : categorySpec.initialModule;

  const initialPartResolved: ExamPartId =
    initialModuleResolved === 'listening'
      ? 'hv1'
      : initialModuleResolved === 'writing'
        ? 'sa'
        : categorySpec.initialPart;

  const [currentModule, setCurrentModule] = useState<ExamModuleId>(
    initialModuleResolved
  );
  const [activePart, setActivePart] = useState<ExamPartId>(initialPartResolved);
  const [activeItem, setActiveItem] = useState<number>(
    PART_FIRST_ITEM[initialPartResolved]
  );

  const [moduleTimers, setModuleTimers] = useState<ModuleTimers>(
    initialAttempt.moduleTimers
  );
  const [answers, setAnswers] = useState<Record<string, string>>(
    initialAttempt.answers
  );
  const [flagged, setFlagged] = useState<number[]>(initialAttempt.flagged);
  const [strikethroughs, setStrikethroughs] = useState<Record<string, string[]>>(
    initialAttempt.strikethroughs
  );
  const [highlights, setHighlights] = useState<HighlightSpan[]>(
    initialAttempt.highlights
  );
  const [writingText, setWritingText] = useState<string>(
    initialAttempt.writingText
  );
  const [audioPlayCounts, setAudioPlayCounts] = useState<Record<string, number>>(
    initialAttempt.audioPlayCounts
  );

  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'error'>('saved');
  const [statusMessage, setStatusMessage] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [overlayMode, setOverlayMode] = useState<OverlayMode>('none');
  const didMountRef = useRef(false);
  const draftStorageKey = `telc_attempt_draft_${initialAttempt.id}`;

  const activeHighlighter: HighlighterTool = 'off';

  const latestStateRef = useRef({
    currentModule,
    moduleTimers,
    answers,
    flagged,
    strikethroughs,
    highlights,
    notesText: initialAttempt.notesText,
    writingText,
    audioPlayCounts,
  });

  useEffect(() => {
    latestStateRef.current = {
      currentModule,
      moduleTimers,
      answers,
      flagged,
      strikethroughs,
      highlights,
      notesText: initialAttempt.notesText,
      writingText,
      audioPlayCounts,
    };
  }, [
    currentModule,
    moduleTimers,
    answers,
    flagged,
    strikethroughs,
    highlights,
    initialAttempt.notesText,
    writingText,
    audioPlayCounts,
  ]);

  const saveLocalDraft = useCallback(() => {
    try {
      window.localStorage.setItem(
        draftStorageKey,
        JSON.stringify({
          ...latestStateRef.current,
          savedAt: Date.now(),
        })
      );
    } catch {
      // Ignore storage quota / privacy restrictions
    }
  }, [draftStorageKey]);

  // Restore unsaved offline draft after hydration if newer than server record
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = window.localStorage.getItem(draftStorageKey);
        if (!raw) return;
        const parsed = JSON.parse(raw) as {
          savedAt?: number;
          currentModule?: ExamModuleId;
          moduleTimers?: ModuleTimers;
          answers?: Record<string, string>;
          flagged?: number[];
          strikethroughs?: Record<string, string[]>;
          highlights?: HighlightSpan[];
          writingText?: string;
          audioPlayCounts?: Record<string, number>;
        };
        const serverTs = new Date(initialAttempt.updatedAt).getTime();
        if (!parsed.savedAt || parsed.savedAt <= serverTs) return;
        if (parsed.answers) setAnswers(parsed.answers);
        if (parsed.flagged) setFlagged(parsed.flagged);
        if (parsed.strikethroughs) setStrikethroughs(parsed.strikethroughs);
        if (parsed.highlights) setHighlights(parsed.highlights);
        if (typeof parsed.writingText === 'string') {
          setWritingText(parsed.writingText);
        }
        if (parsed.audioPlayCounts) setAudioPlayCounts(parsed.audioPlayCounts);
        if (parsed.moduleTimers) setModuleTimers(parsed.moduleTimers);
        if (
          parsed.currentModule &&
          categorySpec.modules.includes(parsed.currentModule)
        ) {
          setCurrentModule(parsed.currentModule);
        }
        setStatusMessage('Lokale Sicherung wiederhergestellt');
      } catch {
        // Ignore malformed draft
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [categorySpec.modules, draftStorageKey, initialAttempt.updatedAt]);

  const persistProgress = useCallback(
    async (action: 'save' | 'submit' = 'save') => {
      saveLocalDraft();
      setSaveStatus('saving');
      if (action === 'submit') setSubmitError('');

      const saved = saveLocalAttemptProgress(
        initialAttempt.id,
        latestStateRef.current
      );
      if (saved.error) {
        setSaveStatus('error');
        if (action === 'submit') {
          setSubmitError(saved.error);
        }
        return false;
      }

      if (action === 'submit') {
        const submitted = submitLocalAttempt(initialAttempt.id, exam);
        if (submitted.error || !submitted.attempt) {
          setSaveStatus('error');
          setSubmitError(submitted.error ?? 'Übermittlung fehlgeschlagen.');
          return false;
        }
        void syncAttemptMarkToClerk(clerkUser, submitted.attempt);
        try {
          window.localStorage.removeItem(draftStorageKey);
        } catch {
          // Ignore
        }
      }

      setSaveStatus('saved');
      return true;
    },
    [clerkUser, draftStorageKey, exam, initialAttempt.id, saveLocalDraft]
  );

  // Flush local progress if the tab is hidden or closing
  useEffect(() => {
    const flushLocal = () => {
      saveLocalDraft();
      saveLocalAttemptProgress(initialAttempt.id, latestStateRef.current);
    };
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushLocal();
      }
    };
    window.addEventListener('pagehide', flushLocal);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.removeEventListener('pagehide', flushLocal);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [initialAttempt.id, saveLocalDraft]);

  // Debounced auto-save (skip redundant initial mount call)
  useEffect(() => {
    saveLocalDraft();
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    const timer = setTimeout(() => {
      void persistProgress('save');
    }, 400);
    return () => clearTimeout(timer);
  }, [
    answers,
    flagged,
    strikethroughs,
    highlights,
    writingText,
    audioPlayCounts,
    currentModule,
    persistProgress,
    saveLocalDraft,
  ]);

  // Periodic timer & progress checkpoint every 5s
  useEffect(() => {
    const checkpoint = setInterval(() => {
      void persistProgress('save');
    }, 5000);
    return () => clearInterval(checkpoint);
  }, [persistProgress]);

  const handleFinalizeSubmit = useCallback(async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmitError('');
    const ok = await persistProgress('submit');
    if (ok) {
      setOverlayMode('post_submit');
      await exitFullscreenSafe();
    } else {
      setOverlayMode('confirm_submit');
      setIsSubmitting(false);
    }
  }, [isSubmitting, persistProgress]);

  const sb2ItemNumbers = useMemo(
    () => content.sb2.items.map((g) => g.itemNumber),
    [content.sb2.items]
  );

  // Prevent resuming an already-ended attempt via browser back/forward cache or router cache
  useEffect(() => {
    const verifyNotEnded = () => {
      const current = getLocalAttemptById(initialAttempt.id);
      if (current?.status === 'submitted' && overlayMode !== 'post_submit') {
        router.replace(`/results/${initialAttempt.id}`);
      }
    };
    const timer = window.setTimeout(verifyNotEnded, 0);
    window.addEventListener('pageshow', verifyNotEnded);
    window.addEventListener('popstate', verifyNotEnded);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pageshow', verifyNotEnded);
      window.removeEventListener('popstate', verifyNotEnded);
    };
  }, [initialAttempt.id, overlayMode, router]);

  useEffect(() => {
    if (overlayMode === 'post_submit') {
      void exitFullscreenSafe();
    }
  }, [overlayMode]);

  useEffect(() => {
    if (typeof navigator === 'undefined') return;
    const navWithActivation = navigator as Navigator & {
      userActivation?: { isActive: boolean };
    };
    if (navWithActivation.userActivation?.isActive) {
      void enterFullscreenSafe();
    }
  }, []);

  const handleSelectPart = (part: ExamPartId) => {
    if (!categorySpec.parts.includes(part)) return;
    setActivePart(part);
    if (part !== 'sa') {
      setActiveItem(PART_FIRST_ITEM[part]);
    }
  };

  const handleSelectItem = (itemNum: number) => {
    setActiveItem(itemNum);
    setActivePart(partForItem(itemNum));
  };

  const switchToModule = useCallback(
    (target: ExamModuleId) => {
      setCurrentModule(target);
      if (target === 'reading_language') {
        const firstReadingPart = categorySpec.parts.includes('lv1')
          ? 'lv1'
          : 'sb1';
        setActivePart(firstReadingPart);
        setActiveItem(PART_FIRST_ITEM[firstReadingPart]);
      } else if (target === 'listening') {
        setActivePart('hv1');
        setActiveItem(41);
      } else {
        setActivePart('sa');
        setActiveItem(0);
      }
    },
    [categorySpec.parts]
  );

  // 1-second module countdown
  useEffect(() => {
    if (overlayMode === 'post_submit' || overlayMode === 'post_module') return;
    const interval = setInterval(() => {
      setModuleTimers((prev) => {
        const currentVal = prev[currentModule];
        if (currentVal <= 1) {
          const modIdx = categorySpec.modules.indexOf(currentModule);
          if (modIdx >= 0 && modIdx < categorySpec.modules.length - 1) {
            const nextMod = categorySpec.modules[modIdx + 1];
            switchToModule(nextMod);
            return { ...prev, [currentModule]: 0 };
          }
          void handleFinalizeSubmit();
          return { ...prev, [currentModule]: 0 };
        }
        return { ...prev, [currentModule]: currentVal - 1 };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [categorySpec.modules, currentModule, handleFinalizeSubmit, overlayMode, switchToModule]);

  const partCompletion = useMemo(() => {
    const countRange = (nums: number[]) => ({
      answered: nums.filter((n) => Boolean(answers[String(n)])).length,
      total: nums.length,
    });
    return {
      lv1: countRange(content.lv1.items.map((i) => i.itemNumber)),
      lv2: countRange(content.lv2.items.map((i) => i.itemNumber)),
      lv3: countRange(content.lv3.items.map((i) => i.itemNumber)),
      sb1: countRange(content.sb1.items.map((i) => i.itemNumber)),
      sb2: countRange(content.sb2.items.map((i) => i.itemNumber)),
      hv1: countRange(content.hv1.items.map((i) => i.itemNumber)),
      hv2: countRange(content.hv2.items.map((i) => i.itemNumber)),
      hv3: countRange(content.hv3.items.map((i) => i.itemNumber)),
      sa: {
        answered: countWords(writingText) > 0 ? 1 : 0,
        total: 1,
      },
    };
  }, [answers, content, writingText]);

  const handleConfirmAbgabe = async () => {
    const modIdx = categorySpec.modules.indexOf(currentModule);
    if (modIdx >= 0 && modIdx < categorySpec.modules.length - 1) {
      switchToModule(categorySpec.modules[modIdx + 1]);
      setOverlayMode('post_module');
      return;
    }
    await handleFinalizeSubmit();
  };

  const isLastModule =
    categorySpec.modules[categorySpec.modules.length - 1] === currentModule;

  const partMaxPoints = useMemo(() => getExamPartMaxPoints(content), [content]);

  const headerAudioProps =
    currentModule === 'listening' &&
    (activePart === 'hv1' || activePart === 'hv2' || activePart === 'hv3')
      ? {
          audioUrl: content[activePart].audioUrl,
          maxPlaysStrict: content[activePart].maxPlaysStrict,
          playsUsed: audioPlayCounts[activePart] ?? 0,
          mode: initialAttempt.mode,
          partKey: activePart,
          onIncrementPlayCount: (partId: 'hv1' | 'hv2' | 'hv3') => {
            const nextCount = (audioPlayCounts[partId] ?? 0) + 1;
            const max = content[partId].maxPlaysStrict;
            setAudioPlayCounts((prev) => ({
              ...prev,
              [partId]: nextCount,
            }));
            setStatusMessage(
              initialAttempt.mode === 'strict'
                ? `Hörtext Wiedergabe ${Math.min(nextCount, max)} von ${max}`
                : `Hörtext Wiedergabe ${nextCount}`
            );
          },
        }
      : undefined;

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-[#E3E5E9] text-slate-900">
      {overlayMode === 'none' && (
        <ExamHeaderBar
          examLevel={exam.level}
          examCategory={exam.category}
          allowedParts={categorySpec.parts}
          currentModule={currentModule}
          activePart={activePart}
          remainingSeconds={moduleTimers[currentModule]}
          saveStatus={saveStatus}
          partCompletion={partCompletion}
          partMaxPoints={partMaxPoints}
          headerAudio={headerAudioProps}
          onSelectPart={handleSelectPart}
          onManualSave={() => {
            setStatusMessage('Zwischenstand gespeichert');
            void persistProgress('save');
          }}
          onRequestSubmit={() => setOverlayMode('confirm_submit')}
        />
      )}

      <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
        {overlayMode === 'confirm_submit' && (
          <div className="flex flex-1 items-center justify-center bg-[#E3E5E9]">
            <div className="w-full border-y border-[#233A58] bg-[#325076] px-6 py-14 text-center shadow-sm">
              <h1 className="text-lg font-medium tracking-wide text-white uppercase sm:text-xl">
                {isLastModule
                  ? 'SIND SIE SICHER, DASS SIE DIE PRÜFUNG VERSENDEN WOLLEN?'
                  : 'SIND SIE SICHER, DASS SIE DIESEN UNTERTEST VERSENDEN WOLLEN?'}
              </h1>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-10">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => void handleConfirmAbgabe()}
                  className="min-w-[240px] rounded border border-[#52C65C] bg-[#8BF593] px-7 py-4 text-base font-medium tracking-wide text-slate-950 shadow-[0_1px_3px_rgba(0,0,0,0.2)] hover:bg-[#76EE80] disabled:opacity-60"
                >
                  {isSubmitting
                    ? 'WIRD VERSENDET…'
                    : isLastModule
                      ? 'PRÜFUNG VERSENDEN'
                      : 'UNTERTEST VERSENDEN'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitError('');
                    setOverlayMode('none');
                  }}
                  className="min-w-[170px] rounded border border-[#A6D9B2] bg-[#DCFCE7] px-7 py-4 text-base font-medium tracking-wide text-slate-950 shadow-[0_1px_3px_rgba(0,0,0,0.2)] hover:bg-[#C6F6D5]"
                >
                  ABBRECHEN
                </button>
              </div>
              {submitError && (
                <p
                  role="alert"
                  className="mx-auto mt-6 max-w-xl rounded border border-red-300 bg-red-950/70 px-4 py-2.5 text-xs font-semibold text-red-100"
                >
                  {submitError}
                </p>
              )}
              {initialAttempt.mode === 'practice' && !isLastModule && (
                  <div className="mt-6">
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => void handleFinalizeSubmit()}
                      className="text-xs font-semibold text-slate-200 underline hover:text-white"
                    >
                      Oder gesamte Prüfung jetzt direkt abgeben
                    </button>
                  </div>
                )}
            </div>
          </div>
        )}

        {overlayMode === 'post_module' && (
          <div className="flex flex-1 items-center justify-center bg-[#E3E5E9]">
            <div className="w-full border-y border-[#233A58] bg-[#325076] px-6 py-12 text-center shadow-sm">
              <div className="mx-auto mb-5 flex h-[68px] w-[72px] flex-col justify-between border border-[#A00D1E] bg-[#CE1329] p-1.5 text-left shadow-sm">
                <div className="flex items-start pt-0.5">
                  <span className="mr-0.5 mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-white/90" />
                  <span className="text-[24px] font-extrabold leading-none tracking-tight text-white">
                    telc
                  </span>
                </div>
                <div className="text-[6.5px] font-bold tracking-[0.09em] text-white/95 uppercase">
                  LANGUAGE TESTS
                </div>
              </div>
              <p className="text-base font-medium text-white">
                Ich danke Ihnen!
              </p>
              <p className="mt-1 text-base font-medium text-white">
                Fahren Sie jetzt mit dem nächsten Untertest fort.
              </p>
              <button
                type="button"
                onClick={() => {
                  void enterFullscreenSafe();
                  setOverlayMode('none');
                }}
                className="mt-7 rounded border border-white/30 bg-[#1B3B71] px-7 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#234886]"
              >
                Nächsten Untertest starten
              </button>
            </div>
          </div>
        )}

        {overlayMode === 'post_submit' && (
          <div className="flex flex-1 items-center justify-center bg-[#E3E5E9]">
            <div className="w-full border-y border-[#233A58] bg-[#325076] px-6 py-12 text-center shadow-sm">
              <div className="mx-auto mb-5 flex h-[68px] w-[72px] flex-col justify-between border border-[#A00D1E] bg-[#CE1329] p-1.5 text-left shadow-sm">
                <div className="flex items-start pt-0.5">
                  <span className="mr-0.5 mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-white/90" />
                  <span className="text-[24px] font-extrabold leading-none tracking-tight text-white">
                    telc
                  </span>
                </div>
                <div className="text-[6.5px] font-bold tracking-[0.09em] text-white/95 uppercase">
                  LANGUAGE TESTS
                </div>
              </div>
              <p className="text-base font-medium text-white">
                Ich danke Ihnen!
              </p>
              <p className="mt-1 text-base font-medium text-white">
                Ihre Prüfung wurde erfolgreich übermittelt.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    void exitFullscreenSafe();
                    router.push(`/results/${initialAttempt.id}`);
                  }}
                  className="rounded border border-white/30 bg-[#1B3B71] px-7 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#234886]"
                >
                  Ergebnis &amp; Lösungen ansehen
                </button>
                <button
                  type="button"
                  onClick={() => {
                    void exitFullscreenSafe();
                    router.push(`/telc/${exam.category}`);
                  }}
                  className="rounded border border-white/30 bg-[#142D57] px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#1B3B71]"
                >
                  Zurück zu den telc Tests
                </button>
              </div>
            </div>
          </div>
        )}

        {overlayMode === 'none' &&
          currentModule === 'reading_language' &&
          (activePart === 'lv1' ||
            activePart === 'lv2' ||
            activePart === 'lv3' ||
            activePart === 'sb1' ||
            activePart === 'sb2') && (
            <ReadingLanguageWorkspace
              content={content}
              activePart={activePart}
              activeItem={activeItem}
              answers={answers}
              flagged={flagged}
              strikethroughs={strikethroughs}
              highlights={highlights}
              activeHighlighter={activeHighlighter}
              fontSizeScale={0}
              onSelectItem={handleSelectItem}
              onSelectAnswer={(num, opt) => {
                const group = sb2ItemNumbers.includes(num)
                  ? sb2ItemNumbers
                  : undefined;
                const { removedFromItems } = applyExamAnswerSelection(
                  answers,
                  num,
                  opt,
                  group
                );
                setAnswers(
                  (prev) =>
                    applyExamAnswerSelection(prev, num, opt, group).nextAnswers
                );
                if (removedFromItems.length > 0) {
                  setStatusMessage(
                    `Option aus Lücke ${removedFromItems.join(', ')} entfernt und in Lücke ${num} gesetzt`
                  );
                } else {
                  setStatusMessage('Antwort gespeichert');
                }
              }}
              onClearPartAnswers={(itemNums) => {
                setAnswers((prev) => {
                  const next = { ...prev };
                  for (const n of itemNums) delete next[String(n)];
                  return next;
                });
                setStatusMessage('Zuordnung zurückgesetzt');
              }}
              onToggleFlag={(num) =>
                setFlagged((prev) =>
                  prev.includes(num)
                    ? prev.filter((n) => n !== num)
                    : [...prev, num]
                )
              }
              onToggleStrikethrough={(num, opt) =>
                setStrikethroughs((prev) => {
                  const list = prev[String(num)] ?? [];
                  const next = list.includes(opt)
                    ? list.filter((o) => o !== opt)
                    : [...list, opt];
                  return { ...prev, [String(num)]: next };
                })
              }
              onAddHighlight={(span) =>
                setHighlights((prev) => [...prev, span])
              }
              onRemoveHighlight={(id) =>
                setHighlights((prev) => prev.filter((h) => h.id !== id))
              }
            />
          )}

        {overlayMode === 'none' &&
          currentModule === 'listening' &&
          (activePart === 'hv1' ||
            activePart === 'hv2' ||
            activePart === 'hv3') && (
            <ListeningWorkspace
              content={content}
              activePart={activePart}
              activeItem={activeItem}
              mode={initialAttempt.mode}
              answers={answers}
              fontSizeScale={0}
              onSelectItem={handleSelectItem}
              onSelectAnswer={(num, opt) => {
                const group = sb2ItemNumbers.includes(num)
                  ? sb2ItemNumbers
                  : undefined;
                const { removedFromItems } = applyExamAnswerSelection(
                  answers,
                  num,
                  opt,
                  group
                );
                setAnswers(
                  (prev) =>
                    applyExamAnswerSelection(prev, num, opt, group).nextAnswers
                );
                if (removedFromItems.length > 0) {
                  setStatusMessage(
                    `Option aus Lücke ${removedFromItems.join(', ')} entfernt und in Lücke ${num} gesetzt`
                  );
                } else {
                  setStatusMessage('Antwort gespeichert');
                }
              }}
            />
          )}

        {overlayMode === 'none' && currentModule === 'writing' && (
          <WritingWorkspace
            prompt={content.sa}
            writingText={writingText}
            highlights={highlights}
            activeHighlighter={activeHighlighter}
            fontSizeScale={0}
            onChangeWritingText={setWritingText}
            onAddHighlight={(span) => setHighlights((prev) => [...prev, span])}
            onRemoveHighlight={(id) =>
              setHighlights((prev) => prev.filter((h) => h.id !== id))
            }
          />
        )}
      </main>

      <QuestionNavigatorFooter
        user={user}
        saveStatus={saveStatus}
        statusMessage={statusMessage}
      />
    </div>
  );
}
