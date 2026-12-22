import type {
  VocabCategoryScore,
  VocabQuestion,
  VocabQuestionCategory,
  VocabTestDefinition,
} from '@/types/vocab';
import { VOCAB_DAILY_SETS } from './vocab/daily-sets';
import { VOCAB_EXTREME_SETS } from './vocab/extreme-sets';
import { VOCAB_MEANING_SETS } from './vocab/meaning-sets';
import { VOCAB_PETRA_SETS } from './vocab/petra-sets';
import { VOCAB_VERB_PREP_SETS } from './vocab/verb-prep-sets';

export const VOCAB_DAILY_TESTS: VocabTestDefinition[] = VOCAB_DAILY_SETS;
export const VOCAB_MEANING_TESTS: VocabTestDefinition[] = VOCAB_MEANING_SETS;
export const VOCAB_VERB_PREP_TESTS: VocabTestDefinition[] = VOCAB_VERB_PREP_SETS;
export const VOCAB_PETRA_TESTS: VocabTestDefinition[] = VOCAB_PETRA_SETS;
export const VOCAB_EXTREME_TESTS: VocabTestDefinition[] = VOCAB_EXTREME_SETS;

export const VOCAB_TESTS: VocabTestDefinition[] = [
  ...VOCAB_DAILY_SETS,
  ...VOCAB_MEANING_SETS,
  ...VOCAB_VERB_PREP_SETS,
  ...VOCAB_PETRA_SETS,
  ...VOCAB_EXTREME_SETS,
];

export const VOCAB_TEST_COUNT = VOCAB_TESTS.length;

export const VOCAB_CATEGORY_LABELS: Record<
  VocabQuestionCategory,
  { de: string; en: string; shortDe: string; shortEn: string }
> = {
  daily_everyday: {
    de: 'Alltagswörter & Verben',
    en: 'Daily Words & Verbs',
    shortDe: 'Alltag & Verb',
    shortEn: 'Daily Words',
  },
  meaning_match: {
    de: 'Englische Bedeutungen',
    en: 'English Meanings',
    shortDe: 'Bedeutung',
    shortEn: 'Meaning',
  },
  verb_preposition: {
    de: 'Verben mit Präposition',
    en: 'Verbs + Prepositions',
    shortDe: 'Verb + Präp.',
    shortEn: 'Verb + Prep',
  },
  petra_book: {
    de: 'Petra-Buch Wortschatz',
    en: 'Petra Book Vocab',
    shortDe: 'Petra-Buch',
    shortEn: 'Petra Book',
  },
  extreme_important: {
    de: 'Extrem wichtiges B1',
    en: 'Extreme B1 Mastery',
    shortDe: 'Extrem B1',
    shortEn: 'Extreme B1',
  },
};

export function getVocabTestById(
  testId: string
): VocabTestDefinition | undefined {
  return VOCAB_TESTS.find((t) => t.id === testId);
}

export function formatVocabQuestionSentence(
  q: VocabQuestion,
  selectedOptionText?: string
): string {
  if (!q.contextSentenceDe.includes('___')) {
    return q.contextSentenceDe;
  }
  const replacement = selectedOptionText ? `[${selectedOptionText}]` : '[ ___ ]';
  return q.contextSentenceDe.replace('___', replacement);
}

export interface EvaluatedVocabAttempt {
  scorePoints: number;
  maxPoints: number;
  passed: boolean;
  categoryBreakdown: Record<VocabQuestionCategory, VocabCategoryScore>;
}

export function evaluateVocabAnswers(
  test: VocabTestDefinition,
  answers: Record<string, string>
): EvaluatedVocabAttempt {
  const breakdown: Record<VocabQuestionCategory, VocabCategoryScore> = {
    daily_everyday: { correct: 0, total: 0 },
    meaning_match: { correct: 0, total: 0 },
    verb_preposition: { correct: 0, total: 0 },
    petra_book: { correct: 0, total: 0 },
    extreme_important: { correct: 0, total: 0 },
  };

  let scorePoints = 0;

  for (const q of test.questions) {
    breakdown[q.category].total += 1;
    const given = (answers[q.id] ?? '').trim().toLowerCase();
    if (given === q.correctOption) {
      scorePoints += 1;
      breakdown[q.category].correct += 1;
    }
  }

  return {
    scorePoints,
    maxPoints: test.questions.length,
    passed: scorePoints >= test.passThreshold,
    categoryBreakdown: breakdown,
  };
}
