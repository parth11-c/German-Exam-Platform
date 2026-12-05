import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { createExam, listExams } from '@/lib/db';
import { normalizeExamCategory } from '@/lib/exam-categories';
import type { ExamCategory, TelcB1ExamContent } from '@/types/exam';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const all = searchParams.get('all') === '1';
  const categoryParam = searchParams.get('category');
  const user = await getCurrentUser();
  const includeUnpublished = Boolean(all && user?.role === 'admin');
  const allExams = listExams(includeUnpublished);
  const exams = categoryParam
    ? allExams.filter((e) => e.category === normalizeExamCategory(categoryParam))
    : allExams;
  return NextResponse.json({ exams });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'admin') {
    return NextResponse.json(
      { error: 'Nur Administratorinnen und Administratoren können Prüfungen anlegen.' },
      { status: 403 }
    );
  }

  try {
    const body = (await req.json()) as {
      title?: string;
      category?: ExamCategory;
      subtitle?: string;
      description?: string;
      isPublished?: boolean;
      content?: TelcB1ExamContent;
    };

    if (!body.title?.trim() || !body.content) {
      return NextResponse.json(
        { error: 'Titel und Prüfungsinhalt sind erforderlich.' },
        { status: 400 }
      );
    }

    const exam = createExam({
      title: body.title.trim(),
      category: body.category,
      subtitle: (body.subtitle ?? 'Zertifikat Deutsch · Digitalprüfung').trim(),
      description: (body.description ?? '').trim(),
      isPublished: body.isPublished ?? true,
      createdBy: user.id,
      content: body.content,
    });

    return NextResponse.json({ exam }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Prüfung konnte nicht erstellt werden.' },
      { status: 500 }
    );
  }
}
