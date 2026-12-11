import type {
  HvStatement,
  Lv1Headline,
  Lv1TextItem,
  Lv2Question,
  Lv3Ad,
  Lv3Situation,
  Sb1Gap,
  Sb2Gap,
  Sb2WordOption,
  WritingAutoAnalysis,
  WritingPrompt,
  WritingRubric,
} from '@/types/exam';

export interface StructuredQuestionExplanation {
  isCorrect: boolean;
  isUnanswered: boolean;
  shortMistake: string | null;
  shortSolution: string;
  topicBadge: string;
  sentenceWithUser?: string;
  sentenceWithCorrect?: string;
  contextTranslationEn?: string;
  mistakeDetail: string | null;
  solutionDetail: string;
  grammarHint?: string;
  meaningsBreakdown?: Array<{
    meaningEn: string;
    meaningDe: string;
    exampleDe: string;
  }>;
  optionBreakdown?: Array<{
    id: string;
    text: string;
    role: 'correct' | 'user_wrong' | 'other';
    note: string;
  }>;
  checklistBreakdown?: Array<{
    label: string;
    status: 'good' | 'warn' | 'miss';
    note: string;
  }>;
  transcriptExcerpt?: string;
  adComparison?: {
    userAd?: Lv3Ad;
    correctAd?: Lv3Ad;
  };
}

function norm(val: string | undefined): string {
  return (val ?? '').trim().toLowerCase();
}

/**
 * Extracts the sentence surrounding `[[itemNumber]]` from a list of paragraphs
 * and builds before/after strings with either the user's word or the correct word.
 */
function extractSentenceContext(
  paragraphs: string[],
  itemNumber: number,
  userWord: string,
  correctWord: string,
  allLookup: Record<string, string>
): { sentenceWithUser?: string; sentenceWithCorrect?: string } {
  const token = `[[${itemNumber}]]`;
  const para = paragraphs.find((p) => p.includes(token));
  if (!para) return {};

  // Split paragraph into sentences while preserving the target token
  const rawSentences = para
    .replace(/\n+/g, ' ')
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean);
  const rawSentence =
    rawSentences.find((s) => s.includes(token)) ?? para.replace(/\n+/g, ' ');

  const fillOtherGaps = (str: string, replacementForTarget: string) =>
    str.replace(/\[\[(\d+)\]\]/g, (_, numStr: string) => {
      const n = Number(numStr);
      if (n === itemNumber) return replacementForTarget;
      return allLookup[String(n)] ?? '___';
    });

  return {
    sentenceWithUser: fillOtherGaps(
      rawSentence,
      userWord ? `[${userWord}]` : '[ ___ ]'
    ),
    sentenceWithCorrect: fillOtherGaps(rawSentence, `[${correctWord}]`),
  };
}

interface GrammarDiagnosis {
  topicBadge: string;
  ruleSummary: string;
  grammarHint?: string;
}

function diagnoseGermanGrammar(
  explanation: string,
  correctWord: string,
  userWord: string,
  isEn: boolean
): GrammarDiagnosis {
  const exp = explanation.toLowerCase();
  const cor = correctWord.toLowerCase();
  const usr = userWord.toLowerCase();

  // 1. Verb conjugation, tense, mood, auxiliary, infinitive/participle
  const isVerb =
    /\b(konjunktiv|präteritum|präsens|perfekt|partizip|infinitiv|modalverb|imperativ|passiv|reflexiv|verbform|höflichkeitsform|singular|plural|person|zustandsverb|trennbares verb)\b/.test(
      exp
    ) ||
    /\b(war|wäre|würde|wurde|hat|ist|haben|sein|möchte|möchten|möchtest|könnte|könnten)\b/.test(
      cor
    );

  if (isVerb && !exp.includes('relativpronomen') && !exp.includes('adjektivendung')) {
    let grammarHint: string | undefined;

    if (
      (cor === 'war' || cor === 'wäre' || cor === 'würde' || cor === 'wurde') ||
      (usr === 'war' || usr === 'wäre' || usr === 'würde' || usr === 'wurde')
    ) {
      grammarHint = isEn
        ? 'Conjugation & Mood: „war“ = Präteritum indicative (real past state); „wäre“ = Konjunktiv II of sein (hypothetical/wish); „würde“ = Konjunktiv II of werden (+ infinitive at end); „wurde“ = Präteritum passive / became.'
        : 'Konjugation & Modus: „war“ = Präteritum Indikativ (reale Vergangenheit); „wäre“ = Konjunktiv II von sein (Irrealis/Wunsch); „würde“ = Konjunktiv II von werden (+ Infinitiv am Ende); „wurde“ = Präteritum Passiv / Vorgang.';
    } else if (cor.startsWith('möcht') || usr.startsWith('möcht')) {
      grammarHint = isEn
        ? 'Conjugation of „möchten“: ich möchte · du möchtest · er/sie/es/man möchte · wir möchten · ihr möchtet · Sie/sie möchten.'
        : 'Konjugation „möchten“: ich möchte · du möchtest · er/sie/es/man möchte · wir möchten · ihr möchtet · Sie/sie möchten.';
    } else if (exp.includes('perfekt') || exp.includes('partizip')) {
      grammarHint = isEn
        ? 'Perfekt structure: auxiliary (haben / sein conjugated in position 2 or clause-final) + Partizip II (often ge-...-t / ge-...-en). Reflexive verbs always use „haben“.'
        : 'Perfekt-Bildung: Hilfsverb (haben / sein konjugiert) + Partizip II am Satzende. Reflexive Verben („sich ...“) bilden das Perfekt immer mit „haben“.';
    } else if (exp.includes('infinitiv')) {
      grammarHint = isEn
        ? 'Verb form rule: after modal verbs (kann, muss, darf, möchte) and „würde“, the second verb stays in the bare Infinitiv at the end of the clause (without „zu“).'
        : 'Verbform-Regel: Nach Modalverben und „würde“ steht das zweite Verb im reinen Infinitiv am Satzende; nach Ausdrücken wie „es lohnt sich“ folgt „zu + Infinitiv“.';
    } else {
      grammarHint = isEn
        ? 'Conjugation check: match the verb ending to the grammatical subject (ich -e, du -st, er/sie/es/man -t, wir/Sie/sie -en, ihr -t) and check the sentence tense.'
        : 'Konjugationsprüfung: Passen Sie die Verbendung exakt an das Subjekt (ich -e, du -st, er/sie/es/man -t, wir/Sie/sie -en) und die Zeitform im Satz an.';
    }

    return {
      topicBadge: isEn
        ? 'Verb Conjugation & Tense'
        : 'Verbkonjugation & Zeitform',
      ruleSummary: explanation,
      grammarHint,
    };
  }

  // 2. Clause connectors & word order
  if (
    /\b(konjunktion|nebensatz|hauptsatz|objektsatz|konditionalsatz|konzessiv|finalsatz|zielsatz|fragesatz|adverb|verb am ende|satzanfang)\b/.test(
      exp
    ) ||
    /^(dass|weil|obwohl|falls|wenn|ob|trotzdem|deswegen|außerdem|damit|aber|oder|sondern)$/i.test(
      cor
    )
  ) {
    return {
      topicBadge: isEn
        ? 'Connectors & Word Order'
        : 'Konjunktionen & Satzbau',
      ruleSummary: explanation,
      grammarHint: isEn
        ? 'Word order rule: Subordinating conjunctions (dass, weil, obwohl, falls, wenn, ob, damit) send the conjugated verb to the end of the clause. Main-clause adverbs (trotzdem, deshalb, außerdem) keep the verb in position 2.'
        : 'Wortstellungsregel: Nebensatz-Konjunktionen (dass, weil, obwohl, falls, wenn, ob, damit) schicken das konjugierte Verb ans Ende. Konjunktionaladverbien (trotzdem, deshalb, außerdem) stehen vor dem Verb auf Position 2.',
    };
  }

  // 3. Case, prepositions, articles, pronouns, adjective endings
  if (
    /\b(nominativ|akkusativ|dativ|genitiv|artikel|adjektivendung|relativpronomen|pronominaladverb|rektion|ortsangabe|wo\?|wohin\?|maskulinum|femininum|neutrum|plural|präposition)\b/.test(
      exp
    )
  ) {
    let grammarHint: string | undefined;
    if (exp.includes('wo?') || /\b(im|am|ins|zum)\b/.test(cor)) {
      grammarHint = isEn
        ? 'Two-way prepositions (in, an, auf, unter, über): „Wo?“ (static location) takes Dativ (in dem = im, an dem = am); „Wohin?“ (movement/direction) takes Akkusativ (in das = ins).'
        : 'Wechselpräpositionen (in, an, auf, unter, über): Auf die Frage „Wo?“ (Ort) folgt Dativ (im = in dem, am = an dem); auf „Wohin?“ (Richtung) folgt Akkusativ (ins = in das).';
    } else if (exp.includes('genitiv')) {
      grammarHint = isEn
        ? 'Genitiv prepositions (trotz, während, wegen): Masculine/Neuter nouns take „des“ (+ -s/-es on noun); Feminine/Plural take „der“ or possessive „-er“ (e.g. „unserer“).'
        : 'Genitiv-Präpositionen (trotz, während, wegen): Maskulinum/Neutrum stehen mit „des“ (+ -s/-es am Nomen), Femininum/Plural mit „der“ bzw. „-er“ (z. B. „trotz unserer“).';
    } else if (exp.includes('adjektivendung') || exp.includes('ohne artikel')) {
      grammarHint = isEn
        ? 'Adjective endings: After definite/possessive articles in Dativ or Akkusativ Mask./Plural, adjectives take weak „-en“. Without an article, the adjective carries the strong ending (e.g. Akkusativ Plural „-e“, Dativ Plural „-en“).'
        : 'Adjektivdeklination: Nach Artikel im Dativ steht meist „-en“ (z. B. „mit unserem nächsten“); ohne Artikel übernimmt das Adjektiv das Kasussignal (z. B. „Mit freundlichen Grüßen“ = Dativ Plural).';
    } else {
      grammarHint = isEn
        ? 'Case check: Check the governing preposition or verb (e.g. mit/bei/seit/von/zu + Dativ; für/durch/ohne + Akkusativ) and match gender/number (der/die/das/Plural).'
        : 'Kasus-Prüfung: Achten Sie auf die Rektion von Präposition oder Verb (z. B. mit/bei/seit/von/zu + Dativ; für/durch/ohne + Akkusativ) sowie Genus und Numerus.';
    }

    return {
      topicBadge: isEn ? 'Case & Declension' : 'Kasus & Deklination',
      ruleSummary: explanation,
      grammarHint,
    };
  }

  // 4. Vocabulary / Fixed expressions
  return {
    topicBadge: isEn ? 'Vocabulary & Usage' : 'Wortschatz & Ausdruck',
    ruleSummary: explanation,
    grammarHint: isEn
      ? 'Check fixed collocations, prepositional pairs, and meaning in the full sentence rather than translating word-by-word.'
      : 'Achten Sie auf feste Wortverbindungen, Zeitausdrücke und die genaue Bedeutung im Gesamtsatz.',
  };
}

function buildOptionBreakdown(
  options: Array<{ id: string; text: string }>,
  userAns: string,
  corAns: string,
  correctNote: string,
  isEn: boolean,
  distractorNote: string
): StructuredQuestionExplanation['optionBreakdown'] {
  return options.map((opt) => {
    const role: 'correct' | 'user_wrong' | 'other' =
      opt.id === corAns
        ? 'correct'
        : opt.id === userAns
          ? 'user_wrong'
          : 'other';

    let note: string;
    if (role === 'correct') {
      note = isEn
        ? `Correct solution: ${correctNote}`
        : `Richtige Lösung: ${correctNote}`;
    } else if (role === 'user_wrong') {
      note = isEn
        ? 'Your choice — does not fit this question.'
        : 'Ihre Wahl — passt hier nicht.';
    } else {
      note = distractorNote;
    }

    return {
      id: opt.id,
      text: opt.text,
      role,
      note,
    };
  });
}

export function buildSb1Explanation(
  gap: Sb1Gap,
  paragraphs: string[],
  answers: Record<string, string>,
  allItems: Sb1Gap[],
  isEn: boolean
): StructuredQuestionExplanation {
  const userAns = norm(answers[String(gap.itemNumber)]);
  const corAns = norm(gap.correctOption);
  const isCorrect = Boolean(userAns && userAns === corAns);
  const isUnanswered = !userAns;

  const userOpt = gap.options.find((o) => o.id === userAns);
  const corOpt = gap.options.find((o) => o.id === corAns);
  const userWord = userOpt?.text ?? '';
  const corWord = corOpt?.text ?? corAns;

  const allLookup: Record<string, string> = {};
  for (const item of allItems) {
    const a = norm(answers[String(item.itemNumber)]);
    const chosen = item.options.find((o) => o.id === a);
    const right = item.options.find((o) => o.id === item.correctOption);
    allLookup[String(item.itemNumber)] = chosen?.text ?? right?.text ?? '___';
  }

  const { sentenceWithUser, sentenceWithCorrect } = extractSentenceContext(
    paragraphs,
    gap.itemNumber,
    userWord,
    corWord,
    allLookup
  );

  const diag = diagnoseGermanGrammar(
    gap.explanation,
    corWord,
    userWord,
    isEn
  );

  const shortMistake = isCorrect
    ? null
    : isUnanswered
      ? isEn
        ? 'No option was selected for this gap.'
        : 'Für diese Lücke wurde keine Antwort ausgewählt.'
      : isEn
        ? `You chose „${userWord}“ (${userAns.toUpperCase()}), which does not match the grammar/meaning required by this sentence.`
        : `Sie haben „${userWord}“ (${userAns.toUpperCase()}) gewählt – diese Form passt grammatikalisch oder inhaltlich nicht in diesen Satz.`;

  const mistakeDetail = isCorrect
    ? null
    : isUnanswered
      ? isEn
        ? `Leaving gap ${gap.itemNumber} empty scores 0 points. The sentence requires „${corWord}“ (${corAns.toUpperCase()}).`
        : `Ohne Auswahl gibt es 0 Punkte. In Lücke ${gap.itemNumber} ist „${corWord}“ (${corAns.toUpperCase()}) erforderlich.`
      : isEn
        ? `„${userWord}“ (${userAns.toUpperCase()}) does not satisfy the rule here: ${gap.explanation}`
        : `„${userWord}“ (${userAns.toUpperCase()}) widerspricht der benötigten Struktur: ${gap.explanation}`;

  const optionBreakdown = buildOptionBreakdown(
    gap.options,
    userAns,
    corAns,
    gap.explanation,
    isEn,
    isEn
      ? 'Distractor — does not fit the required grammar or meaning.'
      : 'Ablenker — passt grammatikalisch oder inhaltlich nicht.'
  );

  return {
    isCorrect,
    isUnanswered,
    shortMistake,
    shortSolution: gap.explanation,
    topicBadge: diag.topicBadge,
    sentenceWithUser,
    sentenceWithCorrect,
    mistakeDetail,
    solutionDetail: isEn
      ? `Option ${corAns.toUpperCase()} („${corWord}“) fits gap ${gap.itemNumber}: ${gap.explanation}`
      : `In Lücke ${gap.itemNumber} ist Option ${corAns.toUpperCase()} („${corWord}“) richtig: ${gap.explanation}`,
    grammarHint: diag.grammarHint,
    optionBreakdown,
  };
}

export function buildSb2Explanation(
  gap: Sb2Gap,
  paragraphs: string[],
  wordBank: Sb2WordOption[],
  answers: Record<string, string>,
  isEn: boolean
): StructuredQuestionExplanation {
  const userAns = norm(answers[String(gap.itemNumber)]);
  const corAns = norm(gap.correctOption);
  const isCorrect = Boolean(userAns && userAns === corAns);
  const isUnanswered = !userAns;

  const bankLookup = new Map(wordBank.map((w) => [w.id.toLowerCase(), w.word]));
  const userWord = userAns ? bankLookup.get(userAns) ?? userAns : '';
  const corWord = bankLookup.get(corAns) ?? corAns;

  const allLookup: Record<string, string> = {};
  for (let n = 31; n <= 40; n++) {
    const a = norm(answers[String(n)]);
    if (a && bankLookup.has(a)) {
      allLookup[String(n)] = bankLookup.get(a)!;
    }
  }

  const { sentenceWithUser, sentenceWithCorrect } = extractSentenceContext(
    paragraphs,
    gap.itemNumber,
    userWord,
    corWord,
    allLookup
  );

  const diag = diagnoseGermanGrammar(
    gap.explanation,
    corWord,
    userWord,
    isEn
  );

  const shortMistake = isCorrect
    ? null
    : isUnanswered
      ? isEn
        ? 'No word from the word bank was placed into this gap.'
        : 'Für diese Lücke wurde kein Wort aus der Wortliste gewählt.'
      : isEn
        ? `You placed „${userWord}“ (${userAns.toUpperCase()}), which does not fit the grammar or meaning here.`
        : `Sie haben „${userWord}“ (${userAns.toUpperCase()}) eingesetzt – dieses Wort passt hier grammatikalisch oder sinngemäß nicht.`;

  const mistakeDetail = isCorrect
    ? null
    : isUnanswered
      ? isEn
        ? `Gap ${gap.itemNumber} was left blank. The sentence needs „${corWord}“ (${corAns.toUpperCase()}).`
        : `Lücke ${gap.itemNumber} blieb frei. Hier fehlt „${corWord}“ (${corAns.toUpperCase()}).`
      : isEn
        ? `„${userWord}“ (${userAns.toUpperCase()}) cannot fill gap ${gap.itemNumber} because: ${gap.explanation}`
        : `„${userWord}“ (${userAns.toUpperCase()}) passt nicht in Lücke ${gap.itemNumber}, denn: ${gap.explanation}`;

  return {
    isCorrect,
    isUnanswered,
    shortMistake,
    shortSolution: gap.explanation,
    topicBadge: diag.topicBadge,
    sentenceWithUser,
    sentenceWithCorrect,
    mistakeDetail,
    solutionDetail: isEn
      ? `Word bank item ${corAns.toUpperCase()} („${corWord}“) completes gap ${gap.itemNumber}: ${gap.explanation}`
      : `Aus der Wortliste ergänzt ${corAns.toUpperCase()} („${corWord}“) Lücke ${gap.itemNumber}: ${gap.explanation}`,
    grammarHint: diag.grammarHint,
  };
}

export function buildLv1Explanation(
  item: Lv1TextItem,
  headlines: Lv1Headline[],
  allItems: Lv1TextItem[],
  answers: Record<string, string>,
  isEn: boolean
): StructuredQuestionExplanation {
  const userAns = norm(answers[String(item.itemNumber)]);
  const corAns = norm(item.correctOption);
  const isCorrect = Boolean(userAns && userAns === corAns);
  const isUnanswered = !userAns;

  const headlineMap = new Map(headlines.map((h) => [h.id.toLowerCase(), h.text]));
  const userHeadline = userAns ? headlineMap.get(userAns) : undefined;
  const corHeadline = headlineMap.get(corAns);

  // Check if the user's chosen headline actually belongs to another text (1..5)
  const belongsToItem = userAns
    ? allItems.find(
        (other) =>
          other.itemNumber !== item.itemNumber &&
          norm(other.correctOption) === userAns
      )
    : undefined;

  let shortMistake: string | null = null;
  let mistakeDetail: string | null = null;

  if (!isCorrect) {
    if (isUnanswered) {
      shortMistake = isEn
        ? 'No headline was matched to this text.'
        : 'Diesem Text wurde keine Überschrift zugeordnet.';
      mistakeDetail = isEn
        ? `You did not select a headline for Text ${item.itemNumber}.`
        : `Für Text ${item.itemNumber} wurde keine Überschrift ausgewählt.`;
    } else {
      shortMistake = belongsToItem
        ? isEn
          ? `Headline ${userAns.toUpperCase()} belongs to Text ${belongsToItem.itemNumber}, not Text ${item.itemNumber}.`
          : `Überschrift ${userAns.toUpperCase()} gehört eigentlich zu Text ${belongsToItem.itemNumber}, nicht zu Text ${item.itemNumber}.`
        : isEn
          ? `Headline ${userAns.toUpperCase()} is a distractor and does not match the core topic of Text ${item.itemNumber}.`
          : `Überschrift ${userAns.toUpperCase()} ist ein Ablenker und trifft nicht die Hauptaussage von Text ${item.itemNumber}.`;

      mistakeDetail = belongsToItem
        ? isEn
          ? `You chose ${userAns.toUpperCase()} („${userHeadline ?? ''}“). That headline matches Text ${belongsToItem.itemNumber} instead. Focus on the central message of the whole paragraph rather than a single keyword.`
          : `Ihre Wahl ${userAns.toUpperCase()} („${userHeadline ?? ''}“) passt inhaltlich zu Text ${belongsToItem.itemNumber}. Im Teil 1 zählt immer die Gesamtaussage des Textes, nicht ein einzelnes Stichwort.`
        : isEn
          ? `You chose ${userAns.toUpperCase()} („${userHeadline ?? ''}“). This headline is an extra distractor that twists or misses a detail in the text.`
          : `Ihre Wahl ${userAns.toUpperCase()} („${userHeadline ?? ''}“) ist eine der 5 falschen Zusatz-Überschriften (Ablenker), die in einem wichtigen Detail vom Text abweicht.`;
    }
  }

  return {
    isCorrect,
    isUnanswered,
    shortMistake,
    shortSolution: item.explanation,
    topicBadge: isEn ? 'Global Reading Match' : 'Globalverstehen (Zuordnung)',
    mistakeDetail,
    solutionDetail: corHeadline
      ? `${item.explanation} (${corAns.toUpperCase()}: „${corHeadline}“)`
      : item.explanation,
  };
}

export function buildLv2Explanation(
  q: Lv2Question,
  answers: Record<string, string>,
  isEn: boolean
): StructuredQuestionExplanation {
  const userAns = norm(answers[String(q.itemNumber)]);
  const corAns = norm(q.correctOption);
  const isCorrect = Boolean(userAns && userAns === corAns);
  const isUnanswered = !userAns;

  const userOpt = q.options.find((o) => o.id === userAns);
  const corOpt = q.options.find((o) => o.id === corAns);

  const shortMistake = isCorrect
    ? null
    : isUnanswered
      ? isEn
        ? 'No answer option was selected.'
        : 'Keine Antwortoption ausgewählt.'
      : isEn
        ? `Option ${userAns.toUpperCase()} („${userOpt?.text ?? ''}“) contradicts or is not stated in the article.`
        : `Option ${userAns.toUpperCase()} („${userOpt?.text ?? ''}“) steht so nicht im Text oder widerspricht dem Artikel.`;

  const mistakeDetail = isCorrect
    ? null
    : isUnanswered
      ? isEn
        ? `Question ${q.itemNumber} had no selection. In the article, option ${corAns.toUpperCase()} („${corOpt?.text ?? ''}“) is supported.`
        : `Frage ${q.itemNumber} blieb unbeantwortet. Im Artikel wird Option ${corAns.toUpperCase()} („${corOpt?.text ?? ''}“) bestätigt.`
      : isEn
        ? `Why ${userAns.toUpperCase()} is wrong: „${userOpt?.text ?? ''}“ alters or contradicts the passage details. Compare directly with the correct statement below.`
        : `Warum ${userAns.toUpperCase()} falsch ist: Die Aussage „${userOpt?.text ?? ''}“ verdreht ein Detail oder fehlt im Artikel.`;

  return {
    isCorrect,
    isUnanswered,
    shortMistake,
    shortSolution: q.explanation,
    topicBadge: isEn ? 'Reading Comprehension' : 'Detailverstehen (Artikel)',
    mistakeDetail,
    solutionDetail: isEn
      ? `Option ${corAns.toUpperCase()} („${corOpt?.text ?? ''}“) matches the article: ${q.explanation}`
      : `Option ${corAns.toUpperCase()} („${corOpt?.text ?? ''}“) wird im Artikel belegt: ${q.explanation}`,
    optionBreakdown: buildOptionBreakdown(
      q.options,
      userAns,
      corAns,
      q.explanation,
      isEn,
      isEn
        ? 'Incorrect option — not supported by or contradicts the article.'
        : 'Falsche Option — widerspricht dem Text oder steht dort nicht.'
    ),
  };
}

export function buildLv3Explanation(
  sit: Lv3Situation,
  ads: Lv3Ad[],
  allSituations: Lv3Situation[],
  answers: Record<string, string>,
  isEn: boolean
): StructuredQuestionExplanation {
  const userAns = norm(answers[String(sit.itemNumber)]);
  const corAns = norm(sit.correctOption);
  const isCorrect = Boolean(userAns && userAns === corAns);
  const isUnanswered = !userAns;

  const adMap = new Map(ads.map((a) => [a.id.toLowerCase(), a]));
  const userAd = userAns && userAns !== 'x' ? adMap.get(userAns) : undefined;
  const corAd = corAns && corAns !== 'x' ? adMap.get(corAns) : undefined;

  const belongsToOtherSit =
    userAns && userAns !== 'x'
      ? allSituations.find(
          (other) =>
            other.itemNumber !== sit.itemNumber &&
            norm(other.correctOption) === userAns
        )
      : undefined;

  let shortMistake: string | null = null;
  let mistakeDetail: string | null = null;

  if (!isCorrect) {
    if (isUnanswered) {
      shortMistake = isEn
        ? 'No ad (or X) was selected for this situation.'
        : 'Für diese Situation wurde keine Anzeige (und kein X) gewählt.';
      mistakeDetail = isEn
        ? 'Check every requirement in the situation (location, time, price, target group); if no ad fits completely, choose X.'
        : 'Prüfen Sie alle Bedingungen der Situation (Ort, Zeit, Preis, Zielgruppe); passt keine Anzeige vollständig, gilt X.';
    } else if (userAns === 'x') {
      shortMistake = isEn
        ? `You marked X (no ad fits), but Ad ${corAns.toUpperCase()} matches all requirements.`
        : `Sie haben X gewählt, aber Anzeige ${corAns.toUpperCase()} erfüllt tatsächlich alle Bedingungen.`;
      mistakeDetail = isEn
        ? `X is only correct when none of the 12 ads satisfies all conditions. Here, Ad ${corAns.toUpperCase()} („${corAd?.title ?? ''}“) covers everything needed.`
        : `X gilt nur, wenn keine Anzeige alle Bedingungen erfüllt. Hier deckt Anzeige ${corAns.toUpperCase()} („${corAd?.title ?? ''}“) den Bedarf genau ab.`;
    } else if (corAns === 'x') {
      shortMistake = isEn
        ? `Ad ${userAns.toUpperCase()} misses a key condition (e.g. city, price, or offer) — no ad fits, so X is correct.`
        : `Anzeige ${userAns.toUpperCase()} verfehlt eine wichtige Bedingung (z. B. Ort, Preis oder Angebot) — keine Anzeige passt (X).`;
      mistakeDetail = isEn
        ? `You picked Ad ${userAns.toUpperCase()} („${userAd?.title ?? ''}“). Even though it shares keywords with the situation, one key detail does not match, so X is required.`
        : `Sie haben Anzeige ${userAns.toUpperCase()} („${userAd?.title ?? ''}“) gewählt. Trotz ähnlicher Stichwörter weicht ein entscheidendes Kriterium ab — daher ist X richtig.`;
    } else {
      shortMistake = belongsToOtherSit
        ? isEn
          ? `Ad ${userAns.toUpperCase()} actually fits Situation ${belongsToOtherSit.itemNumber}, not Situation ${sit.itemNumber}.`
          : `Anzeige ${userAns.toUpperCase()} passt zu Situation ${belongsToOtherSit.itemNumber}, nicht zu Situation ${sit.itemNumber}.`
        : isEn
          ? `Ad ${userAns.toUpperCase()} („${userAd?.title ?? ''}“) does not meet all conditions of this situation.`
          : `Anzeige ${userAns.toUpperCase()} („${userAd?.title ?? ''}“) erfüllt nicht alle Bedingungen dieser Situation.`;

      mistakeDetail = belongsToOtherSit
        ? isEn
          ? `Ad ${userAns.toUpperCase()} („${userAd?.title ?? ''}“) belongs to Situation ${belongsToOtherSit.itemNumber}. Compare the exact details in Ad ${userAns.toUpperCase()} vs. Ad ${corAns.toUpperCase()} below.`
          : `Anzeige ${userAns.toUpperCase()} („${userAd?.title ?? ''}“) gehört zu Situation ${belongsToOtherSit.itemNumber}. Vergleichen Sie unten die Details beider Anzeigen.`
        : isEn
          ? `Ad ${userAns.toUpperCase()} („${userAd?.title ?? ''}“) shares a keyword but misses a specific condition of Situation ${sit.itemNumber}. Compare both ads below.`
          : `Anzeige ${userAns.toUpperCase()} („${userAd?.title ?? ''}“) hat ein ähnliches Thema, verfehlt aber eine konkrete Bedingung von Situation ${sit.itemNumber}.`;
    }
  }

  return {
    isCorrect,
    isUnanswered,
    shortMistake,
    shortSolution: sit.explanation,
    topicBadge: isEn
      ? 'Selective Reading (Ads)'
      : 'Selektives Verstehen (Anzeigen)',
    mistakeDetail,
    solutionDetail:
      corAns === 'x'
        ? isEn
          ? `X (No matching ad) is correct: ${sit.explanation}`
          : `X (Keine passende Anzeige) ist richtig: ${sit.explanation}`
        : isEn
          ? `Ad ${corAns.toUpperCase()} („${corAd?.title ?? ''}“) meets every requirement: ${sit.explanation}`
          : `Anzeige ${corAns.toUpperCase()} („${corAd?.title ?? ''}“) erfüllt alle Kriterien: ${sit.explanation}`,
    adComparison: userAd || corAd ? { userAd, correctAd: corAd } : undefined,
  };
}

/**
 * Extracts the speaker segment or best-matching dialogue turn from the audio transcript.
 */
function extractTranscriptExcerpt(
  transcript: string,
  item: HvStatement
): string {
  const blocks = transcript
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  // 1. Direct match for HV1 / HV3 `(Aufgabe 41)` .. `(Aufgabe 60)`
  const marker = `(Aufgabe ${item.itemNumber})`;
  const direct = blocks.find((b) => b.includes(marker));
  if (direct) return direct;

  // 2. Keyword overlap for HV2 interview transcripts (split into Q/A pairs)
  const lines = transcript
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length <= 2) return transcript.trim();

  const stop = new Set([
    'der',
    'die',
    'das',
    'ein',
    'eine',
    'einen',
    'einem',
    'einer',
    'und',
    'oder',
    'aber',
    'nicht',
    'auch',
    'noch',
    'mehr',
    'sehr',
    'sind',
    'wird',
    'haben',
    'hat',
    'kann',
    'dass',
    'weil',
    'wenn',
    'über',
    'für',
    'mit',
    'von',
    'aus',
    'bei',
    'nach',
    'sich',
    'ihre',
    'seine',
    'laut',
    'frau',
    'herr',
  ]);
  const tokens = `${item.statement} ${item.explanation}`
    .toLowerCase()
    .replace(/[^a-zäöüß0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 4 && !stop.has(t));

  let bestIdx = 0;
  let bestScore = -1;
  for (let i = 0; i < lines.length; i++) {
    const windowText = [lines[i], lines[i + 1] ?? ''].join(' ').toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      const stem = tok.slice(0, Math.min(tok.length, 5));
      if (windowText.includes(stem)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestIdx = i;
    }
  }

  const start = Math.max(0, bestIdx);
  const end = Math.min(lines.length, bestIdx + 2);
  return lines.slice(start, end).join('\n');
}

export function buildHvExplanation(
  item: HvStatement,
  transcript: string,
  answers: Record<string, string>,
  isEn: boolean
): StructuredQuestionExplanation {
  const userAns = norm(answers[String(item.itemNumber)]);
  const corAns = norm(item.correctOption);
  const isCorrect = Boolean(userAns && userAns === corAns);
  const isUnanswered = !userAns;

  const labelRf = (code: string) =>
    code === 'r' ? 'R (Richtig)' : code === 'f' ? 'F (Falsch)' : '';

  const shortMistake = isCorrect
    ? null
    : isUnanswered
      ? isEn
        ? 'Neither Richtig nor Falsch was selected.'
        : 'Es wurde weder Richtig noch Falsch gewählt.'
      : isEn
        ? `You marked ${labelRf(userAns)}, but the audio states the opposite (${labelRf(corAns)}).`
        : `Sie haben ${labelRf(userAns)} markiert, doch laut Hörtext gilt ${labelRf(corAns)}.`;

  const mistakeDetail = isCorrect
    ? null
    : isUnanswered
      ? isEn
        ? `No selection was saved for statement ${item.itemNumber}. Listen to the clip or check the transcript excerpt below.`
        : `Aussage ${item.itemNumber} blieb unbeantwortet. Hören Sie die Stelle erneut oder lesen Sie den Ausschnitt unten.`
      : isEn
        ? `In telc Listening, check exact qualifiers (numbers, negations, time, or „instead of“). Your choice ${labelRf(userAns)} conflicts with what the speaker actually says.`
        : `Achten Sie beim Hörverstehen auf genaue Einschränkungen (Zahlen, Verneinungen, Zeiten oder Gegensätze). Ihre Wahl ${labelRf(userAns)} widerspricht der Aussage im Hörtext.`;

  return {
    isCorrect,
    isUnanswered,
    shortMistake,
    shortSolution: item.explanation,
    topicBadge: isEn ? 'Listening Comprehension' : 'Hörverstehen (Beleg)',
    mistakeDetail,
    solutionDetail: isEn
      ? `Statement ${item.itemNumber} is ${labelRf(corAns)}: ${item.explanation}`
      : `Aussage ${item.itemNumber} ist ${labelRf(corAns)}: ${item.explanation}`,
    transcriptExcerpt: extractTranscriptExcerpt(transcript, item),
  };
}

const SA_STOPWORDS = new Set([
  'warum',
  'wann',
  'oder',
  'und',
  'eine',
  'einen',
  'einem',
  'einer',
  'über',
  'ihre',
  'ihren',
  'ihrem',
  'schreiben',
  'machen',
  'können',
  'möchten',
  'bitten',
  'fragen',
  'etwas',
  'dazu',
  'dass',
  'nicht',
  'auch',
  'noch',
  'haben',
  'sein',
  'wird',
  'selbst',
  'gern',
  'gerne',
  'gemeinsam',
  'was',
  'wie',
  'wer',
  'wen',
  'wohin',
  'mitbringen',
]);

const SEPARABLE_PREFIX_RE = /^(zurück|an|auf|aus|bei|ein|los|mit|nach|vor|weg|zu)/;

function checkLeitpunktCovered(textLower: string, bullet: string): boolean {
  const tokens = bullet
    .toLowerCase()
    .replace(/[^a-zäöüß\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 4 && !SA_STOPWORDS.has(t));

  if (tokens.length === 0) return textLower.trim().length >= 250;
  return tokens.some((tok) => {
    const stem = tok.slice(0, Math.min(tok.length, 5));
    if (textLower.includes(stem)) return true;
    const stripped = tok.replace(SEPARABLE_PREFIX_RE, '');
    if (stripped !== tok && stripped.length >= 4) {
      return textLower.includes(stripped.slice(0, Math.min(stripped.length, 5)));
    }
    return false;
  });
}

export function buildSaExplanation(
  prompt: WritingPrompt,
  writingText: string,
  analysis: WritingAutoAnalysis,
  rubric: WritingRubric,
  isEn: boolean
): StructuredQuestionExplanation {
  const trimmed = writingText.trim();
  const isUnanswered = trimmed.length === 0;
  const lower = trimmed.toLowerCase();

  const needsDate = /datum/i.test(prompt.closingNote);
  const needsSubject = /betreff/i.test(prompt.closingNote);
  const hasDate = /\b(\d{1,2}\.\s*[a-zäöü]+|\d{1,2}\.\d{1,2}\.\d{2,4}|den\s+\d{1,2}\.)/i.test(
    trimmed
  );
  const hasSubject = /betreff:/i.test(trimmed);
  const connectorMatches = Array.from(
    new Set(
      (
        lower.match(
          /\b(deshalb|deswegen|außerdem|weil|obwohl|trotzdem|denn|damit|wenn|dass|zuerst|danach)\b/g
        ) ?? []
      ).map((w) => w.toLowerCase())
    )
  );
  const sampleConnectors = Array.from(
    new Set(
      (
        prompt.sampleResponse
          .toLowerCase()
          .match(
            /\b(deshalb|deswegen|außerdem|weil|obwohl|trotzdem|denn|damit|wenn|dass)\b/g
          ) ?? []
      ).map((w) => w.toLowerCase())
    )
  );

  const isInformal = prompt.register === 'informal';
  const hasFormalMixup = isInformal
    ? /sehr geehrte|mit freundlichen grüßen/i.test(trimmed)
    : /liebe[rs]?\s|dein[e]?\s|viele grüße/i.test(trimmed);

  const rubricTotal =
    Math.round(
      (rubric.aufgabenbewaeltigung +
        rubric.kommunikativeGestaltung +
        rubric.formaleRichtigkeit) *
        3 *
        10
    ) / 10;

  const leitpunktChecks = prompt.leitpunkte.map((bullet, idx) => {
    const covered = !isUnanswered && checkLeitpunktCovered(lower, bullet);
    return {
      index: idx + 1,
      bullet,
      covered,
    };
  });
  const missingBullets = leitpunktChecks.filter((b) => !b.covered);

  const issueListEn: string[] = [];
  const issueListDe: string[] = [];

  if (!isUnanswered) {
    if (missingBullets.length > 0) {
      issueListEn.push(
        `${missingBullets.length} of ${prompt.leitpunkte.length} content points (Leitpunkte) need clearer coverage`
      );
      issueListDe.push(
        `${missingBullets.length} von ${prompt.leitpunkte.length} Leitpunkten fehlen oder sind zu knapp`
      );
    }
    if (analysis.wordCount < prompt.targetWordsMin) {
      issueListEn.push(
        `word count is too short (${analysis.wordCount} / ${prompt.targetWordsMin}+ words)`
      );
      issueListDe.push(
        `Text ist zu kurz (${analysis.wordCount} / min. ${prompt.targetWordsMin} Wörter)`
      );
    }
    if (!analysis.hasGreeting) {
      issueListEn.push('greeting line (Anrede) is missing');
      issueListDe.push('Anrede fehlt');
    }
    if (!analysis.hasClosing) {
      issueListEn.push('closing formula + name (Grußformel) is missing');
      issueListDe.push('Grußformel und Unterschrift fehlen');
    }
    if (needsDate && !hasDate) {
      issueListEn.push('date line (Ort, den …) is missing');
      issueListDe.push('Datum am Briefanfang fehlt');
    }
    if (hasFormalMixup) {
      issueListEn.push(
        isInformal
          ? 'register mismatch (used formal Sie phrasing instead of informal Du)'
          : 'register mismatch (use formal Sie phrasing, not informal Du)'
      );
      issueListDe.push(
        isInformal
          ? 'Anrede/Ton zu formell (hier ist vertrauliches „Du“ gefragt)'
          : 'Anrede/Ton zu informell (hier ist „Sie“ gefragt)'
      );
    }
    if (connectorMatches.length < 2) {
      issueListEn.push(
        'too few B1 connectors (add weil, deshalb, außerdem, obwohl)'
      );
      issueListDe.push(
        'zu wenige B1-Konnektoren (z. B. weil, deshalb, außerdem, obwohl)'
      );
    }
  }

  const isStrong = !isUnanswered && issueListEn.length === 0 && rubricTotal >= 36;

  const shortMistake = isUnanswered
    ? isEn
      ? 'No email/letter text was submitted, so Writing scores 0 / 45 points.'
      : 'Es wurde kein Brief bzw. keine E-Mail abgegeben (0 / 45 Punkte).'
    : issueListEn.length > 0
      ? isEn
        ? `Main areas to fix: ${issueListEn.join('; ')}.`
        : `Hauptfehler / Lücken: ${issueListDe.join('; ')}.`
      : null;

  const formatReqEn = needsSubject
    ? 'Subject (Betreff), greeting, 4 connected paragraphs, and closing'
    : needsDate
      ? 'Place + Date, greeting, 4 connected paragraphs, and closing'
      : 'Greeting, 4 connected paragraphs, and closing';
  const formatReqDe = needsSubject
    ? 'Betreff, Anrede, gegliederte Absätze und Grußformel'
    : needsDate
      ? 'Ort + Datum, Anrede, gegliederte Absätze und Grußformel'
      : 'Anrede, gegliederte Absätze und Grußformel';

  const shortSolution = isEn
    ? `Write a ${isInformal ? 'friendly informal (Du)' : 'polite semi-formal (Sie)'} reply to ${prompt.senderName} (${prompt.targetWordsMin}–${prompt.targetWordsMax} words) with ${formatReqEn}, covering all ${prompt.leitpunkte.length} Leitpunkte cleanly (see B1 Model Solution).`
    : `Schreiben Sie eine ${isInformal ? 'persönliche Antwort (Du-Form)' : 'höfliche Antwort (Sie-Form)'} an ${prompt.senderName} (${prompt.targetWordsMin}–${prompt.targetWordsMax} Wörter) mit ${formatReqDe} und allen ${prompt.leitpunkte.length} Leitpunkten (siehe B1-Musterlösung).`;

  const mistakeDetail = isUnanswered
    ? isEn
      ? `Leaving Writing blank costs all 45 points (20% of the written exam). Even a short structured reply addressing the 4 Leitpunkte with greeting and closing earns valuable partial points.`
      : `Ohne Text gehen alle 45 Punkte verloren. Schon eine klar gegliederte Antwort zu allen 4 Leitpunkten mit Anrede und Gruß sichert wichtige Punkte.`
    : issueListEn.length > 0
      ? isEn
        ? `Current writing score estimate: ${rubricTotal} / 45 pts (${analysis.wordCount} words). Fix these concrete points to score higher: ${issueListEn.join('; ')}.`
        : `Aktuelle Bewertung: ${rubricTotal} / 45 Pkt. (${analysis.wordCount} Wörter). Prüfen und verbessern Sie diese Punkte: ${issueListDe.join('; ')}.`
      : isEn
        ? `Strong B1 structure (${rubricTotal} / 45 pts, ${analysis.wordCount} words). Double-check verb conjugation, noun capitalization, and subordinate-clause word order to reach full A (5.0 / 5.0) accuracy.`
        : `Gute B1-Grundstruktur (${rubricTotal} / 45 Pkt., ${analysis.wordCount} Wörter). Prüfen Sie Verbkonjugation, Großschreibung und Nebensatzstellung für die volle Punktzahl.`;

  const sampleIntro = isInformal
    ? needsDate
      ? `Ort, den … / Liebe(r) ${prompt.senderName},`
      : `Betreff: … / Liebe(r) ${prompt.senderName},`
    : `Sehr geehrte(r) …,`;

  const solutionDetail = isEn
    ? `Compare your draft side-by-side with the B1 Model Solution. It opens with ${sampleIntro}, devotes one logical sentence group per Leitpunkt, uses B1 connectors (${sampleConnectors.join(', ') || 'weil, deshalb, außerdem'}), and closes appropriately for „${prompt.register}“ register.`
    : `Vergleichen Sie Ihren Entwurf direkt mit der Musterlösung. Sie beginnt passend mit „${sampleIntro}“, beantwortet jeden Leitpunkt in klaren Absätzen, nutzt B1-Konnektoren (${sampleConnectors.join(', ') || 'weil, deshalb, außerdem'}) und schließt stilgerecht.`;

  const grammarHint = isEn
    ? isInformal
      ? `Register & Verb Conjugation (Informal Du): Address ${prompt.senderName} as „du/dir/dich“ with 2nd-person verbs ending in -st (e.g. „du hast“, „kannst du…“, „wenn du möchtest“). Keep conjugated verbs at the END after „weil / dass / obwohl / wenn“ (e.g. „…weil ich bald nach Deutschland komme“) and in Position 2 after adverbs („Deshalb fahre ich mit dem Zug“).`
      : `Register & Verb Conjugation (Formal Sie): Address the recipient with capitalized „Sie/Ihr/Ihnen“ and plural verb endings -en (e.g. „Könnten Sie mir bitte mitteilen…“). Place the conjugated verb at the END after „weil / dass / obwohl“.`
    : isInformal
      ? `Register & Verbkonjugation (Du-Form): Nutzen Sie konsequent „du / dir / dich / dein“ mit der Endung -st (z. B. „wie geht es dir“, „kannst du“, „hättest du Lust“). Nach „weil / dass / obwohl / wenn“ steht das konjugierte Verb am Satzende („…weil wir uns lange nicht gesehen haben“); nach „Deshalb / Außerdem“ folgt direkt das Verb (Position 2).`
      : `Register & Verbkonjugation (Sie-Form): Nutzen Sie konsequent großgeschriebenes „Sie / Ihnen / Ihr“ mit Verbendung -en (z. B. „Könnten Sie…“). Im Nebensatz mit „weil / dass / obwohl“ steht das konjugierte Verb am Ende.`;

  const checklistBreakdown: StructuredQuestionExplanation['checklistBreakdown'] = [
    ...leitpunktChecks.map((lp) => ({
      label: isEn ? `Leitpunkt ${lp.index}` : `Leitpunkt ${lp.index}`,
      status: (lp.covered ? 'good' : isUnanswered ? 'miss' : 'warn') as
        | 'good'
        | 'warn'
        | 'miss',
      note: lp.covered
        ? isEn
          ? `Addressed topic: „${lp.bullet}“`
          : `Stichwort/Bezug erkannt: „${lp.bullet}“`
        : isEn
          ? `Make sure your text clearly answers: „${lp.bullet}“`
          : `Bitte diesen Punkt explizit ausformulieren: „${lp.bullet}“`,
    })),
    {
      label: isEn ? 'Word Count & Paragraphs' : 'Textlänge & Absätze',
      status:
        analysis.wordCount >= prompt.targetWordsMin && analysis.hasParagraphStructure
          ? 'good'
          : isUnanswered
            ? 'miss'
            : 'warn',
      note: isEn
        ? `${analysis.wordCount} words (target ${prompt.targetWordsMin}–${prompt.targetWordsMax}); ${analysis.hasParagraphStructure ? 'multi-paragraph layout detected' : 'split into intro, body paragraphs, and closing'}.`
        : `${analysis.wordCount} Wörter (Ziel ca. ${prompt.targetWordsMin}–${prompt.targetWordsMax}); ${analysis.hasParagraphStructure ? 'Absatzgliederung vorhanden' : 'bitte in Einleitung, Hauptteil und Schluss gliedern'}.`,
    },
    {
      label: isEn ? 'Greeting, Format & Closing' : 'Anrede, Format & Gruß',
      status:
        analysis.hasGreeting &&
        analysis.hasClosing &&
        !hasFormalMixup &&
        (!needsDate || hasDate) &&
        (!needsSubject || hasSubject)
          ? 'good'
          : isUnanswered
            ? 'miss'
            : 'warn',
      note: isEn
        ? `Greeting: ${analysis.hasGreeting ? 'Yes' : 'Missing'} · Closing: ${analysis.hasClosing ? 'Yes' : 'Missing'}${needsDate ? ` · Date: ${hasDate ? 'Yes' : 'Recommended'}` : ''}${needsSubject ? ` · Subject (Betreff): ${hasSubject ? 'Yes' : 'Recommended'}` : ''}${hasFormalMixup ? ` · Register mismatch (use ${isInformal ? 'informal Du' : 'formal Sie'})` : ''}.`
        : `Anrede: ${analysis.hasGreeting ? 'Ja' : 'Fehlt'} · Gruß: ${analysis.hasClosing ? 'Ja' : 'Fehlt'}${needsDate ? ` · Datum: ${hasDate ? 'Ja' : 'Empfohlen'}` : ''}${needsSubject ? ` · Betreff: ${hasSubject ? 'Ja' : 'Empfohlen'}` : ''}${hasFormalMixup ? ` · Registerfehler (bitte ${isInformal ? 'Du-Form' : 'Sie-Form'} nutzen)` : ''}.`,
    },
    {
      label: isEn ? 'Connectors & B1 Grammar' : 'Konnektoren & B1-Grammatik',
      status: connectorMatches.length >= 2 ? 'good' : isUnanswered ? 'miss' : 'warn',
      note: isEn
        ? connectorMatches.length > 0
          ? `Connectors used: ${connectorMatches.join(', ')}. Model uses: ${sampleConnectors.join(', ') || 'weil, deshalb, außerdem'}.`
          : `No key B1 connectors detected. Add linking words like ${sampleConnectors.join(', ') || 'weil, denn, deshalb, außerdem'}.`
        : connectorMatches.length > 0
          ? `Verwendete Konnektoren: ${connectorMatches.join(', ')}. Musterlösung nutzt: ${sampleConnectors.join(', ') || 'weil, deshalb, außerdem'}.`
          : `Keine B1-Konnektoren erkannt. Nutzen Sie Verbindungen wie ${sampleConnectors.join(', ') || 'weil, denn, deshalb, außerdem'}.`,
    },
    {
      label: isEn ? 'telc B1 Rubric Breakdown' : 'telc B1 Bewertungsraster',
      status: rubricTotal >= 36 ? 'good' : rubricTotal >= 24 ? 'warn' : 'miss',
      note: isEn
        ? `I. Task (Aufgabenbewältigung): ${rubric.aufgabenbewaeltigung}/5 (${rubric.aufgabenbewaeltigung * 3}/15) · II. Coherence (Gestaltung): ${rubric.kommunikativeGestaltung}/5 (${rubric.kommunikativeGestaltung * 3}/15) · III. Grammar/Vocab (Formale Richtigkeit): ${rubric.formaleRichtigkeit}/5 (${rubric.formaleRichtigkeit * 3}/15) -> Total ${rubricTotal}/45 pts.`
        : `I. Aufgabenbewältigung: ${rubric.aufgabenbewaeltigung}/5 (${rubric.aufgabenbewaeltigung * 3}/15) · II. Kommunikative Gestaltung: ${rubric.kommunikativeGestaltung}/5 (${rubric.kommunikativeGestaltung * 3}/15) · III. Formale Richtigkeit: ${rubric.formaleRichtigkeit}/5 (${rubric.formaleRichtigkeit * 3}/15) -> Gesamt ${rubricTotal}/45 Pkt.`,
    },
  ];

  return {
    isCorrect: isStrong,
    isUnanswered,
    shortMistake,
    shortSolution,
    topicBadge: isEn
      ? 'Writing Task (Schriftlicher Ausdruck)'
      : 'Schriftlicher Ausdruck (Brief/E-Mail)',
    mistakeDetail,
    solutionDetail,
    grammarHint,
    checklistBreakdown,
  };
}
