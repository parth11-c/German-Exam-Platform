import { NextResponse } from 'next/server';
import { authenticateUser, createUserSession } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { email?: string; password?: string };
    const email = body.email ?? '';
    const password = body.password ?? '';

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Bitte E-Mail und Passwort eingeben.' },
        { status: 400 }
      );
    }

    const user = authenticateUser(email, password);
    if (!user) {
      return NextResponse.json(
        { error: 'E-Mail oder Passwort ist ungültig.' },
        { status: 401 }
      );
    }

    await createUserSession(user.id);
    return NextResponse.json({ user });
  } catch {
    return NextResponse.json({ error: 'Anmeldung fehlgeschlagen.' }, { status: 500 });
  }
}
