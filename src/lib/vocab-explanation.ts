import type { StructuredQuestionExplanation } from './answer-explanation';
import { formatVocabQuestionSentence, VOCAB_CATEGORY_LABELS } from './vocab-bank';
import type { VocabQuestion } from '@/types/vocab';

export function buildVocabQuestionExplanation(
  q: VocabQuestion,
  userAnswerId: string | undefined,
  _isEn: boolean = true
): StructuredQuestionExplanation {
  void _isEn;
  const normalizedUser = (userAnswerId ?? '').trim().toLowerCase();
  const isUnanswered = normalizedUser.length === 0;
  const isCorrect = normalizedUser === q.correctOption;

  const userOpt = q.options.find((o) => o.id === normalizedUser);
  const correctOpt = q.options.find((o) => o.id === q.correctOption)!;

  const categoryLabel = VOCAB_CATEGORY_LABELS[q.category].shortEn;
  const posLabel = q.partOfSpeechEn;

  let shortMistake: string | null = null;

  if (!isCorrect) {
    if (isUnanswered) {
      shortMistake = `Skipped — for "${q.targetTerm}", the right match is (${correctOpt.id.toUpperCase()}) ${correctOpt.text}.`;
    } else if (userOpt) {
      shortMistake = userOpt.whyNoteEn;
    } else {
      shortMistake = `Invalid choice saved — (${correctOpt.id.toUpperCase()}) ${correctOpt.text} is correct.`;
    }
  }

  const sentenceWithCorrect =
    q.category === 'verb_preposition'
      ? formatVocabQuestionSentence(q, correctOpt.text)
      : q.contextSentenceDe;

  const sentenceWithUser =
    !isCorrect && q.category === 'verb_preposition'
      ? formatVocabQuestionSentence(q, userOpt?.text)
      : undefined;

  const normShort = q.shortSolutionEn.trim().toLowerCase();
  const normWhyRight = correctOpt.whyNoteEn.trim().toLowerCase();
  const solutionDetail =
    isCorrect && normWhyRight && normWhyRight !== normShort
      ? correctOpt.whyNoteEn
      : '';

  return {
    isCorrect,
    isUnanswered,
    shortMistake,
    shortSolution: q.shortSolutionEn,
    topicBadge: `${categoryLabel} · ${posLabel}`,
    sentenceWithUser,
    sentenceWithCorrect,
    contextTranslationEn: q.contextTranslationEn,
    mistakeDetail: null,
    solutionDetail,
    grammarHint: q.ruleOrTipEn,
    meaningsBreakdown: q.allMeanings,
    optionBreakdown: q.options.map((opt) => ({
      id: opt.id,
      text: opt.text,
      role:
        opt.id === q.correctOption
          ? 'correct'
          : opt.id === normalizedUser
            ? 'user_wrong'
            : 'other',
      note: opt.whyNoteEn,
    })),
  };
}
