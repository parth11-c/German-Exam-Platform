import type {
  AttemptRecord,
  ExamCategory,
  ExamPartId,
  OralScoreInput,
  ScoreSummary,
  SectionScoreDetail,
  TelcB1ExamContent,
  WritingAutoAnalysis,
  WritingPrompt,
  WritingRubric,
} from '@/types/exam';
import { getCategorySpec } from './exam-categories';

export function getExamPartMaxPoints(
  content: TelcB1ExamContent
): Record<ExamPartId, number> {
  return {
    lv1: content.lv1.items.length * 5,
    lv2: content.lv2.items.length * 5,
    lv3: content.lv3.items.length * 2.5,
    sb1: content.sb1.items.length * 1.5,
    sb2: content.sb2.items.length * 1.5,
    hv1: content.hv1.items.length * 5,
    hv2: content.hv2.items.length * 2.5,
    hv3: content.hv3.items.length * 5,
    sa: content.sa.leitpunkte.length <= 3 ? 27 : 45,
  };
}

export function getExamCategoryPointSummary(
  content: TelcB1ExamContent,
  category: ExamCategory
): {
  partMaxPoints: Record<ExamPartId, number>;
  maxPoints: number;
  passThreshold: number;
  readingLanguageMax: number;
  listeningMax: number;
  writingMax: number;
} {
  const partMaxPoints = getExamPartMaxPoints(content);
  const spec = getCategorySpec(category);
  const readingLanguageMax =
    partMaxPoints.lv1 +
    partMaxPoints.lv2 +
    partMaxPoints.lv3 +
    partMaxPoints.sb1 +
    partMaxPoints.sb2;
  const listeningMax =
    partMaxPoints.hv1 + partMaxPoints.hv2 + partMaxPoints.hv3;
  const writingMax = partMaxPoints.sa;
  const maxPoints =
    category === 'lesen'
      ? partMaxPoints.lv1 + partMaxPoints.lv2 + partMaxPoints.lv3
      : category === 'grammar'
        ? partMaxPoints.sb1 + partMaxPoints.sb2
        : category === 'listening'
          ? listeningMax
          : category === 'writing'
            ? writingMax
            : readingLanguageMax + listeningMax + writingMax;
  const passThreshold =
    maxPoints === spec.maxPoints
      ? spec.passThreshold
      : Math.round(maxPoints * 0.6 * 10) / 10;

  return {
    partMaxPoints,
    maxPoints,
    passThreshold,
    readingLanguageMax,
    listeningMax,
    writingMax,
  };
}

export type ScoreTier = 'low' | 'enough' | 'good';

export interface ScoreTierResult {
  tier: ScoreTier;
  percentage: number;
  labelDe: string;
  labelEn: string;
}

export interface AttemptScoreDisplay {
  points: number;
  maxPoints: number;
  passThreshold: number;
  tierInfo: ScoreTierResult;
}

/**
 * Classify marks into three performance tiers:
 * - 'low' (red): below official 60% pass threshold
 * - 'enough' (yellowish orange): passing score (>= passThreshold and < 80%)
 * - 'good' (green): strong score (>= 80%, matching telc "gut" / "sehr gut")
 */
export function getScoreTier(
  points: number,
  maxPoints: number,
  passThreshold: number
): ScoreTierResult {
  const safeMax = maxPoints > 0 ? maxPoints : 1;
  const ratio = points / safeMax;
  const percentage = Math.round(ratio * 100);

  if (points < passThreshold) {
    return {
      tier: 'low',
      percentage,
      labelDe: 'Zu wenig',
      labelEn: 'Low',
    };
  }

  if (ratio < 0.8) {
    return {
      tier: 'enough',
      percentage,
      labelDe: 'Ausreichend',
      labelEn: 'Enough',
    };
  }

  return {
    tier: 'good',
    percentage,
    labelDe: 'Gut',
    labelEn: 'Good',
  };
}

/** Extract display marks and tier info for a submitted attempt. */
export function getAttemptDisplayScore(
  attempt: AttemptRecord,
  fallbackCategory: ExamCategory = 'mock'
): AttemptScoreDisplay | null {
  const score = attempt.scoreSummary;
  if (!score) return null;

  const cat = attempt.examCategory ?? score.category ?? fallbackCategory;
  const spec = getCategorySpec(cat);
  const maxPoints = score.focusMaxPoints ?? spec.maxPoints;
  const passThreshold = score.focusPassThreshold ?? spec.passThreshold;
  const points = score.focusTotalPoints ?? score.writtenTotalPoints;

  return {
    points,
    maxPoints,
    passThreshold,
    tierInfo: getScoreTier(points, maxPoints, passThreshold),
  };
}

/** Extracts the numeric test index (e.g. 1..18) while ignoring level tags like "B1". */
export function extractExamOrderNumber(
  title: string,
  examId?: string
): number {
  const withoutLevel = title.replace(/\btelc\s+deutsch\s+[abc][12]\b/gi, '');
  const titleMatch = withoutLevel.match(/\b(\d{1,3})\b/);
  if (titleMatch) {
    return Number(titleMatch[1]);
  }
  if (examId) {
    const idMatch = examId.match(/-(\d{1,3})(?:$|-)/);
    if (idMatch) return Number(idMatch[1]);
  }
  return Number.MAX_SAFE_INTEGER;
}

export function getAttemptTimestamp(attempt: AttemptRecord): number {
  return (
    Date.parse(attempt.submittedAt ?? attempt.updatedAt ?? attempt.startedAt) ||
    0
  );
}

/**
 * Returns true if candidate (points, timestamp) beats or ties-with-newer
 * the current best (points, timestamp).
 */
export function isBetterScoreCandidate(
  candidatePoints: number,
  candidateTs: number,
  bestPoints: number,
  bestTs: number
): boolean {
  if (candidatePoints !== bestPoints) {
    return candidatePoints > bestPoints;
  }
  return candidateTs >= bestTs;
}

/**
 * Picks the highest-scoring submitted attempt for a given exam
 * (ties break by most recent submission timestamp).
 */
export function getBestSubmittedAttemptForExam(
  attempts: AttemptRecord[],
  examId: string,
  fallbackCategory: ExamCategory = 'mock'
): AttemptRecord | undefined {
  let best: AttemptRecord | undefined;
  let bestPoints = -1;
  let bestTs = -1;

  for (const att of attempts) {
    if (att.examId !== examId || att.status !== 'submitted' || !att.scoreSummary) {
      continue;
    }
    const disp = getAttemptDisplayScore(att, fallbackCategory);
    const pts = disp?.points ?? 0;
    const ts = getAttemptTimestamp(att);
    if (!best || isBetterScoreCandidate(pts, ts, bestPoints, bestTs)) {
      best = att;
      bestPoints = pts;
      bestTs = ts;
    }
  }

  return best;
}

/**
 * Applies an answer choice while enforcing uniqueness across parts where one
 * option can only be placed in one gap at a time (e.g. Sprachbausteine Teil 2).
 * If `optionId` is already assigned to an older item in `uniqueGroupItems`,
 * that older assignment is removed and `itemNumber` receives the option.
 */
export function applyExamAnswerSelection(
  prevAnswers: Record<string, string>,
  itemNumber: number,
  optionId: string,
  uniqueGroupItems?: readonly number[]
): { nextAnswers: Record<string, string>; removedFromItems: number[] } {
  const nextAnswers: Record<string, string> = { ...prevAnswers };
  const removedFromItems: number[] = [];
  const normalizedOpt = optionId.trim().toLowerCase();

  if (uniqueGroupItems && normalizedOpt) {
    for (const otherItem of uniqueGroupItems) {
      if (otherItem === itemNumber) continue;
      const existing = (nextAnswers[String(otherItem)] ?? '').trim().toLowerCase();
      if (existing === normalizedOpt) {
        delete nextAnswers[String(otherItem)];
        removedFromItems.push(otherItem);
      }
    }
  }

  nextAnswers[String(itemNumber)] = optionId;
  return { nextAnswers, removedFromItems };
}

export const DEFAULT_TIMERS = {
  reading_language: 90 * 60, // 5400s
  listening: 30 * 60, // 1800s
  writing: 30 * 60, // 1800s
} as const;

export function countWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

/**
 * Automated pre-evaluation for Schriftlicher Ausdruck (B1 Brief/E-Mail).
 * Uses structural & keyword heuristics aligned with the 3 telc B1 criteria:
 * - Aufgabenbewältigung (0..5)
 * - Kommunikative Gestaltung (0..5)
 * - Formale Richtigkeit (0..5)
 * Each criterion is weighted x3 to yield up to 45 points.
 */
export function analyzeB1Writing(
  text: string,
  prompt: WritingPrompt
): WritingAutoAnalysis {
  const trimmed = text.trim();
  const wordCount = countWords(trimmed);
  const lower = trimmed.toLowerCase();

  const hasGreeting =
    /^(liebe[rs]?|hallo|sehr geehrte[rs]?|guten tag)/im.test(trimmed);
  const hasClosing =
    /(viele grüße|liebe grüße|herzliche grüße|mit freundlichen grüßen|bis bald|dein[e]?|ihr[e]?)/i.test(
      trimmed
    );

  const lines = trimmed
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);
  const hasParagraphStructure = lines.length >= 3;

  // Estimate Leitpunkte coverage by extracting meaningful German content words from each bullet
  let estimatedLeitpunkteHits = 0;
  const stopwords = new Set([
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
  ]);

  for (const bullet of prompt.leitpunkte) {
    const tokens = bullet
      .toLowerCase()
      .replace(/[^a-zäöüß\s]/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length >= 4 && !stopwords.has(t));

    if (tokens.length === 0) {
      if (wordCount >= 80) estimatedLeitpunkteHits += 1;
      continue;
    }

    const matched = tokens.some((tok) => {
      const stem = tok.slice(0, Math.min(tok.length, 5));
      return lower.includes(stem);
    });
    if (matched) estimatedLeitpunkteHits += 1;
  }

  // Fallback length-based coverage check for paraphrased German expressions
  if (wordCount >= 110 && estimatedLeitpunkteHits < 2) {
    estimatedLeitpunkteHits = Math.min(prompt.leitpunkte.length, 2);
  }

  const withinTargetRange =
    wordCount >= prompt.targetWordsMin && wordCount <= prompt.targetWordsMax + 60;

  let aufgabenbewaeltigung = 0;
  const totalBullets = Math.max(1, prompt.leitpunkte.length);
  if (wordCount >= 30) {
    if (estimatedLeitpunkteHits >= totalBullets && wordCount >= Math.min(110, prompt.targetWordsMin)) {
      aufgabenbewaeltigung = 5;
    } else if (estimatedLeitpunkteHits >= Math.max(1, totalBullets - 1) && wordCount >= Math.min(90, prompt.targetWordsMin - 15)) {
      aufgabenbewaeltigung = 3.5;
    } else if (estimatedLeitpunkteHits >= Math.min(2, totalBullets) || wordCount >= 60) {
      aufgabenbewaeltigung = 1.5;
    }
  }

  let kommunikativeGestaltung = 0;
  if (wordCount >= 30) {
    const connectors = (
      lower.match(
        /\b(deshalb|außerdem|weil|obwohl|deswegen|trotzdem|zuerst|dann|danach|leider|natürlich)\b/g
      ) || []
    ).length;
    if (hasGreeting && hasClosing && hasParagraphStructure && connectors >= 2) {
      kommunikativeGestaltung = 5;
    } else if ((hasGreeting || hasClosing) && wordCount >= 80) {
      kommunikativeGestaltung = 3.5;
    } else {
      kommunikativeGestaltung = 1.5;
    }
  }

  let formaleRichtigkeit = 0;
  if (wordCount >= 30) {
    const sentenceCount = (trimmed.match(/[.!?]+/g) || []).length;
    const hasCapitalStart = /^[A-ZÄÖÜ]/.test(trimmed);
    if (sentenceCount >= 5 && hasCapitalStart && wordCount >= 100) {
      formaleRichtigkeit = 3.5; // Conservative auto-estimate; user/instructor can adjust to 5
    } else if (sentenceCount >= 3) {
      formaleRichtigkeit = 1.5;
    }
  }

  const feedbackNotes: string[] = [];
  if (wordCount < prompt.targetWordsMin) {
    feedbackNotes.push(
      `Textlänge (${wordCount} Wörter) liegt unter der Empfehlung von ca. ${prompt.targetWordsMin} Wörtern.`
    );
  } else {
    feedbackNotes.push(
      `Gute Textlänge (${wordCount} Wörter; Richtwert ca. ${prompt.targetWordsMin} Wörter).`
    );
  }
  if (!hasGreeting) {
    feedbackNotes.push('Anrede am Briefanfang fehlt oder wurde nicht erkannt.');
  }
  if (!hasClosing) {
    feedbackNotes.push('Grußformel und Unterschrift am Briefende ergänzen.');
  }
  if (!hasParagraphStructure) {
    feedbackNotes.push('Text stärker in sinnvolle Absätze gliedern.');
  }
  feedbackNotes.push(
    `Geschätzte Abdeckung der Leitpunkte: ${estimatedLeitpunkteHits} von ${prompt.leitpunkte.length}. Prüfen Sie die Detailbewertung mithilfe des offiziellen telc B1 Kriterienrasters.`
  );

  return {
    wordCount,
    withinTargetRange,
    hasGreeting,
    hasClosing,
    hasParagraphStructure,
    estimatedLeitpunkteHits,
    suggestedRubric: {
      aufgabenbewaeltigung,
      kommunikativeGestaltung,
      formaleRichtigkeit,
    },
    feedbackNotes,
  };
}

export function computeTelcB1Score(
  content: TelcB1ExamContent,
  answers: Record<string, string>,
  writingText: string,
  customRubric?: WritingRubric | null,
  oralScore?: OralScoreInput | null,
  category: ExamCategory = 'mock'
): ScoreSummary {
  const normalize = (val?: string) => (val ?? '').trim().toLowerCase();

  // LV1: 5 items * 5 pts = 25
  let lv1Correct = 0;
  for (const item of content.lv1.items) {
    if (normalize(answers[String(item.itemNumber)]) === normalize(item.correctOption)) {
      lv1Correct++;
    }
  }
  const lv1Points = lv1Correct * 5;

  // LV2: 5 items * 5 pts = 25
  let lv2Correct = 0;
  for (const item of content.lv2.items) {
    if (normalize(answers[String(item.itemNumber)]) === normalize(item.correctOption)) {
      lv2Correct++;
    }
  }
  const lv2Points = lv2Correct * 5;

  // LV3: 10 items * 2.5 pts = 25
  let lv3Correct = 0;
  for (const item of content.lv3.items) {
    if (normalize(answers[String(item.itemNumber)]) === normalize(item.correctOption)) {
      lv3Correct++;
    }
  }
  const lv3Points = lv3Correct * 2.5;

  // SB1: 10 items * 1.5 pts = 15
  let sb1Correct = 0;
  for (const item of content.sb1.items) {
    if (normalize(answers[String(item.itemNumber)]) === normalize(item.correctOption)) {
      sb1Correct++;
    }
  }
  const sb1Points = sb1Correct * 1.5;

  // SB2: 10 items * 1.5 pts = 15
  let sb2Correct = 0;
  for (const item of content.sb2.items) {
    if (normalize(answers[String(item.itemNumber)]) === normalize(item.correctOption)) {
      sb2Correct++;
    }
  }
  const sb2Points = sb2Correct * 1.5;

  // HV1: 5 items * 5 pts = 25
  let hv1Correct = 0;
  for (const item of content.hv1.items) {
    if (normalize(answers[String(item.itemNumber)]) === normalize(item.correctOption)) {
      hv1Correct++;
    }
  }
  const hv1Points = hv1Correct * 5;

  // HV2: 10 items * 2.5 pts = 25
  let hv2Correct = 0;
  for (const item of content.hv2.items) {
    if (normalize(answers[String(item.itemNumber)]) === normalize(item.correctOption)) {
      hv2Correct++;
    }
  }
  const hv2Points = hv2Correct * 2.5;

  // HV3: 5 items * 5 pts = 25
  let hv3Correct = 0;
  for (const item of content.hv3.items) {
    if (normalize(answers[String(item.itemNumber)]) === normalize(item.correctOption)) {
      hv3Correct++;
    }
  }
  const hv3Points = hv3Correct * 5;

  const writingAnalysis = analyzeB1Writing(writingText, content.sa);
  const activeRubric = customRubric ?? writingAnalysis.suggestedRubric;
  const rawSaPoints = Math.min(
    45,
    Math.max(
      0,
      Math.round(
        (activeRubric.aufgabenbewaeltigung +
          activeRubric.kommunikativeGestaltung +
          activeRubric.formaleRichtigkeit) *
          3 *
          10
      ) / 10
    )
  );

  // Per-part max points scale cleanly for both full exams (LV 75, SB 30, HV 75, SA 45 = 225)
  // and official Klett Kurztests (60% length: LV 45, SB 18, HV 45, SA 27 = 135).
  const lv1Max = content.lv1.items.length * 5;
  const lv2Max = content.lv2.items.length * 5;
  const lv3Max = content.lv3.items.length * 2.5;
  const sb1Max = content.sb1.items.length * 1.5;
  const sb2Max = content.sb2.items.length * 1.5;
  const hv1Max = content.hv1.items.length * 5;
  const hv2Max = content.hv2.items.length * 2.5;
  const hv3Max = content.hv3.items.length * 5;
  const saMax = content.sa.leitpunkte.length <= 3 ? 27 : 45;
  const schriftlicherAusdruckPoints =
    saMax === 45
      ? rawSaPoints
      : Math.round(rawSaPoints * (saMax / 45) * 10) / 10;

  const leseverstehenPoints = lv1Points + lv2Points + lv3Points;
  const sprachbausteinePoints = sb1Points + sb2Points;
  const hoerverstehenPoints = hv1Points + hv2Points + hv3Points;

  const spec = getCategorySpec(category);
  const fullWrittenTotal =
    leseverstehenPoints +
    sprachbausteinePoints +
    hoerverstehenPoints +
    schriftlicherAusdruckPoints;
  const fullWrittenMax =
    lv1Max + lv2Max + lv3Max + sb1Max + sb2Max + hv1Max + hv2Max + hv3Max + saMax;

  const focusTotalPoints =
    category === 'lesen'
      ? leseverstehenPoints
      : category === 'grammar'
        ? sprachbausteinePoints
        : category === 'listening'
          ? hoerverstehenPoints
          : category === 'writing'
            ? schriftlicherAusdruckPoints
            : fullWrittenTotal;

  const focusMaxPoints =
    category === 'lesen'
      ? lv1Max + lv2Max + lv3Max
      : category === 'grammar'
        ? sb1Max + sb2Max
        : category === 'listening'
          ? hv1Max + hv2Max + hv3Max
          : category === 'writing'
            ? saMax
            : fullWrittenMax;
  const focusPassThreshold =
    focusMaxPoints === spec.maxPoints
      ? spec.passThreshold
      : Math.round(focusMaxPoints * 0.6 * 10) / 10;

  const writtenTotalPoints = focusTotalPoints;
  const writtenPassed = focusTotalPoints >= focusPassThreshold;

  const isStandalone = category !== 'mock';

  const oralTotalPoints =
    !isStandalone && oralScore
      ? Math.min(75, Math.max(0, oralScore.teil1 + oralScore.teil2 + oralScore.teil3))
      : null;
  const oralPassed = oralTotalPoints !== null ? oralTotalPoints >= 45 : null;
  const combinedTotalPoints =
    oralTotalPoints !== null ? fullWrittenTotal + oralTotalPoints : null;

  let overallPassed = false;
  let gradeLabel: ScoreSummary['gradeLabel'] = 'nicht bestanden';

  if (isStandalone) {
    overallPassed = writtenPassed;
    const pct = focusMaxPoints > 0 ? focusTotalPoints / focusMaxPoints : 0;
    if (!overallPassed) {
      gradeLabel = 'nicht bestanden';
    } else if (pct >= 0.9) {
      gradeLabel = 'sehr gut';
    } else if (pct >= 0.8) {
      gradeLabel = 'gut';
    } else if (pct >= 0.7) {
      gradeLabel = 'befriedigend';
    } else {
      gradeLabel = 'ausreichend';
    }
  } else if (combinedTotalPoints !== null && oralPassed !== null) {
    overallPassed = writtenPassed && oralPassed;
    if (!overallPassed) {
      gradeLabel = 'nicht bestanden';
    } else if (combinedTotalPoints >= 270) {
      gradeLabel = 'sehr gut';
    } else if (combinedTotalPoints >= 240) {
      gradeLabel = 'gut';
    } else if (combinedTotalPoints >= 210) {
      gradeLabel = 'befriedigend';
    } else {
      gradeLabel = 'ausreichend';
    }
  } else {
    overallPassed = writtenPassed;
    gradeLabel = writtenPassed ? 'vorläufig (Schriftlich bestanden)' : 'nicht bestanden';
  }

  const allSections: SectionScoreDetail[] = [
    {
      id: 'lv1',
      label: 'Leseverstehen Teil 1 (Globalverstehen)',
      correctCount: lv1Correct,
      totalItems: content.lv1.items.length,
      pointsEarned: lv1Points,
      maxPoints: lv1Max,
    },
    {
      id: 'lv2',
      label: 'Leseverstehen Teil 2 (Detailverstehen)',
      correctCount: lv2Correct,
      totalItems: content.lv2.items.length,
      pointsEarned: lv2Points,
      maxPoints: lv2Max,
    },
    {
      id: 'lv3',
      label: 'Leseverstehen Teil 3 (Selektives Verstehen)',
      correctCount: lv3Correct,
      totalItems: content.lv3.items.length,
      pointsEarned: lv3Points,
      maxPoints: lv3Max,
    },
    {
      id: 'sb1',
      label: 'Sprachbausteine Teil 1 (Grammatik)',
      correctCount: sb1Correct,
      totalItems: content.sb1.items.length,
      pointsEarned: sb1Points,
      maxPoints: sb1Max,
    },
    {
      id: 'sb2',
      label: 'Sprachbausteine Teil 2 (Lexik)',
      correctCount: sb2Correct,
      totalItems: content.sb2.items.length,
      pointsEarned: sb2Points,
      maxPoints: sb2Max,
    },
    {
      id: 'hv1',
      label: 'Hörverstehen Teil 1 (Globalverstehen)',
      correctCount: hv1Correct,
      totalItems: content.hv1.items.length,
      pointsEarned: hv1Points,
      maxPoints: hv1Max,
    },
    {
      id: 'hv2',
      label: 'Hörverstehen Teil 2 (Detailverstehen)',
      correctCount: hv2Correct,
      totalItems: content.hv2.items.length,
      pointsEarned: hv2Points,
      maxPoints: hv2Max,
    },
    {
      id: 'hv3',
      label: 'Hörverstehen Teil 3 (Selektives Verstehen)',
      correctCount: hv3Correct,
      totalItems: content.hv3.items.length,
      pointsEarned: hv3Points,
      maxPoints: hv3Max,
    },
    {
      id: 'sa',
      label: 'Schriftlicher Ausdruck (Brief / E-Mail)',
      correctCount: writingAnalysis.estimatedLeitpunkteHits,
      totalItems: content.sa.leitpunkte.length,
      pointsEarned: schriftlicherAusdruckPoints,
      maxPoints: saMax,
    },
  ];

  const sections = isStandalone
    ? allSections.filter((s) => spec.parts.includes(s.id))
    : allSections;

  return {
    category,
    leseverstehenPoints,
    sprachbausteinePoints,
    hoerverstehenPoints,
    schriftlicherAusdruckPoints:
      category === 'mock' || category === 'writing'
        ? schriftlicherAusdruckPoints
        : 0,
    writtenTotalPoints,
    focusTotalPoints,
    focusMaxPoints,
    focusPassThreshold,
    writtenPassed,
    oralTotalPoints,
    oralPassed,
    combinedTotalPoints,
    overallPassed,
    gradeLabel,
    sections,
    writingAnalysis,
  };
}
