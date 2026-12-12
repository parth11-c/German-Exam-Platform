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
import { EN_HV_EXPLANATIONS } from '@/lib/pdf-bank/en-hv';
import { EN_LV1_EXPLANATIONS } from '@/lib/pdf-bank/en-lv1';
import { EN_LV2_EXPLANATIONS } from '@/lib/pdf-bank/en-lv2';
import { EN_LV3_EXPLANATIONS } from '@/lib/pdf-bank/en-lv3';
import { EN_SB_EXPLANATIONS } from '@/lib/pdf-bank/en-sb';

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

function toEnglishExplanation(
  rawDe: string,
  lookup: Record<string, string>
): string {
  return lookup[rawDe] ?? lookup[rawDe.trim()] ?? rawDe;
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
  grammarHint?: string;
}

/**
 * Turns German grammar rule notes into short, memorable plain-English tips.
 */
function diagnoseGrammarTip(
  rawExplanationDe: string,
  correctWord: string,
  userWord: string
): GrammarDiagnosis {
  const exp = rawExplanationDe.toLowerCase();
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
    let grammarHint: string;

    if (
      cor === 'war' ||
      cor === 'wäre' ||
      cor === 'würde' ||
      cor === 'wurde' ||
      usr === 'war' ||
      usr === 'wäre' ||
      usr === 'würde' ||
      usr === 'wurde'
    ) {
      grammarHint =
        'Memory trick: "war" = real past ("was"). Add an umlaut "wäre" = wish/daydream ("would be"). "würde" = "would" + action verb at the end. "wurde" = "became" or past passive.';
    } else if (cor.startsWith('möcht') || usr.startsWith('möcht')) {
      grammarHint =
        'Quick pattern for "möchte" (would like): ich möchte · du möchtest · er/sie/es/man möchte · wir/Sie möchten · ihr möchtet.';
    } else if (exp.includes('perfekt') || exp.includes('partizip')) {
      grammarHint =
        'Past tense recipe: helper verb ("haben" or "sein" — use "sein" for movement or change of state!) + "ge-..." past participle parked at the very end.';
    } else if (exp.includes('infinitiv')) {
      grammarHint =
        'Two-verb handshake: modal verbs (kann, muss, darf, möchte) and "würde" push the second verb straight to the end in its basic dictionary form (no "zu").';
    } else {
      grammarHint =
        'Subject-verb match: line up the verb ending with who acts — ich (-e), du (-st), er/sie/es/man (-t), wir/Sie/they (-en), ihr (-t), and check past vs. present time.';
    }

    return {
      topicBadge: 'Verb & Tense',
      grammarHint,
    };
  }

  // 2. Clause connectors & word order
  if (
    /\b(konjunktion|nebensatz|hauptsatz|objektsatz|konditionalsatz|konzessiv|finalsatz|zielsatz|fragesatz|adverb|verb am ende|satzanfang)\b/.test(
      exp
    ) ||
    /^(dass|weil|obwohl|falls|wenn|ob|trotzdem|deswegen|deshalb|außerdem|damit|aber|oder|sondern|denn)$/i.test(
      cor
    )
  ) {
    return {
      topicBadge: 'Connectors & Word Order',
      grammarHint:
        'Verb-position cheat code: Glue words like "weil, dass, obwohl, wenn, damit" kick the conjugated verb to the VERY END. "Deshalb, trotzdem, außerdem" put the verb right in slot #2 — and "aber, denn, und, oder, sondern" leave word order untouched!',
    };
  }

  // 3. Case, prepositions, articles, pronouns, adjective endings
  if (
    /\b(nominativ|akkusativ|dativ|genitiv|artikel|adjektivendung|relativpronomen|pronominaladverb|rektion|ortsangabe|wo\?|wohin\?|maskulinum|femininum|neutrum|plural|präposition)\b/.test(
      exp
    )
  ) {
    let grammarHint: string;
    if (
      exp.includes('wo?') ||
      /\b(im|am|ins|zum)\b/.test(cor) ||
      /(„(in|an|auf|unter|über|vor|hinter|neben|zwischen)“|\b(in|an|auf|unter|über|vor|hinter|neben|zwischen)\b).*(dativ|akkusativ)/.test(
        exp
      )
    ) {
      grammarHint =
        'Still vs. Moving trick: Ask "Where is it parked?" (stationary) -> Dativ ("im / meinem / Ihrem"). Ask "Where is it heading?" (movement) -> Akkusativ ("ins / mein / Ihr").';
    } else if (exp.includes('genitiv')) {
      grammarHint =
        '"Because of / during / despite" triggers (wegen, während, trotz): masculine & neuter nouns take "des" (+ -s/-es on the noun); feminine & plural take "der" or "-er" (like "trotz unserer").';
    } else if (exp.includes('adjektivendung') || exp.includes('ohne artikel')) {
      grammarHint =
        'Adjective ending shortcut: When a "der/ein" word already signals Dativ or plural, the adjective chills out with "-en". With NO article in front, the adjective carries the strong ending itself (like "Mit freundlichen Grüßen").';
    } else {
      grammarHint =
        'Preposition GPS: "mit, bei, seit, von, zu, aus, nach" ALWAYS take Dativ; "für, durch, ohne, gegen, um" ALWAYS take Akkusativ.';
    }

    return {
      topicBadge: 'Case & Endings',
      grammarHint,
    };
  }

  // 4. Vocabulary / Fixed expressions
  return {
    topicBadge: 'Word Choice',
    grammarHint:
      'Look at the whole phrase rather than one word at a time — watch for German verb+preposition pairs (like "warten auf", "sich freuen über") and time markers.',
  };
}

/**
 * Gives a crisp 1-liner comparing common B1 confusable word pairs when wrong.
 */
function buildQuickPairTrap(userWord: string, corWord: string): string | null {
  const u = userWord.trim().toLowerCase();
  const c = corWord.trim().toLowerCase();
  if (!u || !c || u === c) return null;

  const pair = [u, c].sort().join('|');

  const traps: Record<string, string> = {
    'war|wäre': '"war" = actually happened ("was"); "wäre" = hypothetical/wish ("would be").',
    'würde|wurde': '"wurde" = real past ("became / was done"); "würde" = "would" (+ infinitive).',
    'denn|weil': 'Both mean "because", but "weil" sends the verb to the end while "denn" keeps normal word order.',
    'deshalb|obwohl': '"obwohl" = "although" (contrast, verb at end); "deshalb" = "therefore" (result, verb next).',
    'als|wenn': 'In the past: "als" = single completed event; "wenn" = repeated event ("whenever") or present/future "if/when".',
    'am|im': 'Time cheat code: "am" goes with days/dates (am Montag); "im" goes with months/seasons (im Juli, im Sommer).',
    'am|um': '"um" = exact clock time (um 15 Uhr); "am" = days & parts of day (am Morgen).',
    'seit|vor': '"seit" = started in the past and STILL happening now; "vor" = finished "... ago".',
    'für|seit': '"für" = planned duration ("for 2 weeks"); "seit" = ongoing since a point in the past.',
    'dass|das': '"das" = article/pronoun ("the / that thing"); "dass" = glue word ("that...") kicking the verb to the end.',
    'ihm|ihn': '"ihn" = Akkusativ ("him" direct object); "ihm" = Dativ ("to/for him").',
    'ihr|ihm': '"ihm" = Dativ masculine/neuter ("to him"); "ihr" = Dativ feminine ("to her") or plural "you".',
    'kein|nicht': 'Negation rule: "kein" negates nouns ("kein Geld"); "nicht" negates verbs, adjectives, or whole phrases.',
    'nach|zu': 'Direction tip: "nach" = cities/countries without articles + "nach Hause"; "zu" = people, shops, events ("zum Arzt", "zur Party").',
  };

  return traps[pair] ?? null;
}

export function buildSb1Explanation(
  gap: Sb1Gap,
  paragraphs: string[],
  answers: Record<string, string>,
  allItems: Sb1Gap[],
  _isEn: boolean = true
): StructuredQuestionExplanation {
  void _isEn;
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

  const enSolution = toEnglishExplanation(gap.explanation, EN_SB_EXPLANATIONS);
  const diag = diagnoseGrammarTip(gap.explanation, corWord, userWord);
  const pairTrap = !isCorrect && !isUnanswered ? buildQuickPairTrap(userWord, corWord) : null;

  const shortMistake = isCorrect
    ? null
    : isUnanswered
      ? `Skipped — you left this gap blank. "${corWord}" (${corAns.toUpperCase()}) belongs here.`
      : `You picked "${userWord}" (${userAns.toUpperCase()}), whereas "${corWord}" (${corAns.toUpperCase()}) fits the grammar slot.`;

  const mistakeDetail = isCorrect
    ? null
    : pairTrap
      ? `Common mix-up: ${pairTrap}`
      : null;

  return {
    isCorrect,
    isUnanswered,
    shortMistake,
    shortSolution: enSolution,
    topicBadge: diag.topicBadge,
    sentenceWithUser,
    sentenceWithCorrect,
    mistakeDetail,
    solutionDetail: '',
    grammarHint: diag.grammarHint,
  };
}

export function buildSb2Explanation(
  gap: Sb2Gap,
  paragraphs: string[],
  wordBank: Sb2WordOption[],
  answers: Record<string, string>,
  _isEn: boolean = true
): StructuredQuestionExplanation {
  void _isEn;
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

  const enSolution = toEnglishExplanation(gap.explanation, EN_SB_EXPLANATIONS);
  const diag = diagnoseGrammarTip(gap.explanation, corWord, userWord);
  const pairTrap = !isCorrect && !isUnanswered ? buildQuickPairTrap(userWord, corWord) : null;

  const shortMistake = isCorrect
    ? null
    : isUnanswered
      ? `Skipped — no word from the bank was dropped in. "${corWord}" (${corAns.toUpperCase()}) fits here.`
      : `You placed "${userWord}" (${userAns.toUpperCase()}), which clashes with the sentence — "${corWord}" (${corAns.toUpperCase()}) is the match.`;

  const mistakeDetail = isCorrect
    ? null
    : pairTrap
      ? `Common mix-up: ${pairTrap}`
      : !isUnanswered
        ? `Tip for word-bank gaps: Check whether the gap needs a noun, verb, preposition, or connector — "${userWord}" fits a different slot in the text.`
        : null;

  return {
    isCorrect,
    isUnanswered,
    shortMistake,
    shortSolution: enSolution,
    topicBadge: diag.topicBadge,
    sentenceWithUser,
    sentenceWithCorrect,
    mistakeDetail,
    solutionDetail: '',
    grammarHint: diag.grammarHint,
  };
}

export function buildLv1Explanation(
  item: Lv1TextItem,
  headlines: Lv1Headline[],
  allItems: Lv1TextItem[],
  answers: Record<string, string>,
  _isEn: boolean = true
): StructuredQuestionExplanation {
  void _isEn;
  const userAns = norm(answers[String(item.itemNumber)]);
  const corAns = norm(item.correctOption);
  const isCorrect = Boolean(userAns && userAns === corAns);
  const isUnanswered = !userAns;

  const headlineMap = new Map(headlines.map((h) => [h.id.toLowerCase(), h.text]));
  const userHeadline = userAns ? headlineMap.get(userAns) : undefined;
  const corHeadline = headlineMap.get(corAns);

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
      shortMistake = `Left blank — no headline was matched to Text ${item.itemNumber}.`;
    } else if (belongsToItem) {
      shortMistake = `Headline ${userAns.toUpperCase()} actually belongs to Text ${belongsToItem.itemNumber}, not Text ${item.itemNumber}.`;
      mistakeDetail = `Why it tricked you: You picked "${userHeadline ?? userAns.toUpperCase()}", which fits Text ${belongsToItem.itemNumber}. Match the BIG takeaway of the entire paragraph rather than a single catchword.`;
    } else {
      shortMistake = `Headline ${userAns.toUpperCase()} is a decoy — it twists or misses the core topic of Text ${item.itemNumber}.`;
      mistakeDetail = `Trap check: "${userHeadline ?? userAns.toUpperCase()}" is one of the 5 extra distractor headlines designed to sound similar while missing a key point.`;
    }
  }

  const enSolution = toEnglishExplanation(item.explanation, EN_LV1_EXPLANATIONS);

  return {
    isCorrect,
    isUnanswered,
    shortMistake,
    shortSolution: enSolution,
    topicBadge: 'Headline Match',
    mistakeDetail,
    solutionDetail: corHeadline
      ? `Winning headline (${corAns.toUpperCase()}): "${corHeadline}"`
      : '',
  };
}

export function buildLv2Explanation(
  q: Lv2Question,
  answers: Record<string, string>,
  _isEn: boolean = true
): StructuredQuestionExplanation {
  void _isEn;
  const userAns = norm(answers[String(q.itemNumber)]);
  const corAns = norm(q.correctOption);
  const isCorrect = Boolean(userAns && userAns === corAns);
  const isUnanswered = !userAns;

  const userOpt = q.options.find((o) => o.id === userAns);
  const corOpt = q.options.find((o) => o.id === corAns);

  const shortMistake = isCorrect
    ? null
    : isUnanswered
      ? `Left blank — option ${corAns.toUpperCase()} matches what the article says.`
      : `You picked ${userAns.toUpperCase()} ("${userOpt?.text ?? ''}"), which either twists a detail or isn't supported by the article.`;

  const mistakeDetail = isCorrect
    ? null
    : isUnanswered
      ? `Reading tip: Scan the article for keywords from the question stem — telc Reading Part 2 questions almost always follow the exact paragraph order.`
      : `Why ${userAns.toUpperCase()} was a trap: telc distractors often borrow familiar words from the text while flipping "always/never", time frames, or who did what. Compare with ${corAns.toUpperCase()} ("${corOpt?.text ?? ''}").`;

  const enSolution = toEnglishExplanation(q.explanation, EN_LV2_EXPLANATIONS);

  return {
    isCorrect,
    isUnanswered,
    shortMistake,
    shortSolution: enSolution,
    topicBadge: 'Article Details',
    mistakeDetail,
    solutionDetail: '',
  };
}

export function buildLv3Explanation(
  sit: Lv3Situation,
  ads: Lv3Ad[],
  allSituations: Lv3Situation[],
  answers: Record<string, string>,
  _isEn: boolean = true
): StructuredQuestionExplanation {
  void _isEn;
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
      shortMistake = `Left blank — no ad (or X) was chosen for Situation ${sit.itemNumber}.`;
      mistakeDetail =
        'Checklist habit: Tick off EVERY must-have in the prompt (price, day/time, location, age/level). If even one requirement fails across all ads, pick X!';
    } else if (userAns === 'x') {
      shortMistake = `You picked X ("no ad fits"), but Ad ${corAns.toUpperCase()} ("${corAd?.title ?? ''}") actually checks every box.`;
      mistakeDetail = `Wait before marking X: Ad ${corAns.toUpperCase()} ("${corAd?.title ?? ''}") covers all requirements once you read the fine print below.`;
    } else if (corAns === 'x') {
      shortMistake = `Ad ${userAns.toUpperCase()} ("${userAd?.title ?? ''}") looks close, but breaks a deal-breaker requirement — so X ("none fit") wins.`;
      mistakeDetail = `Near-miss trap: Telc puts one "almost perfect" ad in Part 3 that matches the topic but fails on timing, price, city, or audience. Compare the ad text below!`;
    } else if (belongsToOtherSit) {
      shortMistake = `Ad ${userAns.toUpperCase()} ("${userAd?.title ?? ''}") actually belongs to Situation ${belongsToOtherSit.itemNumber}, not here.`;
      mistakeDetail = `Swapped match: Your pick ${userAns.toUpperCase()} solves Situation ${belongsToOtherSit.itemNumber}. Compare your pick against winning Ad ${corAns.toUpperCase()} below.`;
    } else {
      shortMistake = `Ad ${userAns.toUpperCase()} ("${userAd?.title ?? ''}") misses one key requirement, while Ad ${corAns.toUpperCase()} ("${corAd?.title ?? ''}") ticks every box.`;
      mistakeDetail = `Read the small print: Both ads share the same theme, so spot the single requirement (price, schedule, level, or place) that disqualifies Ad ${userAns.toUpperCase()} below.`;
    }
  }

  const enSolution = toEnglishExplanation(sit.explanation, EN_LV3_EXPLANATIONS);

  return {
    isCorrect,
    isUnanswered,
    shortMistake,
    shortSolution: enSolution,
    topicBadge: 'Ad Matching',
    mistakeDetail,
    solutionDetail: '',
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
  _isEn: boolean = true
): StructuredQuestionExplanation {
  void _isEn;
  const userAns = norm(answers[String(item.itemNumber)]);
  const corAns = norm(item.correctOption);
  const isCorrect = Boolean(userAns && userAns === corAns);
  const isUnanswered = !userAns;

  const labelRf = (code: string) =>
    code === 'r' ? 'R (True)' : code === 'f' ? 'F (False)' : '';

  const shortMistake = isCorrect
    ? null
    : isUnanswered
      ? `Left blank — neither True (R) nor False (F) was selected (Answer: ${labelRf(corAns)}).`
      : `You marked ${labelRf(userAns)}, but the audio actually says ${labelRf(corAns)}.`;

  const mistakeDetail =
    isCorrect || isUnanswered
      ? null
      : 'Listening trick: telc loves flipping one detail — a negation ("nicht/kein"), a different day or price, or who does the action. Check the audio proof snippet below!';

  const enSolution = toEnglishExplanation(item.explanation, EN_HV_EXPLANATIONS);

  return {
    isCorrect,
    isUnanswered,
    shortMistake,
    shortSolution: enSolution,
    topicBadge: 'Listening Proof',
    mistakeDetail,
    solutionDetail: '',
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
  _isEn: boolean = true
): StructuredQuestionExplanation {
  void _isEn;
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

  const issueList: string[] = [];
  if (!isUnanswered) {
    if (missingBullets.length > 0) {
      issueList.push(
        `make sure all ${prompt.leitpunkte.length} prompt bullets are clearly answered (${missingBullets.length} look missing or very brief)`
      );
    }
    if (analysis.wordCount < prompt.targetWordsMin) {
      issueList.push(
        `add more detail (${analysis.wordCount} / ${prompt.targetWordsMin}+ target words)`
      );
    }
    if (!analysis.hasGreeting) {
      issueList.push('add an opening greeting (e.g. "Liebe(r) ..." / "Sehr geehrte(r) ...")');
    }
    if (!analysis.hasClosing) {
      issueList.push('add a sign-off + your name at the end');
    }
    if (needsDate && !hasDate) {
      issueList.push('include the place + date at the top');
    }
    if (hasFormalMixup) {
      issueList.push(
        isInformal
          ? 'switch from formal "Sie" to friendly "Du" phrasing'
          : 'switch from casual "Du" to polite "Sie" phrasing'
      );
    }
    if (connectorMatches.length < 2) {
      issueList.push('weave in at least 2 linking words (like "weil", "deshalb", "außerdem")');
    }
  }

  const isStrong = !isUnanswered && issueList.length === 0 && rubricTotal >= 36;

  const shortMistake = isUnanswered
    ? 'Blank submission — writing scores 0 / 45 points when left empty.'
    : issueList.length > 0
      ? `Quick ways to raise your score: ${issueList.join('; ')}.`
      : null;

  const formatReq = needsSubject
    ? 'Subject line ("Betreff:"), greeting, clear paragraphs, and sign-off'
    : needsDate
      ? 'Place + Date, greeting, clear paragraphs, and sign-off'
      : 'Greeting, clear paragraphs, and sign-off';

  const shortSolution = `Target ${prompt.targetWordsMin}–${prompt.targetWordsMax} words in a ${isInformal ? 'friendly casual "Du" tone' : 'polite formal "Sie" tone'} to ${prompt.senderName}: ${formatReq}, answering every prompt bullet cleanly.`;

  const mistakeDetail = isUnanswered
    ? 'Quick exam hack: Never leave Writing blank! Even 6–8 simple, clear sentences covering the 4 bullets with a greeting and sign-off score valuable partial points.'
    : issueList.length > 0
      ? `You're currently rated ${rubricTotal} / 45 pts (${analysis.wordCount} words). Fixing the flagged items in the checklist below is the fastest way to jump a grade band.`
      : `Solid B1 response (${rubricTotal} / 45 pts, ${analysis.wordCount} words)! Give verb endings, noun capitalization, and "weil/dass" word order one final polish to aim for full marks.`;

  const sampleIntro = isInformal
    ? needsDate
      ? `Ort, den … / Liebe(r) ${prompt.senderName},`
      : `Betreff: … / Liebe(r) ${prompt.senderName},`
    : `Sehr geehrte(r) …,`;

  const solutionDetail = `Winning blueprint: Open with "${sampleIntro}", write 2–3 sentences per prompt bullet linked with B1 connectors (${sampleConnectors.slice(0, 4).join(', ') || 'weil, deshalb, außerdem'}), and finish with a matching ${isInformal ? 'warm' : 'polite'} closing.`;

  const grammarHint = isInformal
    ? `Du-mode cheat code: Use "du / dir / dich / dein" with "-st" verb endings ("du hast", "kannst du...", "wenn du möchtest"). Glue words like "weil / dass / obwohl / wenn" push the verb to the VERY END ("...weil ich bald komme"), while "Deshalb / Außerdem" put the verb right in spot #2 ("Deshalb komme ich mit").`
    : `Sie-mode cheat code: Capitalize "Sie / Ihr / Ihnen" and keep verbs in "-en" form ("Könnten Sie bitte...", "Ich würde Ihnen gern..."). After "weil / dass / obwohl / wenn", park the conjugated verb at the very end.`;

  const checklistBreakdown: StructuredQuestionExplanation['checklistBreakdown'] = [
    ...leitpunktChecks.map((lp) => ({
      label: `Bullet ${lp.index}`,
      status: (lp.covered ? 'good' : isUnanswered ? 'miss' : 'warn') as
        | 'good'
        | 'warn'
        | 'miss',
      note: lp.covered
        ? `Covered: "${lp.bullet}"`
        : `Make sure you clearly address: "${lp.bullet}"`,
    })),
    {
      label: 'Length & Layout',
      status:
        analysis.wordCount >= prompt.targetWordsMin && analysis.hasParagraphStructure
          ? 'good'
          : isUnanswered
            ? 'miss'
            : 'warn',
      note: `${analysis.wordCount} words written (sweet spot: ${prompt.targetWordsMin}–${prompt.targetWordsMax}); ${analysis.hasParagraphStructure ? 'split into clean paragraphs' : 'break your reply into intro, body, and sign-off paragraphs'}.`,
    },
    {
      label: 'Opening, Sign-off & Tone',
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
      note: `Greeting: ${analysis.hasGreeting ? 'Yes' : 'Missing'} · Sign-off: ${analysis.hasClosing ? 'Yes' : 'Missing'}${needsDate ? ` · Date: ${hasDate ? 'Yes' : 'Add at top'}` : ''}${needsSubject ? ` · Subject: ${hasSubject ? 'Yes' : 'Add "Betreff:"'}` : ''}${hasFormalMixup ? ` · Tone mix-up (stick to ${isInformal ? 'Du' : 'Sie'})` : ''}.`,
    },
    {
      label: 'Linking Words (Connectors)',
      status: connectorMatches.length >= 2 ? 'good' : isUnanswered ? 'miss' : 'warn',
      note:
        connectorMatches.length > 0
          ? `Used: ${connectorMatches.join(', ')}. Great extras from model: ${sampleConnectors.join(', ') || 'weil, deshalb, außerdem'}.`
          : `None spotted yet — drop in B1 connectors like ${sampleConnectors.join(', ') || 'weil, denn, deshalb, außerdem'} to sound natural.`,
    },
    {
      label: 'Rubric Score Breakdown (45 pts)',
      status: rubricTotal >= 36 ? 'good' : rubricTotal >= 24 ? 'warn' : 'miss',
      note: `Task Coverage: ${rubric.aufgabenbewaeltigung}/5 (${rubric.aufgabenbewaeltigung * 3}/15) · Flow & Structure: ${rubric.kommunikativeGestaltung}/5 (${rubric.kommunikativeGestaltung * 3}/15) · Grammar & Vocab: ${rubric.formaleRichtigkeit}/5 (${rubric.formaleRichtigkeit * 3}/15) -> ${rubricTotal} / 45 pts.`,
    },
  ];

  return {
    isCorrect: isStrong,
    isUnanswered,
    shortMistake,
    shortSolution,
    topicBadge: 'Writing Coach',
    mistakeDetail,
    solutionDetail,
    grammarHint,
    checklistBreakdown,
  };
}
