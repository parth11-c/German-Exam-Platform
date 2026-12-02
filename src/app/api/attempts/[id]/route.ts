import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import {
  getAttemptById,
  getExamById,
  saveAttemptProgress,
  submitAttempt,
  updateAttemptEvaluation,
} from '@/lib/db';
import type {
  ExamModuleId,
  HighlightSpan,
  ModuleTimers,
  OralScoreInput,
  WritingRubric,
} from '@/types/exam';

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Nicht angemeldet.' }, { status: 401 });
  }
  const { id } = await context.params;
  const attempt = getAttemptById(id);
  if (!attempt || (attempt.userId !== user.id && user.role !== 'admin')) {
    return NextResponse.json({ error: 'Versuch nicht gefunden.' }, { status: 404 });
  }
  const exam = getExamById(attempt.examId);
  return NextResponse.json({ attempt, exam });
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Nicht angemeldet.' }, { status: 401 });
  }
  const { id } = await context.params;
  const existing = getAttemptById(id);
  if (!existing || (existing.userId !== user.id && user.role !== 'admin')) {
    return NextResponse.json({ error: 'Versuch nicht gefunden.' }, { status: 404 });
  }

  try {
    const body = (await req.json()) as {
      action?: 'save' | 'submit' | 'evaluate';
      currentModule?: ExamModuleId;
      moduleTimers?: ModuleTimers;
      answers?: Record<string, string>;
      flagged?: number[];
      strikethroughs?: Record<string, string[]>;
      highlights?: HighlightSpan[];
      notesText?: string;
      writingText?: string;
      audioPlayCounts?: Record<string, number>;
      writingRubric?: WritingRubric | null;
      oralScore?: OralScoreInput | null;
    };

    if (body.action === 'evaluate') {
      const updated = updateAttemptEvaluation(
        id,
        body.writingRubric ?? null,
        body.oralScore ?? null
      );
      return NextResponse.json({ attempt: updated });
    }

    if (existing.status === 'submitted') {
      return NextResponse.json({ attempt: existing });
    }

    saveAttemptProgress(id, {
      currentModule: body.currentModule,
      moduleTimers: body.moduleTimers,
      answers: body.answers,
      flagged: body.flagged,
      strikethroughs: body.strikethroughs,
      highlights: body.highlights,
      notesText: body.notesText,
      writingText: body.writingText,
      audioPlayCounts: body.audioPlayCounts,
    });

    if (body.action === 'submit') {
      const submitted = submitAttempt(id);
      return NextResponse.json({ attempt: submitted });
    }

    return NextResponse.json({ attempt: getAttemptById(id) });
  } catch {
    return NextResponse.json(
      { error: 'Speichern fehlgeschlagen.' },
      { status: 500 }
    );
  }
}
