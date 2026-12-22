import fs from 'node:fs';
import path from 'node:path';
import { MIT_ERFOLG_BLUEPRINTS } from '../src/lib/pdf-bank/mit-erfolg';

interface VoiceSpec {
  voice: string;
  rate: string;
  pitch: string;
}

interface AudioSegmentSpec {
  text: string;
  voice: string;
  rate: string;
  pitch: string;
  pauseAfterMs: number;
  speakerLabel?: string;
}

interface AudioTrackManifest {
  audioUrl: string;
  outM4aPath: string;
  partType: 'hv1' | 'hv2' | 'hv3';
  segments: AudioSegmentSpec[];
}

const FEMALE_VOICES: VoiceSpec[] = [
  { voice: 'de-DE-KatjaNeural', rate: '-3%', pitch: '+0Hz' },
  { voice: 'de-AT-IngridNeural', rate: '-4%', pitch: '+0Hz' },
  { voice: 'de-CH-LeniNeural', rate: '-3%', pitch: '+0Hz' },
  { voice: 'de-DE-AmalaNeural', rate: '-3%', pitch: '+0Hz' },
];

const MALE_VOICES: VoiceSpec[] = [
  { voice: 'de-DE-ConradNeural', rate: '-3%', pitch: '+0Hz' },
  { voice: 'de-AT-JonasNeural', rate: '-3%', pitch: '+0Hz' },
  { voice: 'de-CH-JanNeural', rate: '-4%', pitch: '+0Hz' },
  { voice: 'de-DE-KillianNeural', rate: '-3%', pitch: '+0Hz' },
];

const ANNOUNCER_FEMALE: VoiceSpec = {
  voice: 'de-DE-SeraphinaMultilingualNeural',
  rate: '-4%',
  pitch: '+0Hz',
};

const ANNOUNCER_MALE: VoiceSpec = {
  voice: 'de-DE-FlorianMultilingualNeural',
  rate: '-4%',
  pitch: '+0Hz',
};

const EXPLICIT_SPEAKER_VOICES: Record<string, VoiceSpec> = {
  moderator: { voice: 'de-DE-FlorianMultilingualNeural', rate: '-3%', pitch: '+0Hz' },
  moderatorin: { voice: 'de-DE-SeraphinaMultilingualNeural', rate: '-3%', pitch: '+0Hz' },
  lukas: { voice: 'de-DE-KillianNeural', rate: '-2%', pitch: '+2Hz' },
  hannah: { voice: 'de-DE-AmalaNeural', rate: '-2%', pitch: '+2Hz' },
  miriam: { voice: 'de-DE-KatjaNeural', rate: '-3%', pitch: '+1Hz' },
  stefan: { voice: 'de-DE-ConradNeural', rate: '-3%', pitch: '-1Hz' },
  'frau keller': { voice: 'de-AT-IngridNeural', rate: '-4%', pitch: '+0Hz' },
  tarek: { voice: 'de-AT-JonasNeural', rate: '-3%', pitch: '+1Hz' },
  nora: { voice: 'de-CH-LeniNeural', rate: '-3%', pitch: '+1Hz' },
  jonas: { voice: 'de-CH-JanNeural', rate: '-3%', pitch: '+0Hz' },
  'frau richter': { voice: 'de-AT-IngridNeural', rate: '-4%', pitch: '-2Hz' },
  vater: { voice: 'de-DE-ConradNeural', rate: '-4%', pitch: '-4Hz' },
  mutter: { voice: 'de-DE-KatjaNeural', rate: '-3%', pitch: '-1Hz' },
  sohn: { voice: 'de-DE-KillianNeural', rate: '-1%', pitch: '+6Hz' },
};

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

function voiceKey(spec: VoiceSpec): string {
  return `${spec.voice}|${spec.pitch}`;
}

function pickDistinctVoice(
  pool: VoiceSpec[],
  preferredIndex: number,
  usedKeys: Set<string>,
  lastKey?: string
): VoiceSpec {
  for (let offset = 0; offset < pool.length; offset++) {
    const candidate = pool[(preferredIndex + offset) % pool.length];
    const key = voiceKey(candidate);
    if (!usedKeys.has(key) && key !== lastKey) {
      return candidate;
    }
  }
  return pool[preferredIndex % pool.length];
}

function buildHv1Segments(transcript: string, isShort: boolean): AudioSegmentSpec[] {
  const blocks = transcript
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  const countWord = isShort ? 'drei kurze Stellungnahmen' : 'fünf kurze Stellungnahmen';
  const segments: AudioSegmentSpec[] = [
    makeSegment(
      `Hörverstehen Teil 1. Sie hören nun ${countWord}. Sie hören diese Texte nur einmal.`,
      ANNOUNCER_FEMALE,
      750,
      'Ansage'
    ),
  ];

  const usedKeys = new Set<string>();
  let femaleIdx = 0;
  let maleIdx = 0;
  let lastKey = voiceKey(ANNOUNCER_FEMALE);

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    const modMatch = block.match(/^(Moderator(?:in)?):\s*([\s\S]+)$/i);
    if (modMatch) {
      const isModFemale = modMatch[1].toLowerCase() === 'moderatorin';
      const spec = isModFemale ? ANNOUNCER_FEMALE : ANNOUNCER_MALE;
      segments.push(makeSegment(modMatch[2], spec, 650, modMatch[1]));
      lastKey = voiceKey(spec);
      continue;
    }

    const spMatch = block.match(/^(Sprecher(?:in)?)\s*\d+\s*(?:\(Aufgabe\s*(\d+)\))?:\s*([\s\S]+)$/i);
    const label = spMatch ? spMatch[1] : 'Sprecher';
    const itemNum = spMatch?.[2] ? Number(spMatch[2]) : undefined;
    const body = spMatch ? spMatch[3].trim() : block;
    const isFemale = label.toLowerCase() === 'sprecherin';
    const itemAnnouncer = isFemale ? ANNOUNCER_MALE : ANNOUNCER_FEMALE;

    if (itemNum !== undefined) {
      const displayLabel = isShort ? `Stellungnahme ${itemNum - 40}.` : `Aufgabe ${itemNum}.`;
      segments.push(makeSegment(displayLabel, itemAnnouncer, 420, 'Ansage'));
    }

    const pool = isFemale ? FEMALE_VOICES : MALE_VOICES;
    const spec = pickDistinctVoice(
      pool,
      isFemale ? femaleIdx++ : maleIdx++,
      usedKeys,
      lastKey
    );
    usedKeys.add(voiceKey(spec));
    lastKey = voiceKey(spec);
    segments.push(makeSegment(body, spec, 900, `${label} ${itemNum ?? i + 1}`));
  }

  return segments;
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
    }
  }

  const speakerVoiceMap = new Map<string, VoiceSpec>();
  const usedKeys = new Set<string>();
  let femaleIdx = 0;
  let maleIdx = 0;

  for (const turn of turns) {
    if (speakerVoiceMap.has(turn.speaker)) continue;
    const lower = turn.speaker.toLowerCase();
    const explicit = EXPLICIT_SPEAKER_VOICES[lower];
    if (explicit) {
      speakerVoiceMap.set(turn.speaker, explicit);
      usedKeys.add(voiceKey(explicit));
      continue;
    }
    const isFemale =
      lower.includes('moderatorin') ||
      lower.includes('mutter') ||
      lower.startsWith('frau ') ||
      /(a|e|i)$/.test(lower);
    const pool = isFemale ? FEMALE_VOICES : MALE_VOICES;
    const spec = pickDistinctVoice(pool, isFemale ? femaleIdx++ : maleIdx++, usedKeys);
    usedKeys.add(voiceKey(spec));
    speakerVoiceMap.set(turn.speaker, spec);
  }

  const firstSpeakerKey = turns[0]
    ? voiceKey(speakerVoiceMap.get(turns[0].speaker) ?? ANNOUNCER_MALE)
    : '';
  const introAnnouncer =
    firstSpeakerKey === voiceKey(ANNOUNCER_FEMALE)
      ? ANNOUNCER_MALE
      : ANNOUNCER_FEMALE;

  const segments: AudioSegmentSpec[] = [
    makeSegment(
      'Hörverstehen Teil 2. Sie hören nun ein Gespräch. Sie hören das Gespräch zweimal.',
      introAnnouncer,
      800,
      'Ansage'
    ),
  ];

  for (const turn of turns) {
    const spec = speakerVoiceMap.get(turn.speaker) ?? ANNOUNCER_MALE;
    const pause = turn.text.endsWith('?') ? 430 : 340;
    segments.push(makeSegment(turn.text, spec, pause, turn.speaker));
  }

  return segments;
}

function buildHv3Segments(transcript: string, isShort: boolean): AudioSegmentSpec[] {
  const blocks = transcript
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  const countWord = isShort ? 'drei kurze Texte' : 'fünf kurze Texte';
  const segments: AudioSegmentSpec[] = [
    makeSegment(
      `Hörverstehen Teil 3. Sie hören nun ${countWord}. Sie hören jeden Text zweimal.`,
      ANNOUNCER_MALE,
      750,
      'Ansage'
    ),
  ];

  const usedKeys = new Set<string>();
  let lastKey = voiceKey(ANNOUNCER_MALE);

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    const m = block.match(/^Text\s*\d+\s*(?:\(Aufgabe\s*(\d+)\))?:\s*([\s\S]+)$/i);
    const itemNum = m?.[1] ? Number(m[1]) : 56 + i;
    const body = m ? m[2].trim() : block;
    const preferFemale = i % 2 === 0;
    const pool = preferFemale ? FEMALE_VOICES : MALE_VOICES;
    const spec = pickDistinctVoice(pool, Math.floor(i / 2), usedKeys, lastKey);
    const announcer = preferFemale ? ANNOUNCER_MALE : ANNOUNCER_FEMALE;
    usedKeys.add(voiceKey(spec));
    lastKey = voiceKey(spec);

    segments.push(
      makeSegment(`Aufgabe ${itemNum}.`, announcer, 420, 'Ansage')
    );
    segments.push(makeSegment(body, spec, 950, `Text ${itemNum}`));
  }

  return segments;
}

function run() {
  const outIdx = process.argv.indexOf('--out');
  const outPath =
    outIdx >= 0 && process.argv[outIdx + 1]
      ? process.argv[outIdx + 1]
      : path.join(process.cwd(), '.audio-cache', 'mit-erfolg-manifest.json');

  const audioDir = path.join(process.cwd(), 'public', 'audio');
  const tracks: AudioTrackManifest[] = [];

  for (const bp of MIT_ERFOLG_BLUEPRINTS) {
    const isShort = bp.variant === 'kurztest';
    const items: Array<{ partType: 'hv1' | 'hv2' | 'hv3'; audioUrl: string; segments: AudioSegmentSpec[] }> = [
      {
        partType: 'hv1',
        audioUrl: bp.content.hv1.audioUrl,
        segments: buildHv1Segments(bp.content.hv1.transcript, isShort),
      },
      {
        partType: 'hv2',
        audioUrl: bp.content.hv2.audioUrl,
        segments: buildHv2Segments(bp.content.hv2.transcript),
      },
      {
        partType: 'hv3',
        audioUrl: bp.content.hv3.audioUrl,
        segments: buildHv3Segments(bp.content.hv3.transcript, isShort),
      },
    ];

    for (const item of items) {
      if (!item.audioUrl) continue;
      const filename = path.basename(item.audioUrl);
      tracks.push({
        audioUrl: item.audioUrl,
        outM4aPath: path.join(audioDir, filename),
        partType: item.partType,
        segments: item.segments,
      });
    }
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify({ tracks }, null, 2), 'utf8');
  const totalSegs = tracks.reduce((sum, t) => sum + t.segments.length, 0);
  console.log(`Wrote ${tracks.length} tracks (${totalSegs} speech segments) -> ${outPath}`);
}

run();
