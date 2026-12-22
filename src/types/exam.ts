export type ExamLevel = 'B1';

export type ExamSource = 'petra' | 'pruefungstraining' | 'mit_erfolg';

export type ExamCategory =
  | 'mock'
  | 'lesen'
  | 'grammar'
  | 'listening'
  | 'writing';

export type ExamMode = 'strict' | 'practice';

export type ExamModuleId = 'reading_language' | 'listening' | 'writing';

export type ExamPartId =
  | 'lv1'
  | 'lv2'
  | 'lv3'
  | 'sb1'
  | 'sb2'
  | 'hv1'
  | 'hv2'
  | 'hv3'
  | 'sa';

export interface Lv1Headline {
  id: string; // 'a'..'j'
  text: string;
}

export interface Lv1TextItem {
  itemNumber: number; // 1..5
  label: string;
  body: string;
  correctOption: string; // 'a'..'j'
  explanation: string;
}

export interface Lv2Question {
  itemNumber: number; // 6..10
  prompt: string;
  options: { id: 'a' | 'b' | 'c'; text: string }[];
  correctOption: 'a' | 'b' | 'c';
  explanation: string;
}

export interface Lv3Ad {
  id: string; // 'a'..'l'
  title: string;
  body: string;
  contact?: string;
}

export interface Lv3Situation {
  itemNumber: number; // 11..20
  text: string;
  correctOption: string; // 'a'..'l' | 'x'
  explanation: string;
}

export interface Sb1Gap {
  itemNumber: number; // 21..30
  options: { id: 'a' | 'b' | 'c'; text: string }[];
  correctOption: 'a' | 'b' | 'c';
  explanation: string;
}

export interface Sb2WordOption {
  id: string; // 'a'..'o'
  word: string;
}

export interface Sb2Gap {
  itemNumber: number; // 31..40
  correctOption: string; // 'a'..'o'
  explanation: string;
}

export interface HvStatement {
  itemNumber: number; // 41..60
  speaker?: string;
  statement: string;
  correctOption: 'R' | 'F';
  explanation: string;
}

export interface WritingPrompt {
  scenarioTitle: string;
  senderName: string;
  senderSubject?: string;
  incomingMessage: string;
  instruction: string;
  leitpunkte: string[];
  closingNote: string;
  register: 'informal' | 'semi-formal';
  targetWordsMin: number;
  targetWordsMax: number;
  sampleResponse: string;
}

export interface OralPrepPrompt {
  part1Topics: string[];
  part2Topic: string;
  part2Prompt: string;
  part3Scenario: string;
  part3Points: string[];
}

export interface TelcB1ExamContent {
  lv1: {
    instruction: string;
    headlines: Lv1Headline[];
    items: Lv1TextItem[];
  };
  lv2: {
    instruction: string;
    articleTitle: string;
    articleSubtitle?: string;
    articleSource?: string;
    articleParagraphs: string[];
    items: Lv2Question[];
  };
  lv3: {
    instruction: string;
    ads: Lv3Ad[];
    items: Lv3Situation[];
  };
  sb1: {
    instruction: string;
    textTitle?: string;
    /** Use [[21]] .. [[30]] placeholders inline inside paragraphs */
    paragraphs: string[];
    items: Sb1Gap[];
  };
  sb2: {
    instruction: string;
    textTitle?: string;
    /** Use [[31]] .. [[40]] placeholders inline inside paragraphs */
    paragraphs: string[];
    wordBank: Sb2WordOption[];
    items: Sb2Gap[];
  };
  hv1: {
    instruction: string;
    maxPlaysStrict: number; // 1
    audioUrl: string;
    transcript: string;
    items: HvStatement[]; // 41..45
  };
  hv2: {
    instruction: string;
    maxPlaysStrict: number; // 2
    audioUrl: string;
    transcript: string;
    items: HvStatement[]; // 46..55
  };
  hv3: {
    instruction: string;
    maxPlaysStrict: number; // 2
    audioUrl: string;
    transcript: string;
    items: HvStatement[]; // 56..60
  };
  sa: WritingPrompt;
  oral?: OralPrepPrompt;
}

export interface HighlightSpan {
  id: string;
  paneId: string;
  color: 'yellow' | 'green' | 'pink';
  text: string;
  prefix: string;
  suffix: string;
}

export interface ModuleTimers {
  reading_language: number; // 5400s (90 min)
  listening: number; // 1800s (30 min)
  writing: number; // 1800s (30 min)
}

export interface WritingRubric {
  /** 0..5 -> A=5, B=3.5, C=1.5, D=0 */
  aufgabenbewaeltigung: number;
  kommunikativeGestaltung: number;
  formaleRichtigkeit: number;
}

export interface OralScoreInput {
  teil1: number; // 0..15
  teil2: number; // 0..30
  teil3: number; // 0..30
}

export interface SectionScoreDetail {
  id: ExamPartId;
  label: string;
  correctCount: number;
  totalItems: number;
  pointsEarned: number;
  maxPoints: number;
}

export interface WritingAutoAnalysis {
  wordCount: number;
  withinTargetRange: boolean;
  hasGreeting: boolean;
  hasClosing: boolean;
  hasParagraphStructure: boolean;
  estimatedLeitpunkteHits: number;
  suggestedRubric: WritingRubric;
  feedbackNotes: string[];
}

export interface ScoreSummary {
  category?: ExamCategory;
  leseverstehenPoints: number; // /75
  sprachbausteinePoints: number; // /30
  hoerverstehenPoints: number; // /75
  schriftlicherAusdruckPoints: number; // /45
  writtenTotalPoints: number; // /225 (or category total for standalone section tests)
  focusTotalPoints?: number;
  focusMaxPoints?: number;
  focusPassThreshold?: number;
  writtenPassed: boolean; // >= 135 (or >= 60% of focusMaxPoints)
  oralTotalPoints: number | null; // /75
  oralPassed: boolean | null; // >= 45
  combinedTotalPoints: number | null; // /300
  overallPassed: boolean;
  gradeLabel: 'sehr gut' | 'gut' | 'befriedigend' | 'ausreichend' | 'nicht bestanden' | 'vorläufig (Schriftlich bestanden)';
  sections: SectionScoreDetail[];
  writingAnalysis: WritingAutoAnalysis;
}

export interface ExamRecord {
  id: string;
  slug: string;
  title: string;
  level: ExamLevel;
  source?: ExamSource;
  category: ExamCategory;
  subtitle: string;
  description: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
  content: TelcB1ExamContent;
}

export interface ExamSummary {
  id: string;
  slug: string;
  title: string;
  level: ExamLevel;
  source?: ExamSource;
  category: ExamCategory;
  subtitle: string;
  description: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AttemptRecord {
  id: string;
  userId: string;
  examId: string;
  examTitle?: string;
  examCategory?: ExamCategory;
  mode: ExamMode;
  status: 'in_progress' | 'submitted';
  currentModule: ExamModuleId;
  moduleTimers: ModuleTimers;
  answers: Record<string, string>;
  flagged: number[];
  strikethroughs: Record<string, string[]>;
  highlights: HighlightSpan[];
  notesText: string;
  writingText: string;
  audioPlayCounts: Record<string, number>;
  writingRubric: WritingRubric | null;
  oralScore: OralScoreInput | null;
  scoreSummary: ScoreSummary | null;
  startedAt: string;
  submittedAt: string | null;
  updatedAt: string;
}

export interface SafeUser {
  id: string;
  email: string;
  name: string;
  candidateNumber: string;
  role: 'candidate' | 'admin';
}
