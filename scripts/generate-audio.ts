import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { SEED_EXAMS } from '../src/lib/seed-data';

export interface VoiceSpec {
  voice: string;
  rate: string;
  pitch: string;
}

export interface AudioSegmentSpec {
  text: string;
  voice: string;
  rate: string;
  pitch: string;
  pauseAfterMs: number;
  speakerLabel?: string;
}

export interface AudioTrackManifest {
  audioUrl: string;
  outM4aPath: string;
  partType: 'check' | 'hv1' | 'hv2' | 'hv3';
  segments: AudioSegmentSpec[];
}

const FEMALE_VOICES: VoiceSpec[] = [
  { voice: 'de-CH-LeniNeural', rate: '-3%', pitch: '+0Hz' },
  { voice: 'de-AT-IngridNeural', rate: '-4%', pitch: '+0Hz' },
  { voice: 'de-DE-TanjaNeural', rate: '-3%', pitch: '-3Hz' },
  { voice: 'de-CH-LeniNeural', rate: '-5%', pitch: '-9Hz' },
];

const MALE_VOICES: VoiceSpec[] = [
  { voice: 'de-DE-ChristophNeural', rate: '-3%', pitch: '+0Hz' },
  { voice: 'de-AT-JonasNeural', rate: '-3%', pitch: '+0Hz' },
  { voice: 'de-CH-JanNeural', rate: '-4%', pitch: '-2Hz' },
  { voice: 'de-DE-ChristophNeural', rate: '-5%', pitch: '-8Hz' },
];

const ANNOUNCER_FEMALE: VoiceSpec = {
  voice: 'de-DE-TanjaNeural',
  rate: '-4%',
  pitch: '+0Hz',
};

const ANNOUNCER_MALE: VoiceSpec = {
  voice: 'de-DE-ChristophNeural',
  rate: '-4%',
  pitch: '+0Hz',
};

function voiceKey(spec: VoiceSpec): string {
  return `${spec.voice}|${spec.pitch}`;
}

function makeSegment(
  text: string,
  spec: VoiceSpec,
  pauseAfterMs: number,
  speakerLabel?: string
): AudioSegmentSpec {
  return {
    text: text.trim(),
    voice: spec.voice,
    rate: spec.rate,
    pitch: spec.pitch,
    pauseAfterMs,
    ...(speakerLabel ? { speakerLabel } : {}),
  };
}

function pickDistinctVoice(
  pool: VoiceSpec[],
  preferredIndex: number,
  disallowedKeys: Set<string>,
  lastUsedKey?: string
): VoiceSpec {
  for (let offset = 0; offset < pool.length; offset++) {
    const idx = (preferredIndex + offset) % pool.length;
    const candidate = pool[idx];
    const key = voiceKey(candidate);
    if (!disallowedKeys.has(key) && key !== lastUsedKey) {
      return candidate;
    }
  }
  for (let offset = 0; offset < pool.length; offset++) {
    const idx = (preferredIndex + offset) % pool.length;
    const candidate = pool[idx];
    if (voiceKey(candidate) !== lastUsedKey) {
      return candidate;
    }
  }
  return pool[preferredIndex % pool.length];
}

function pickHv1Voice(
  isFemale: boolean,
  body: string,
  femaleIdx: number,
  maleIdx: number,
  usedKeys: Set<string>,
  lastKey?: string
): { spec: VoiceSpec; nextFemaleIdx: number; nextMaleIdx: number } {
  const pool = isFemale ? FEMALE_VOICES : MALE_VOICES;
  let preferred = isFemale ? femaleIdx : maleIdx;

  // Regional flavor hints for DACH names in HV1
  if (isFemale && /ruttnigg|wien/i.test(body)) preferred = 1; // de-AT-IngridNeural
  if (!isFemale && /thurnherr|schweiz|zürich/i.test(body)) preferred = 2; // de-CH-JanNeural

  const spec = pickDistinctVoice(pool, preferred, usedKeys, lastKey);
  usedKeys.add(voiceKey(spec));
  return {
    spec,
    nextFemaleIdx: isFemale ? femaleIdx + 1 : femaleIdx,
    nextMaleIdx: isFemale ? maleIdx : maleIdx + 1,
  };
}

function buildHv1Segments(transcript: string): AudioSegmentSpec[] {
  const blocks = transcript
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  const firstFemale = /^Sprecherin\b/i.test(blocks[0] ?? '');
  const announcer = firstFemale ? ANNOUNCER_MALE : ANNOUNCER_FEMALE;
  const announcerKey = voiceKey(announcer);

  const segments: AudioSegmentSpec[] = [
    makeSegment(
      'Hörverstehen Teil 1. Sie hören nun fünf kurze Texte. Sie hören diese Texte nur einmal.',
      announcer,
      750,
      'Ansage'
    ),
  ];

  const usedKeys = new Set<string>();
  let femaleIdx = 0;
  let maleIdx = 0;
  let lastSpeakerKey = announcerKey;

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    const match = block.match(/^(Sprecher(?:in)?)\s*\d+\s*(?:\(Aufgabe\s*(\d+)\))?:\s*([\s\S]+)$/i);
    const label = match ? match[1] : 'Sprecher';
    const itemNum = match?.[2] ? Number(match[2]) : 41 + i;
    const body = match ? match[3].trim() : block;
    const isFemale = label.toLowerCase() === 'sprecherin';
    const itemAnnouncer = isFemale ? ANNOUNCER_MALE : ANNOUNCER_FEMALE;

    segments.push(
      makeSegment(`Aufgabe ${itemNum}.`, itemAnnouncer, 420, 'Ansage')
    );

    const chosen = pickHv1Voice(
      isFemale,
      body,
      femaleIdx,
      maleIdx,
      usedKeys,
      lastSpeakerKey
    );
    femaleIdx = chosen.nextFemaleIdx;
    maleIdx = chosen.nextMaleIdx;
    lastSpeakerKey = voiceKey(chosen.spec);

    segments.push(makeSegment(body, chosen.spec, 950, `${label} ${itemNum}`));
  }

  return segments;
}

function inferHv2SpeakerVoice(
  speakerTag: string,
  usedKeys: Set<string>,
  femaleIdx: number,
  maleIdx: number
): { spec: VoiceSpec; nextFemaleIdx: number; nextMaleIdx: number } {
  const lower = speakerTag.toLowerCase();
  const isFemale =
    lower.includes('moderatorin') ||
    lower.includes('lehrerin') ||
    lower.startsWith('frau ');

  const pool = isFemale ? FEMALE_VOICES : MALE_VOICES;
  let preferred = isFemale ? femaleIdx : maleIdx;

  // Authentic DACH / host pairings
  if (lower === 'moderatorin') {
    preferred = 2; // de-DE-TanjaNeural
  } else if (lower === 'moderator') {
    preferred = 0; // de-DE-ChristophNeural
  } else if (/wenger|imbach|schweiz/.test(lower)) {
    preferred = 0; // de-CH-LeniNeural
  } else if (/reiter|wallner/.test(lower)) {
    preferred = 1; // de-AT-IngridNeural
  } else if (/thurnherr|maurer/.test(lower)) {
    preferred = 2; // de-CH-JanNeural
  } else if (/bachinger/.test(lower)) {
    preferred = 1; // de-AT-JonasNeural
  } else if (/böck|schaefer|schäfer|weber|lehrerin|bach/.test(lower)) {
    preferred = 1; // de-AT-IngridNeural (distinct from Moderatorin Tanja & Swiss Leni)
  }

  const spec = pickDistinctVoice(pool, preferred, usedKeys);
  usedKeys.add(voiceKey(spec));
  return {
    spec,
    nextFemaleIdx: isFemale ? femaleIdx + 1 : femaleIdx,
    nextMaleIdx: isFemale ? maleIdx : maleIdx + 1,
  };
}

function buildHv2Segments(transcript: string): AudioSegmentSpec[] {
  const lines = transcript
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const turns: Array<{ speaker: string; text: string }> = [];
  for (const line of lines) {
    const m = line.match(/^([^:\n]{2,40}):\s*(.+)$/);
    if (m) {
      turns.push({ speaker: m[1].trim(), text: m[2].trim() });
    } else if (turns.length > 0) {
      turns[turns.length - 1].text += ` ${line}`;
    } else {
      turns.push({ speaker: 'Sprecher', text: line });
    }
  }

  const speakerVoiceMap = new Map<string, VoiceSpec>();
  const usedKeys = new Set<string>();
  let femaleIdx = 0;
  let maleIdx = 0;

  for (const turn of turns) {
    if (!speakerVoiceMap.has(turn.speaker)) {
      const assigned = inferHv2SpeakerVoice(
        turn.speaker,
        usedKeys,
        femaleIdx,
        maleIdx
      );
      speakerVoiceMap.set(turn.speaker, assigned.spec);
      femaleIdx = assigned.nextFemaleIdx;
      maleIdx = assigned.nextMaleIdx;
    }
  }

  const firstSpeaker = turns[0]?.speaker;
  const firstVoice = firstSpeaker ? speakerVoiceMap.get(firstSpeaker) : undefined;
  const firstKey = firstVoice ? voiceKey(firstVoice) : '';

  // Ensure intro announcer differs in timbre/gender from the very first speaker
  const firstIsFemale =
    firstSpeaker &&
    (firstSpeaker.toLowerCase().includes('moderatorin') ||
      firstSpeaker.toLowerCase().includes('lehrerin') ||
      firstSpeaker.toLowerCase().startsWith('frau '));
  const introAnnouncer =
    firstIsFemale || firstKey === voiceKey(ANNOUNCER_FEMALE)
      ? ANNOUNCER_MALE
      : ANNOUNCER_FEMALE;

  const segments: AudioSegmentSpec[] = [
    makeSegment(
      'Hörverstehen Teil 2. Sie hören nun ein Gespräch.',
      introAnnouncer,
      800,
      'Ansage'
    ),
  ];

  for (let i = 0; i < turns.length; i++) {
    const turn = turns[i];
    const spec = speakerVoiceMap.get(turn.speaker) ?? ANNOUNCER_MALE;
    const isQuestion = turn.text.endsWith('?');
    segments.push(
      makeSegment(turn.text, spec, isQuestion ? 420 : 340, turn.speaker)
    );
  }

  return segments;
}

function pickHv3Voice(
  body: string,
  index: number,
  usedKeys: Set<string>,
  lastKey: string
): { spec: VoiceSpec; announcer: VoiceSpec } {
  const lower = body.toLowerCase();

  // Special persona: Oma Helga
  if (lower.includes('oma helga')) {
    const spec: VoiceSpec = {
      voice: 'de-AT-IngridNeural',
      rate: '-6%',
      pitch: '-8Hz',
    };
    return { spec, announcer: ANNOUNCER_MALE };
  }

  // Named callers or clearly female/male cues
  const explicitFemale =
    /\b(claudia|clara|jana|katrin|praxis|empfang|beraterinnen)\b/i.test(body);
  const explicitMale = /\b(herbst-konzerttournee|tenor)\b/i.test(body);
  const preferFemale = explicitFemale
    ? true
    : explicitMale
      ? false
      : index % 2 === 0;

  const pool = preferFemale ? FEMALE_VOICES : MALE_VOICES;
  let preferred = preferFemale ? Math.floor(index / 2) : Math.floor(index / 2);

  if (lower.includes('österreich') || lower.includes('wiener')) {
    preferred = 1; // Austrian voice (Ingrid / Jonas)
  } else if (lower.includes('schweiz')) {
    preferred = preferFemale ? 0 : 2; // Swiss voice (Leni / Jan)
  }

  const spec = pickDistinctVoice(pool, preferred, usedKeys, lastKey);
  usedKeys.add(voiceKey(spec));
  const announcer = preferFemale ? ANNOUNCER_MALE : ANNOUNCER_FEMALE;
  return { spec, announcer };
}

function buildHv3Segments(transcript: string): AudioSegmentSpec[] {
  const blocks = transcript
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  const usedKeys = new Set<string>();
  const firstPick = pickHv3Voice(blocks[0] ?? '', 0, new Set(), '');
  const introAnnouncer =
    voiceKey(firstPick.spec) === voiceKey(ANNOUNCER_FEMALE) ||
    firstPick.spec.voice.includes('Leni') ||
    firstPick.spec.voice.includes('Ingrid') ||
    firstPick.spec.voice.includes('Tanja')
      ? ANNOUNCER_MALE
      : ANNOUNCER_FEMALE;

  const segments: AudioSegmentSpec[] = [
    makeSegment(
      'Hörverstehen Teil 3. Sie hören nun fünf kurze Texte. Sie hören jeden Text zweimal.',
      introAnnouncer,
      750,
      'Ansage'
    ),
  ];

  let lastKey = voiceKey(introAnnouncer);
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    const m = block.match(/^Text\s*\d+\s*(?:\(Aufgabe\s*(\d+)\))?:\s*([\s\S]+)$/i);
    const itemNum = m?.[1] ? Number(m[1]) : 56 + i;
    const body = m ? m[2].trim() : block;

    const { spec, announcer } = pickHv3Voice(body, i, usedKeys, lastKey);
    segments.push(
      makeSegment(`Aufgabe ${itemNum}.`, announcer, 420, 'Ansage')
    );
    segments.push(makeSegment(body, spec, 950, `Text ${itemNum}`));
    lastKey = voiceKey(spec);
  }

  return segments;
}

export function buildAllAudioManifest(
  repoRoot = process.cwd()
): { tracks: AudioTrackManifest[] } {
  const audioDir = path.join(repoRoot, 'public', 'audio');
  const tracks: AudioTrackManifest[] = [
    {
      audioUrl: '/audio/audiocheck.m4a',
      outM4aPath: path.join(audioDir, 'audiocheck.m4a'),
      partType: 'check',
      segments: [
        makeSegment(
          'Guten Tag. Dies ist der Audiotest für Ihre digitale Prüfung telc Deutsch B1. Bitte stellen Sie die Lautstärke Ihrer Kopfhörer so ein, dass Sie diese Ansage klar und deutlich verstehen können.',
          ANNOUNCER_FEMALE,
          200,
          'Ansage'
        ),
      ],
    },
  ];

  const seenUrls = new Set<string>(['/audio/audiocheck.m4a']);

  for (const exam of SEED_EXAMS) {
    const parts: Array<{
      partType: 'hv1' | 'hv2' | 'hv3';
      audioUrl: string;
      segments: AudioSegmentSpec[];
    }> = [
      {
        partType: 'hv1',
        audioUrl: exam.content.hv1.audioUrl,
        segments: buildHv1Segments(exam.content.hv1.transcript),
      },
      {
        partType: 'hv2',
        audioUrl: exam.content.hv2.audioUrl,
        segments: buildHv2Segments(exam.content.hv2.transcript),
      },
      {
        partType: 'hv3',
        audioUrl: exam.content.hv3.audioUrl,
        segments: buildHv3Segments(exam.content.hv3.transcript),
      },
    ];

    for (const part of parts) {
      if (seenUrls.has(part.audioUrl)) continue;
      seenUrls.add(part.audioUrl);
      const filename = path.basename(part.audioUrl);
      tracks.push({
        audioUrl: part.audioUrl,
        outM4aPath: path.join(audioDir, filename),
        partType: part.partType,
        segments: part.segments,
      });
    }
  }

  return { tracks };
}

function runCli() {
  const args = process.argv.slice(2);
  const manifestFlagIdx = args.indexOf('--manifest-only');
  const manifestOnlyPath =
    manifestFlagIdx >= 0 ? args[manifestFlagIdx + 1] : undefined;
  const force = args.includes('--force');

  const manifest = buildAllAudioManifest(process.cwd());

  if (manifestOnlyPath) {
    fs.mkdirSync(path.dirname(manifestOnlyPath), { recursive: true });
    fs.writeFileSync(
      manifestOnlyPath,
      JSON.stringify(manifest, null, 2),
      'utf8'
    );
    console.log(
      `Wrote manifest with ${manifest.tracks.length} tracks to ${manifestOnlyPath}`
    );
    return;
  }

  const cacheDir = path.join(process.cwd(), '.audio-cache');
  const manifestPath = path.join(cacheDir, 'manifest.json');
  fs.mkdirSync(cacheDir, { recursive: true });
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');

  const pythonBin = process.env.EDGE_TTS_PYTHON || 'python3';
  const pyScript = path.join(process.cwd(), 'scripts', 'synthesize_audio.py');
  const pyArgs = [pyScript, manifestPath, cacheDir];
  if (force) pyArgs.push('--force');
  execFileSync(pythonBin, pyArgs, { stdio: 'inherit' });
}

if (require.main === module) {
  runCli();
}
