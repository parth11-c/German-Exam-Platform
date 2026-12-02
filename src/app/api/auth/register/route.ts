import { NextResponse } from 'next/server';
import { createUserSession, registerCandidateUser } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      password?: string;
    };
    const name = (body.name ?? '').trim();
    const email = (body.email ?? '').trim();
    const password = body.password ?? '';

    if (name.length < 2) {
      return NextResponse.json(
        { error: 'Bitte geben Sie Ihren vollständigen Namen an.' },
        { status: 400 }
      );
    }
    if (!email.includes('@')) {
      return NextResponse.json(
        { error: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.' },
        { status: 400 }
      );
    }
    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Das Passwort muss mindestens 6 Zeichen lang sein.' },
        { status: 400 }
      );
    }

    const res = registerCandidateUser(name, email, password);
    if (res.error || !res.user) {
      return NextResponse.json(
        { error: res.error ?? 'Registrierung fehlgeschlagen.' },
        { status: 409 }
      );
    }

    await createUserSession(res.user.id);
    return NextResponse.json({ user: res.user }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Registrierung fehlgeschlagen.' },
      { status: 500 }
    );
  }
}
