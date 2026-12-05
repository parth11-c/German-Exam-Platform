import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { SEED_EXAMS } from '@/lib/seed-data';
import { getCategorySpec, normalizeExamCategory } from '@/lib/exam-categories';
import { computeTelcB1Score } from '@/lib/scoring';
import type {
  AttemptRecord,
  ExamCategory,
  ExamMode,
  ExamModuleId,
  ExamRecord,
  ExamSummary,
  HighlightSpan,
  ModuleTimers,
  OralScoreInput,
  SafeUser,
  ScoreSummary,
  TelcB1ExamContent,
  WritingRubric,
} from '@/types/exam';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'telc.db');

let _db: DatabaseSync | null = null;
let _initialized = false;

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, keyHex] = stored.split(':');
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

export function getDb(): DatabaseSync {
  if (!_db) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    _db = new DatabaseSync(DB_PATH);
    _db.exec('PRAGMA journal_mode = WAL;');
    _db.exec('PRAGMA busy_timeout = 5000;');
    _db.exec('PRAGMA foreign_keys = ON;');
  }
  if (!_initialized) {
    initSchema(_db);
    _initialized = true;
  }
  return _db;
}

function initSchema(db: DatabaseSync) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      candidate_number TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'candidate',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      token_hash TEXT NOT NULL UNIQUE,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS exams (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      level TEXT NOT NULL DEFAULT 'B1',
      category TEXT NOT NULL DEFAULT 'mock',
      subtitle TEXT NOT NULL,
      description TEXT NOT NULL,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_by TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      content_json TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS attempts (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      exam_id TEXT NOT NULL,
      mode TEXT NOT NULL DEFAULT 'strict',
      status TEXT NOT NULL DEFAULT 'in_progress',
      current_module TEXT NOT NULL DEFAULT 'reading_language',
      module_timers_json TEXT NOT NULL,
      answers_json TEXT NOT NULL DEFAULT '{}',
      flagged_json TEXT NOT NULL DEFAULT '[]',
      strikethroughs_json TEXT NOT NULL DEFAULT '{}',
      highlights_json TEXT NOT NULL DEFAULT '[]',
      notes_text TEXT NOT NULL DEFAULT '',
      writing_text TEXT NOT NULL DEFAULT '',
      audio_play_counts_json TEXT NOT NULL DEFAULT '{}',
      writing_rubric_json TEXT,
      oral_score_json TEXT,
      score_summary_json TEXT,
      started_at TEXT NOT NULL,
      submitted_at TEXT,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE
    );
  `);

  const seedTimestamp = '2026-01-01T00:00:00.000Z';

  // Seed default demo & admin users if missing
  const userCountRow = db.prepare('SELECT COUNT(*) as cnt FROM users').get() as { cnt: number };
  if (userCountRow.cnt === 0) {
    const insertUser = db.prepare(
      'INSERT INTO users (id, email, name, candidate_number, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    insertUser.run(
      'user-demo-candidate',
      'demo@telc-mock.de',
      'Max Mustermann',
      'DE-B1-2026-0418',
      hashPassword('TelcB1Demo!'),
      'candidate',
      seedTimestamp
    );
    insertUser.run(
      'user-demo-admin',
      'admin@telc-mock.de',
      'Prüfungsleitung (Admin)',
      'DE-ADM-0001',
      hashPassword('TelcAdmin!'),
      'admin',
      seedTimestamp
    );
  }

  const examColumns = db.prepare('PRAGMA table_info(exams)').all() as { name: string }[];
  if (!examColumns.some((col) => col.name === 'category')) {
    db.exec(`ALTER TABLE exams ADD COLUMN category TEXT NOT NULL DEFAULT 'mock';`);
  }

  // Remove legacy starter mock exams and any attempts linked to them
  db.exec(`
    DELETE FROM attempts WHERE exam_id IN ('exam-telc-b1-mt1', 'exam-telc-b1-mt2');
    DELETE FROM exams WHERE id IN ('exam-telc-b1-mt1', 'exam-telc-b1-mt2');
  `);

  // Sync all PDF-derived B1 mock & section tests cleanly in sequential order
  const upsertExam = db.prepare(`
    INSERT INTO exams (id, slug, title, level, category, subtitle, description, is_published, created_by, created_at, updated_at, content_json)
    VALUES (?, ?, ?, 'B1', ?, ?, ?, ?, 'user-demo-admin', ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      slug = excluded.slug,
      title = excluded.title,
      category = excluded.category,
      subtitle = excluded.subtitle,
      description = excluded.description,
      is_published = excluded.is_published,
      created_at = excluded.created_at,
      updated_at = excluded.updated_at,
      content_json = excluded.content_json
  `);

  db.exec('BEGIN');
  try {
    SEED_EXAMS.forEach((exam, idx) => {
      const createdAt = new Date(Date.UTC(2026, 0, 1, 0, 0, idx + 1)).toISOString();
      upsertExam.run(
        exam.id,
        exam.slug,
        exam.title,
        exam.category,
        exam.subtitle,
        exam.description,
        exam.isPublished ? 1 : 0,
        createdAt,
        seedTimestamp,
        JSON.stringify(exam.content)
      );
    });
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

export function mapUserRow(row: Record<string, unknown>): SafeUser {
  return {
    id: String(row.id),
    email: String(row.email),
    name: String(row.name),
    candidateNumber: String(row.candidate_number),
    role: row.role === 'admin' ? 'admin' : 'candidate',
  };
}

export function listExams(includeUnpublished = false): ExamSummary[] {
  const db = getDb();
  const sql = includeUnpublished
    ? 'SELECT id, slug, title, level, category, subtitle, description, is_published, created_at, updated_at FROM exams ORDER BY created_at ASC, id ASC'
    : 'SELECT id, slug, title, level, category, subtitle, description, is_published, created_at, updated_at FROM exams WHERE is_published = 1 ORDER BY created_at ASC, id ASC';
  const rows = db.prepare(sql).all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    slug: String(r.slug),
    title: String(r.title),
    level: 'B1',
    category: normalizeExamCategory(r.category),
    subtitle: String(r.subtitle),
    description: String(r.description),
    isPublished: Number(r.is_published) === 1,
    createdAt: String(r.created_at),
    updatedAt: String(r.updated_at),
  }));
}

export function getExamById(idOrSlug: string): ExamRecord | null {
  const db = getDb();
  const row = db
    .prepare('SELECT * FROM exams WHERE id = ? OR slug = ? LIMIT 1')
    .get(idOrSlug, idOrSlug) as Record<string, unknown> | undefined;
  if (!row) return null;
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    level: 'B1',
    category: normalizeExamCategory(row.category),
    subtitle: String(row.subtitle),
    description: String(row.description),
    isPublished: Number(row.is_published) === 1,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
    content: JSON.parse(String(row.content_json)) as TelcB1ExamContent,
  };
}

export function createExam(input: {
  title: string;
  category?: ExamCategory;
  subtitle: string;
  description: string;
  isPublished: boolean;
  createdBy: string;
  content: TelcB1ExamContent;
}): ExamRecord {
  const db = getDb();
  const id = `exam-${crypto.randomUUID().slice(0, 8)}`;
  const baseSlug = input.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'telc-b1-test';
  const slug = `${baseSlug}-${id.slice(-4)}`;
  const now = new Date().toISOString();
  const category = normalizeExamCategory(input.category);

  db.prepare(`
    INSERT INTO exams (id, slug, title, level, category, subtitle, description, is_published, created_by, created_at, updated_at, content_json)
    VALUES (?, ?, ?, 'B1', ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    slug,
    input.title,
    category,
    input.subtitle,
    input.description,
    input.isPublished ? 1 : 0,
    input.createdBy,
    now,
    now,
    JSON.stringify(input.content)
  );

  return getExamById(id)!;
}

export function updateExam(
  id: string,
  input: {
    title?: string;
    category?: ExamCategory;
    subtitle?: string;
    description?: string;
    isPublished?: boolean;
    content?: TelcB1ExamContent;
  }
): ExamRecord | null {
  const existing = getExamById(id);
  if (!existing) return null;

  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(`
    UPDATE exams
    SET title = ?, category = ?, subtitle = ?, description = ?, is_published = ?, updated_at = ?, content_json = ?
    WHERE id = ?
  `).run(
    input.title ?? existing.title,
    input.category ? normalizeExamCategory(input.category) : existing.category,
    input.subtitle ?? existing.subtitle,
    input.description ?? existing.description,
    input.isPublished !== undefined ? (input.isPublished ? 1 : 0) : existing.isPublished ? 1 : 0,
    now,
    JSON.stringify(input.content ?? existing.content),
    existing.id
  );
  return getExamById(existing.id);
}

export function deleteExam(id: string): boolean {
  const db = getDb();
  const res = db.prepare('DELETE FROM exams WHERE id = ?').run(id);
  return Number(res.changes) > 0;
}

function mapAttemptRow(row: Record<string, unknown>): AttemptRecord {
  return {
    id: String(row.id),
    userId: String(row.user_id),
    examId: String(row.exam_id),
    examTitle: row.exam_title ? String(row.exam_title) : undefined,
    examCategory: row.exam_category ? normalizeExamCategory(row.exam_category) : undefined,
    mode: row.mode === 'practice' ? 'practice' : 'strict',
    status: row.status === 'submitted' ? 'submitted' : 'in_progress',
    currentModule: (row.current_module as ExamModuleId) || 'reading_language',
    moduleTimers: JSON.parse(String(row.module_timers_json)) as ModuleTimers,
    answers: JSON.parse(String(row.answers_json)) as Record<string, string>,
    flagged: JSON.parse(String(row.flagged_json)) as number[],
    strikethroughs: JSON.parse(String(row.strikethroughs_json)) as Record<string, string[]>,
    highlights: JSON.parse(String(row.highlights_json)) as HighlightSpan[],
    notesText: String(row.notes_text ?? ''),
    writingText: String(row.writing_text ?? ''),
    audioPlayCounts: JSON.parse(String(row.audio_play_counts_json)) as Record<string, number>,
    writingRubric: row.writing_rubric_json
      ? (JSON.parse(String(row.writing_rubric_json)) as WritingRubric)
      : null,
    oralScore: row.oral_score_json
      ? (JSON.parse(String(row.oral_score_json)) as OralScoreInput)
      : null,
    scoreSummary: row.score_summary_json
      ? (JSON.parse(String(row.score_summary_json)) as ScoreSummary)
      : null,
    startedAt: String(row.started_at),
    submittedAt: row.submitted_at ? String(row.submitted_at) : null,
    updatedAt: String(row.updated_at),
  };
}

export function createAttempt(
  userId: string,
  examId: string,
  mode: ExamMode
): AttemptRecord {
  const db = getDb();
  const exam = getExamById(examId);
  const spec = getCategorySpec(exam?.category);
  const id = `att-${crypto.randomUUID().slice(0, 12)}`;
  const now = new Date().toISOString();
  const timers: ModuleTimers = { ...spec.timers };

  db.prepare(`
    INSERT INTO attempts (
      id, user_id, exam_id, mode, status, current_module, module_timers_json,
      answers_json, flagged_json, strikethroughs_json, highlights_json,
      notes_text, writing_text, audio_play_counts_json,
      started_at, updated_at
    ) VALUES (?, ?, ?, ?, 'in_progress', ?, ?, '{}', '[]', '{}', '[]', '', '', '{}', ?, ?)
  `).run(id, userId, examId, mode, spec.initialModule, JSON.stringify(timers), now, now);

  return getAttemptById(id)!;
}

export function getAttemptById(attemptId: string): AttemptRecord | null {
  const db = getDb();
  const row = db
    .prepare(
      `SELECT a.*, e.title as exam_title, e.category as exam_category
       FROM attempts a
       LEFT JOIN exams e ON e.id = a.exam_id
       WHERE a.id = ? LIMIT 1`
    )
    .get(attemptId) as Record<string, unknown> | undefined;
  if (!row) return null;
  return mapAttemptRow(row);
}

export function listUserAttempts(userId: string): AttemptRecord[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT a.*, e.title as exam_title, e.category as exam_category
       FROM attempts a
       LEFT JOIN exams e ON e.id = a.exam_id
       WHERE a.user_id = ?
       ORDER BY a.started_at DESC`
    )
    .all(userId) as Record<string, unknown>[];
  return rows.map(mapAttemptRow);
}

export function saveAttemptProgress(
  attemptId: string,
  patch: Partial<{
    currentModule: ExamModuleId;
    moduleTimers: ModuleTimers;
    answers: Record<string, string>;
    flagged: number[];
    strikethroughs: Record<string, string[]>;
    highlights: HighlightSpan[];
    notesText: string;
    writingText: string;
    audioPlayCounts: Record<string, number>;
  }>
): AttemptRecord | null {
  const existing = getAttemptById(attemptId);
  if (!existing || existing.status === 'submitted') return existing;

  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(`
    UPDATE attempts SET
      current_module = ?,
      module_timers_json = ?,
      answers_json = ?,
      flagged_json = ?,
      strikethroughs_json = ?,
      highlights_json = ?,
      notes_text = ?,
      writing_text = ?,
      audio_play_counts_json = ?,
      updated_at = ?
    WHERE id = ?
  `).run(
    patch.currentModule ?? existing.currentModule,
    JSON.stringify(patch.moduleTimers ?? existing.moduleTimers),
    JSON.stringify(patch.answers ?? existing.answers),
    JSON.stringify(patch.flagged ?? existing.flagged),
    JSON.stringify(patch.strikethroughs ?? existing.strikethroughs),
    JSON.stringify(patch.highlights ?? existing.highlights),
    patch.notesText ?? existing.notesText,
    patch.writingText ?? existing.writingText,
    JSON.stringify(patch.audioPlayCounts ?? existing.audioPlayCounts),
    now,
    attemptId
  );

  return getAttemptById(attemptId);
}

export function submitAttempt(attemptId: string): AttemptRecord | null {
  const existing = getAttemptById(attemptId);
  if (!existing) return null;
  const exam = getExamById(existing.examId);
  if (!exam) return null;

  const summary = computeTelcB1Score(
    exam.content,
    existing.answers,
    existing.writingText,
    existing.writingRubric,
    existing.oralScore,
    exam.category
  );

  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(`
    UPDATE attempts
    SET status = 'submitted',
        writing_rubric_json = ?,
        score_summary_json = ?,
        submitted_at = COALESCE(submitted_at, ?),
        updated_at = ?
    WHERE id = ?
  `).run(
    JSON.stringify(existing.writingRubric ?? summary.writingAnalysis.suggestedRubric),
    JSON.stringify(summary),
    now,
    now,
    attemptId
  );

  return getAttemptById(attemptId);
}

export function updateAttemptEvaluation(
  attemptId: string,
  writingRubric: WritingRubric | null,
  oralScore: OralScoreInput | null
): AttemptRecord | null {
  const existing = getAttemptById(attemptId);
  if (!existing) return null;
  const exam = getExamById(existing.examId);
  if (!exam) return null;

  const nextRubric = writingRubric ?? existing.writingRubric;
  const nextOral = oralScore !== undefined ? oralScore : existing.oralScore;

  const summary = computeTelcB1Score(
    exam.content,
    existing.answers,
    existing.writingText,
    nextRubric,
    nextOral,
    exam.category
  );

  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(`
    UPDATE attempts
    SET writing_rubric_json = ?,
        oral_score_json = ?,
        score_summary_json = ?,
        updated_at = ?
    WHERE id = ?
  `).run(
    nextRubric ? JSON.stringify(nextRubric) : null,
    nextOral ? JSON.stringify(nextOral) : null,
    JSON.stringify(summary),
    now,
    attemptId
  );

  return getAttemptById(attemptId);
}
