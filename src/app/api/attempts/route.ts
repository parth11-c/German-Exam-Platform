import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { createAttempt, getExamById, listUserAttempts } from '@/lib/db';
import type { ExamMode } from '@/types/exam';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Nicht angemeldet.' }, { status: 401 });
  }
  const attempts = listUserAttempts(user.id);
  return NextResponse.json({ attempts });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Nicht angemeldet.' }, { status: 401 });
  }

  try {
    const body = (await req.json()) as { examId?: string; mode?: ExamMode };
    const examId = body.examId ?? '';
    const mode: ExamMode = body.mode === 'practice' ? 'practice' : 'strict';

    const exam = getExamById(examId);
    if (!exam) {
      return NextResponse.json({ error: 'Prüfung nicht gefunden.' }, { status: 404 });
    }

    const attempt = createAttempt(user.id, exam.id, mode);
    return NextResponse.json({ attempt }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Prüfungsversuch konnte nicht gestartet werden.' },
      { status: 500 }
    );
  }
}
