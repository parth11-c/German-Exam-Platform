import type {
  VocabMultiMeaningEntry,
  VocabOption,
  VocabQuestion,
  VocabQuestionCategory,
} from '@/types/vocab';

export type OptionTuple = [
  id: 'a' | 'b' | 'c' | 'd',
  text: string,
  whyNoteEn: string,
  whyNoteDe: string,
];

function mapPosEn(posDe: string): string {
  const lower = posDe.toLowerCase();
  if (lower.includes('nomen') || lower.includes('substantiv')) return 'Noun';
  if (lower.includes('verb')) return 'Verb';
  if (lower.includes('adjektiv') && lower.includes('adverb')) {
    return 'Adjective / Adverb';
  }
  if (lower.includes('adjektiv')) return 'Adjective';
  if (lower.includes('konjunktion')) return 'Connector / Conjunction';
  if (lower.includes('adverb')) return 'Adverb';
  if (lower.includes('präposition')) return 'Preposition';
  return posDe;
}

function toOptions(
  tuples: [OptionTuple, OptionTuple, OptionTuple, OptionTuple]
): [VocabOption, VocabOption, VocabOption, VocabOption] {
  return tuples.map(([id, text, whyNoteEn, whyNoteDe]) => ({
    id,
    text,
    whyNoteEn,
    whyNoteDe,
  })) as [VocabOption, VocabOption, VocabOption, VocabOption];
}

function buildQuestion(
  category: VocabQuestionCategory,
  itemNumber: number,
  id: string,
  targetTerm: string,
  partOfSpeechDe: string,
  partOfSpeechEn: string,
  promptDe: string,
  promptEn: string,
  contextSentenceDe: string,
  contextTranslationEn: string,
  options: [OptionTuple, OptionTuple, OptionTuple, OptionTuple],
  correctOption: 'a' | 'b' | 'c' | 'd',
  shortSolutionDe: string,
  shortSolutionEn: string,
  ruleOrTipDe: string,
  ruleOrTipEn: string,
  allMeanings?: VocabMultiMeaningEntry[]
): VocabQuestion {
  return {
    id,
    itemNumber,
    category,
    targetTerm,
    partOfSpeechDe,
    partOfSpeechEn,
    promptDe,
    promptEn,
    contextSentenceDe,
    contextTranslationEn,
    options: toOptions(options),
    correctOption,
    shortSolutionDe,
    shortSolutionEn,
    ruleOrTipDe,
    ruleOrTipEn,
    ...(allMeanings ? { allMeanings } : {}),
  };
}

export interface MeaningItemInput {
  num: number;
  id: string;
  term: string;
  posDe: string;
  sentenceDe: string;
  sentenceEn: string;
  options: [OptionTuple, OptionTuple, OptionTuple, OptionTuple];
  correct: 'a' | 'b' | 'c' | 'd';
  shortDe: string;
  shortEn: string;
  tipDe: string;
  tipEn: string;
  contrast?: Array<[meaningEn: string, meaningDe: string, exampleDe: string]>;
}

export function meaningItem(input: MeaningItemInput): VocabQuestion {
  const meanings: VocabMultiMeaningEntry[] | undefined = input.contrast?.map(
    ([meaningEn, meaningDe, exampleDe]) => ({
      meaningEn,
      meaningDe,
      exampleDe,
    })
  );
  return buildQuestion(
    'meaning_match',
    input.num,
    input.id,
    input.term,
    input.posDe,
    mapPosEn(input.posDe),
    `Welche englische Bedeutung passt zu „${input.term}“?`,
    `Which English meaning matches “${input.term}”?`,
    input.sentenceDe,
    input.sentenceEn,
    input.options,
    input.correct,
    input.shortDe,
    input.shortEn,
    input.tipDe,
    input.tipEn,
    meanings
  );
}

export interface VerbPrepItemInput {
  num: number;
  id: string;
  term: string;
  sentenceDe: string;
  sentenceEn: string;
  options: [OptionTuple, OptionTuple, OptionTuple, OptionTuple];
  correct: 'a' | 'b' | 'c' | 'd';
  shortDe: string;
  shortEn: string;
  ruleDe: string;
  ruleEn: string;
  contrast?: Array<[meaningEn: string, meaningDe: string, exampleDe: string]>;
}

export function verbPrepItem(input: VerbPrepItemInput): VocabQuestion {
  const meanings: VocabMultiMeaningEntry[] | undefined = input.contrast?.map(
    ([meaningEn, meaningDe, exampleDe]) => ({
      meaningEn,
      meaningDe,
      exampleDe,
    })
  );
  return buildQuestion(
    'verb_preposition',
    input.num,
    input.id,
    input.term,
    'Verb mit Präposition',
    'Verb + Preposition',
    `Welche Präposition bzw. Form ergänzt die Lücke zu „${input.term}“?`,
    `Which preposition / form correctly completes “${input.term}”?`,
    input.sentenceDe,
    input.sentenceEn,
    input.options,
    input.correct,
    input.shortDe,
    input.shortEn,
    input.ruleDe,
    input.ruleEn,
    meanings
  );
}

export interface MultiMeaningItemInput {
  num: number;
  id: string;
  term: string;
  posDe: string;
  sentenceDe: string;
  sentenceEn: string;
  options: [OptionTuple, OptionTuple, OptionTuple, OptionTuple];
  correct: 'a' | 'b' | 'c' | 'd';
  shortDe: string;
  shortEn: string;
  tipDe: string;
  tipEn: string;
  meanings: Array<[meaningEn: string, meaningDe: string, exampleDe: string]>;
}

export function multiItem(input: MultiMeaningItemInput): VocabQuestion {
  return buildQuestion(
    'multi_meaning',
    input.num,
    input.id,
    input.term,
    input.posDe,
    `${mapPosEn(input.posDe)} · Multiple meanings`,
    `Was bedeutet „${input.term}“ in genau diesem Kontext?`,
    `What does “${input.term}” mean in THIS specific context?`,
    input.sentenceDe,
    input.sentenceEn,
    input.options,
    input.correct,
    input.shortDe,
    input.shortEn,
    input.tipDe,
    input.tipEn,
    input.meanings.map(([meaningEn, meaningDe, exampleDe]) => ({
      meaningEn,
      meaningDe,
      exampleDe,
    }))
  );
}
