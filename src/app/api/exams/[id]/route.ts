import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { deleteExam, getExamById, updateExam } from '@/lib/db';
import type { ExamCategory, TelcB1ExamContent } from '@/types/exam';

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const exam = getExamById(id);
  if (!exam) {
    return NextResponse.json({ error: 'Prüfung nicht gefunden.' }, { status: 404 });
  }
  return NextResponse.json({ exam });
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: 'Keine Berechtigung.' }, { status: 403 });
  }

  const { id } = await context.params;
  try {
    const body = (await req.json()) as {
      title?: string;
      category?: ExamCategory;
      subtitle?: string;
      description?: string;
      isPublished?: boolean;
      content?: TelcB1ExamContent;
    };

    const updated = updateExam(id, body);
    if (!updated) {
      return NextResponse.json({ error: 'Prüfung nicht gefunden.' }, { status: 404 });
    }
    return NextResponse.json({ exam: updated });
  } catch {
    return NextResponse.json(
      { error: 'Aktualisierung fehlgeschlagen.' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: 'Keine Berechtigung.' }, { status: 403 });
  }
  const { id } = await context.params;
  const ok = deleteExam(id);
  if (!ok) {
    return NextResponse.json({ error: 'Prüfung nicht gefunden.' }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
