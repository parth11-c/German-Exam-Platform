import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: 'Keine Berechtigung.' }, { status: 403 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file');
    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Keine Audiodatei gefunden.' }, { status: 400 });
    }

    const ext = path.extname(file.name).toLowerCase() || '.mp3';
    if (!['.mp3', '.m4a', '.wav', '.ogg', '.webm'].includes(ext)) {
      return NextResponse.json(
        { error: 'Nur MP3, M4A, WAV, OGG oder WEBM erlaubt.' },
        { status: 400 }
      );
    }

    const audioDir = path.join(process.cwd(), 'public', 'audio', 'uploads');
    await fs.mkdir(audioDir, { recursive: true });
    const filename = `hv-${crypto.randomUUID().slice(0, 10)}${ext}`;
    const bytes = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(audioDir, filename), bytes);

    return NextResponse.json({ audioUrl: `/audio/uploads/${filename}` });
  } catch {
    return NextResponse.json(
      { error: 'Audio-Upload fehlgeschlagen.' },
      { status: 500 }
    );
  }
}
