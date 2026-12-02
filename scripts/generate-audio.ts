import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { SEED_EXAMS } from '../src/lib/seed-data.ts';

const audioDir = path.join(process.cwd(), 'public', 'audio');
fs.mkdirSync(audioDir, { recursive: true });

for (const f of fs.readdirSync(audioDir)) {
  if (f.endsWith('.aiff')) fs.unlinkSync(path.join(audioDir, f));
}

const forceRegenerate = process.argv.includes('--force');

function renderGermanAudio(text: string, outM4aPath: string) {
  if (!forceRegenerate && fs.existsSync(outM4aPath) && fs.statSync(outM4aPath).size > 20000) {
    return;
  }
  const tmpAiff = `${outM4aPath}.aiff`;
  execFileSync('say', ['-v', 'Anna', '-r', '165', '-o', tmpAiff, text], {
    stdio: 'inherit',
  });
  execFileSync('afconvert', ['-f', 'm4af', '-d', 'aac', tmpAiff, outM4aPath], {
    stdio: 'inherit',
  });
  fs.unlinkSync(tmpAiff);
  console.log('Generated:', path.basename(outM4aPath), fs.statSync(outM4aPath).size, 'bytes');
}

renderGermanAudio(
  'Guten Tag. Dies ist der Audiotest für Ihre digitale Prüfung telc Deutsch B1. Bitte stellen Sie die Lautstärke Ihrer Kopfhörer so ein, dass Sie diese Ansage klar und deutlich verstehen können.',
  path.join(audioDir, 'audiocheck.m4a')
);

const seenTracks = new Map<string, string>();

for (const exam of SEED_EXAMS) {
  const parts = [
    {
      audioUrl: exam.content.hv1.audioUrl,
      text: `Hörverstehen Teil 1. Sie hören nun fünf kurze Texte. Sie hören diese Texte nur einmal.\n\n${exam.content.hv1.transcript}`,
    },
    {
      audioUrl: exam.content.hv2.audioUrl,
      text: `Hörverstehen Teil 2. Sie hören nun ein Gespräch.\n\n${exam.content.hv2.transcript}`,
    },
    {
      audioUrl: exam.content.hv3.audioUrl,
      text: `Hörverstehen Teil 3. Sie hören nun fünf kurze Texte. Sie hören jeden Text zweimal.\n\n${exam.content.hv3.transcript}`,
    },
  ];

  for (const part of parts) {
    if (seenTracks.has(part.audioUrl)) continue;
    seenTracks.set(part.audioUrl, part.text);
    const filename = path.basename(part.audioUrl);
    renderGermanAudio(part.text, path.join(audioDir, filename));
  }
}

console.log(`Audio sync complete: ${seenTracks.size} unique exam tracks verified.`);
