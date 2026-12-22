import type { CefrLevel } from '@/components/CefrLevelSelect';
import type { ExamMode } from '@/types/exam';

export type VocabQuestionCategory =
  | 'daily_everyday'
  | 'meaning_match'
  | 'verb_preposition'
  | 'petra_book'
  | 'extreme_important';

export interface VocabOption {
  id: 'a' | 'b' | 'c' | 'd';
  text: string;
  /** Why this option is wrong or what German/English trap it represents (used in post-test explanation). */
  whyNoteEn: string;
  whyNoteDe: string;
}

export interface VocabMultiMeaningEntry {
  meaningEn: string;
  meaningDe: string;
  exampleDe: string;
}

export interface VocabQuestion {
  id: string;
  itemNumber: number;
  category: VocabQuestionCategory;
  targetTerm: string;
  partOfSpeechDe: string;
  partOfSpeechEn: string;
  promptDe: string;
  promptEn: string;
  contextSentenceDe: string;
  contextTranslationEn: string;
  options: [VocabOption, VocabOption, VocabOption, VocabOption];
  correctOption: 'a' | 'b' | 'c' | 'd';
  shortSolutionDe: string;
  shortSolutionEn: string;
  ruleOrTipDe: string;
  ruleOrTipEn: string;
  /** Contrast or false-friend comparison pairs shown in post-test review. */
  allMeanings?: VocabMultiMeaningEntry[];
}

export interface VocabTestDefinition {
  id: string;
  orderNumber: number;
  cefrLevel: CefrLevel;
  testType: VocabQuestionCategory;
  titleDe: string;
  titleEn: string;
  themeDe: string;
  themeEn: string;
  descriptionDe: string;
  descriptionEn: string;
  recommendedMinutes: number;
  passThreshold: number;
  questions: VocabQuestion[];
}

export type VocabAttemptStatus = 'in_progress' | 'submitted';

export interface VocabCategoryScore {
  correct: number;
  total: number;
}

export interface VocabAttemptRecord {
  id: string;
  userId: string;
  testId: string;
  testTitleDe: string;
  testTitleEn: string;
  cefrLevel: CefrLevel;
  mode: ExamMode;
  status: VocabAttemptStatus;
  startedAt: string;
  submittedAt: string | null;
  answers: Record<string, string>;
  flaggedQuestionIds: string[];
  scorePoints: number | null;
  maxPoints: number;
  passThreshold: number;
  passed: boolean | null;
  categoryBreakdown?: Partial<Record<VocabQuestionCategory, VocabCategoryScore>>;
}
