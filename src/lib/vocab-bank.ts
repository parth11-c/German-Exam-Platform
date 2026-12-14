import type {
  VocabCategoryScore,
  VocabQuestion,
  VocabQuestionCategory,
  VocabTestDefinition,
} from '@/types/vocab';
import { VOCAB_MEANING_SETS } from './vocab/meaning-sets';
import { VOCAB_VERB_PREP_SETS } from './vocab/verb-prep-sets';

export const VOCAB_MEANING_TESTS: VocabTestDefinition[] = VOCAB_MEANING_SETS;
export const VOCAB_VERB_PREP_TESTS: VocabTestDefinition[] = VOCAB_VERB_PREP_SETS;

export const VOCAB_TESTS: VocabTestDefinition[] = [
  ...VOCAB_MEANING_SETS,
  ...VOCAB_VERB_PREP_SETS,
];

export const VOCAB_TEST_COUNT = VOCAB_TESTS.length;

export const VOCAB_CATEGORY_LABELS: Record<
  VocabQuestionCategory,
  { de: string; en: string; shortDe: string; shortEn: string }
> = {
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
    meaning_match: { correct: 0, total: 0 },
    verb_preposition: { correct: 0, total: 0 },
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
