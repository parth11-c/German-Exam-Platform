import type {
  ExamCategory,
  ExamModuleId,
  ExamPartId,
  ModuleTimers,
} from '@/types/exam';

export interface ExamCategorySpec {
  id: ExamCategory;
  modules: ExamModuleId[];
  parts: ExamPartId[];
  initialModule: ExamModuleId;
  initialPart: ExamPartId;
  initialItem: number;
  timers: ModuleTimers;
  maxPoints: number;
  passThreshold: number;
  totalMinutes: number;
  requiresAudioCheck: boolean;
}

export const EXAM_CATEGORY_SPECS: Record<ExamCategory, ExamCategorySpec> = {
  mock: {
    id: 'mock',
    modules: ['reading_language', 'listening', 'writing'],
    parts: ['lv1', 'lv2', 'lv3', 'sb1', 'sb2', 'hv1', 'hv2', 'hv3', 'sa'],
    initialModule: 'reading_language',
    initialPart: 'lv1',
    initialItem: 1,
    timers: {
      reading_language: 90 * 60,
      listening: 30 * 60,
      writing: 30 * 60,
    },
    maxPoints: 225,
    passThreshold: 135,
    totalMinutes: 150,
    requiresAudioCheck: true,
  },
  lesen: {
    id: 'lesen',
    modules: ['reading_language'],
    parts: ['lv1', 'lv2', 'lv3'],
    initialModule: 'reading_language',
    initialPart: 'lv1',
    initialItem: 1,
    timers: {
      reading_language: 65 * 60,
      listening: 0,
      writing: 0,
    },
    maxPoints: 75,
    passThreshold: 45,
    totalMinutes: 65,
    requiresAudioCheck: false,
  },
  grammar: {
    id: 'grammar',
    modules: ['reading_language'],
    parts: ['sb1', 'sb2'],
    initialModule: 'reading_language',
    initialPart: 'sb1',
    initialItem: 21,
    timers: {
      reading_language: 25 * 60,
      listening: 0,
      writing: 0,
    },
    maxPoints: 30,
    passThreshold: 18,
    totalMinutes: 25,
    requiresAudioCheck: false,
  },
  listening: {
    id: 'listening',
    modules: ['listening'],
    parts: ['hv1', 'hv2', 'hv3'],
    initialModule: 'listening',
    initialPart: 'hv1',
    initialItem: 41,
    timers: {
      reading_language: 0,
      listening: 30 * 60,
      writing: 0,
    },
    maxPoints: 75,
    passThreshold: 45,
    totalMinutes: 30,
    requiresAudioCheck: true,
  },
  writing: {
    id: 'writing',
    modules: ['writing'],
    parts: ['sa'],
    initialModule: 'writing',
    initialPart: 'sa',
    initialItem: 0,
    timers: {
      reading_language: 0,
      listening: 0,
      writing: 30 * 60,
    },
    maxPoints: 45,
    passThreshold: 27,
    totalMinutes: 30,
    requiresAudioCheck: false,
  },
};

export function normalizeExamCategory(value: unknown): ExamCategory {
  if (
    value === 'lesen' ||
    value === 'grammar' ||
    value === 'listening' ||
    value === 'writing'
  ) {
    return value;
  }
  return 'mock';
}

export function getCategorySpec(category?: ExamCategory): ExamCategorySpec {
  return EXAM_CATEGORY_SPECS[normalizeExamCategory(category)];
}

export function getModuleDurationMinutes(
  category: ExamCategory | undefined,
  mod: ExamModuleId
): number {
  const spec = getCategorySpec(category);
  return Math.round(spec.timers[mod] / 60);
}
