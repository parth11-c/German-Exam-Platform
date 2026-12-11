import type { StructuredQuestionExplanation } from './answer-explanation';
import { formatVocabQuestionSentence, VOCAB_CATEGORY_LABELS } from './vocab-bank';
import type { VocabQuestion } from '@/types/vocab';

export function buildVocabQuestionExplanation(
  q: VocabQuestion,
  userAnswerId: string | undefined,
  isEn: boolean
): StructuredQuestionExplanation {
  const normalizedUser = (userAnswerId ?? '').trim().toLowerCase();
  const isUnanswered = normalizedUser.length === 0;
  const isCorrect = normalizedUser === q.correctOption;

  const userOpt = q.options.find((o) => o.id === normalizedUser);
  const correctOpt = q.options.find((o) => o.id === q.correctOption)!;

  const categoryLabel = isEn
    ? VOCAB_CATEGORY_LABELS[q.category].shortEn
    : VOCAB_CATEGORY_LABELS[q.category].shortDe;
  const posLabel = isEn ? q.partOfSpeechEn : q.partOfSpeechDe;

  let shortMistake: string | null = null;
  let mistakeDetail: string | null = null;

  if (!isCorrect) {
    if (isUnanswered) {
      shortMistake = isEn
        ? `Left blank. The correct choice for “${q.targetTerm}” is (${correctOpt.id.toUpperCase()}) ${correctOpt.text}.`
        : `Offen gelassen. Richtig für „${q.targetTerm}“ ist (${correctOpt.id.toUpperCase()}) ${correctOpt.text}.`;
      mistakeDetail = isEn
        ? `Even when a word looks unfamiliar or has several meanings, check the surrounding German sentence clues before leaving the gap blank.`
        : `Auch bei Verwechslungsgefahr oder mehreren Bedeutungen lohnt sich ein Blick auf die Signalwörter im Kontextsatz – es gibt keinen Punktabzug für falsche Antworten.`;
    } else if (userOpt) {
      shortMistake = isEn
        ? userOpt.whyNoteEn
        : userOpt.whyNoteDe;
      mistakeDetail = isEn
        ? `You selected (${userOpt.id.toUpperCase()}) “${userOpt.text}”. ${userOpt.whyNoteEn}`
        : `Sie haben (${userOpt.id.toUpperCase()}) „${userOpt.text}“ gewählt. ${userOpt.whyNoteDe}`;
    } else {
      shortMistake = isEn
        ? `Invalid selection recorded. Correct choice: (${correctOpt.id.toUpperCase()}) ${correctOpt.text}.`
        : `Ungültige Auswahl gespeichert. Richtig ist (${correctOpt.id.toUpperCase()}) ${correctOpt.text}.`;
      mistakeDetail = shortMistake;
    }
  }

  const shortSolution = isEn ? q.shortSolutionEn : q.shortSolutionDe;
  const ruleText = isEn ? q.ruleOrTipEn : q.ruleOrTipDe;

  const sentenceWithCorrect =
    q.category === 'verb_preposition'
      ? formatVocabQuestionSentence(q, correctOpt.text)
      : q.contextSentenceDe;

  const sentenceWithUser =
    !isCorrect && q.category === 'verb_preposition'
      ? formatVocabQuestionSentence(q, userOpt?.text)
      : undefined;

  const solutionDetail = isEn
    ? `${isCorrect ? correctOpt.whyNoteEn : shortSolution} Sentence translation: “${q.contextTranslationEn}”`
    : `${isCorrect ? correctOpt.whyNoteDe : shortSolution} Englische Bedeutung des Satzes: „${q.contextTranslationEn}“`;

  return {
    isCorrect,
    isUnanswered,
    shortMistake,
    shortSolution,
    topicBadge: `${categoryLabel} · ${posLabel}`,
    sentenceWithUser,
    sentenceWithCorrect,
    contextTranslationEn: q.contextTranslationEn,
    mistakeDetail,
    solutionDetail,
    grammarHint: ruleText,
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
      note: isEn ? opt.whyNoteEn : opt.whyNoteDe,
    })),
  };
}
