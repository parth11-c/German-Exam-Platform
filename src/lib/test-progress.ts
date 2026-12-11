import type { AttemptRecord, ExamCategory, ExamSummary } from '@/types/exam';
import type { VocabAttemptRecord, VocabTestDefinition } from '@/types/vocab';
import type {
  CompactSyncedMark,
  CompactSyncedVocabMark,
} from './clerk-marks-sync';

export interface VocabTestProgress {
  completed: number;
  total: number;
  percentage: number;
  label: string;
}

export function computeVocabProgress(
  tests: VocabTestDefinition[],
  attempts: VocabAttemptRecord[],
  syncedVocabMarks: Record<string, CompactSyncedVocabMark>
): VocabTestProgress {
  const submittedIds = new Set<string>();
  for (const att of attempts) {
    if (att.status === 'submitted') {
      submittedIds.add(att.testId);
    }
  }

  let completed = 0;
  for (const test of tests) {
    if (submittedIds.has(test.id) || Boolean(syncedVocabMarks[test.id])) {
      completed += 1;
    }
  }

  const total = tests.length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return {
    completed,
    total,
    percentage,
    label: `${completed}/${total}`,
  };
}

export interface CategoryTestProgress {
  category: ExamCategory;
  completed: number;
  total: number;
  inProgress: number;
  percentage: number;
  label: string;
}

export type CategoryProgressMap = Record<ExamCategory, CategoryTestProgress>;

/**
 * Computes distinct completed ("given") and in-progress test counts per category
 * by combining device-local submitted attempts and Clerk-synced marks.
 */
export function computeCategoryProgress(
  exams: ExamSummary[],
  attempts: AttemptRecord[],
  syncedMarks: Record<string, CompactSyncedMark>,
  category: ExamCategory
): CategoryTestProgress {
  const categoryExams = exams.filter((exam) => exam.category === category);
  const submittedExamIds = new Set<string>();

  for (const att of attempts) {
    if (att.status === 'submitted') {
      submittedExamIds.add(att.examId);
    }
  }

  let completed = 0;

  for (const exam of categoryExams) {
    if (submittedExamIds.has(exam.id) || Boolean(syncedMarks[exam.id])) {
      completed += 1;
    }
  }

  const total = categoryExams.length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return {
    category,
    completed,
    total,
    inProgress: 0,
    percentage,
    label: `${completed}/${total}`,
  };
}

export function computeAllCategoryProgress(
  exams: ExamSummary[],
  attempts: AttemptRecord[],
  syncedMarks: Record<string, CompactSyncedMark>
): CategoryProgressMap {
  return {
    mock: computeCategoryProgress(exams, attempts, syncedMarks, 'mock'),
    lesen: computeCategoryProgress(exams, attempts, syncedMarks, 'lesen'),
    grammar: computeCategoryProgress(exams, attempts, syncedMarks, 'grammar'),
    listening: computeCategoryProgress(exams, attempts, syncedMarks, 'listening'),
    writing: computeCategoryProgress(exams, attempts, syncedMarks, 'writing'),
  };
}
