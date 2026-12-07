import type {
  AttemptRecord,
  ExamCategory,
  OralScoreInput,
  ScoreSummary,
  SectionScoreDetail,
  TelcB1ExamContent,
  WritingAutoAnalysis,
  WritingPrompt,
  WritingRubric,
} from '@/types/exam';
import { getCategorySpec } from './exam-categories';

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
  if (wordCount >= 30) {
    if (estimatedLeitpunkteHits >= 4 && wordCount >= 110) aufgabenbewaeltigung = 5;
    else if (estimatedLeitpunkteHits >= 3 && wordCount >= 90) aufgabenbewaeltigung = 3.5;
    else if (estimatedLeitpunkteHits >= 2 || wordCount >= 60) aufgabenbewaeltigung = 1.5;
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
  const schriftlicherAusdruckPoints = Math.min(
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

  const leseverstehenPoints = lv1Points + lv2Points + lv3Points;
  const sprachbausteinePoints = sb1Points + sb2Points;
  const hoerverstehenPoints = hv1Points + hv2Points + hv3Points;

  const spec = getCategorySpec(category);
  const fullWrittenTotal =
    leseverstehenPoints +
    sprachbausteinePoints +
    hoerverstehenPoints +
    schriftlicherAusdruckPoints;

  const focusTotalPoints =
    category === 'lesen'
      ? leseverstehenPoints
      : category === 'grammar'
        ? sprachbausteinePoints
        : category === 'listening'
          ? hoerverstehenPoints
          : fullWrittenTotal;

  const focusMaxPoints = spec.maxPoints;
  const focusPassThreshold = spec.passThreshold;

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
      maxPoints: 25,
    },
    {
      id: 'lv2',
      label: 'Leseverstehen Teil 2 (Detailverstehen)',
      correctCount: lv2Correct,
      totalItems: content.lv2.items.length,
      pointsEarned: lv2Points,
      maxPoints: 25,
    },
    {
      id: 'lv3',
      label: 'Leseverstehen Teil 3 (Selektives Verstehen)',
      correctCount: lv3Correct,
      totalItems: content.lv3.items.length,
      pointsEarned: lv3Points,
      maxPoints: 25,
    },
    {
      id: 'sb1',
      label: 'Sprachbausteine Teil 1 (Grammatik)',
      correctCount: sb1Correct,
      totalItems: content.sb1.items.length,
      pointsEarned: sb1Points,
      maxPoints: 15,
    },
    {
      id: 'sb2',
      label: 'Sprachbausteine Teil 2 (Lexik)',
      correctCount: sb2Correct,
      totalItems: content.sb2.items.length,
      pointsEarned: sb2Points,
      maxPoints: 15,
    },
    {
      id: 'hv1',
      label: 'Hörverstehen Teil 1 (Globalverstehen)',
      correctCount: hv1Correct,
      totalItems: content.hv1.items.length,
      pointsEarned: hv1Points,
      maxPoints: 25,
    },
    {
      id: 'hv2',
      label: 'Hörverstehen Teil 2 (Detailverstehen)',
      correctCount: hv2Correct,
      totalItems: content.hv2.items.length,
      pointsEarned: hv2Points,
      maxPoints: 25,
    },
    {
      id: 'hv3',
      label: 'Hörverstehen Teil 3 (Selektives Verstehen)',
      correctCount: hv3Correct,
      totalItems: content.hv3.items.length,
      pointsEarned: hv3Points,
      maxPoints: 25,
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
    schriftlicherAusdruckPoints: isStandalone ? 0 : schriftlicherAusdruckPoints,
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
