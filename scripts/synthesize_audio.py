#!/usr/bin/env python3
"""
Reads a JSON audio manifest produced by `scripts/generate-audio.ts`,
synthesizes speech segments via Microsoft Edge Neural TTS (`edge-tts`),
normalizes RMS loudness cleanly, inserts natural studio pauses, and encodes
each final `.m4a` track via macOS `afconvert`.

Supports splitting `--fetch-only` (network TTS cache) and `--stitch-only`
(local PCM mixing + M4A encoding).
"""

import asyncio
import hashlib
import json
import math
import os
import struct
import subprocess
import sys
import wave
from pathlib import Path

try:
    import edge_tts
except ImportError:
    edge_tts = None

TARGET_RMS = 2800.0
MAX_PEAK = 30000.0
SAMPLE_RATE = 24000


def segment_hash(seg: dict) -> str:
    key = json.dumps(
        [seg["text"], seg["voice"], seg.get("rate", "+0%"), seg.get("pitch", "+0Hz")],
        ensure_ascii=False,
    )
    return hashlib.sha256(key.encode("utf-8")).hexdigest()[:20]


async def synthesize_missing(segments: list[dict], cache_dir: Path, concurrency: int = 4) -> None:
    if edge_tts is None:
        raise RuntimeError(
            "edge-tts is not installed in this Python environment. Install with `pip install edge-tts`."
        )

    cache_dir.mkdir(parents=True, exist_ok=True)
    sem = asyncio.Semaphore(concurrency)

    unique_map: dict[str, dict] = {}
    for seg in segments:
        h = segment_hash(seg)
        if h not in unique_map:
            unique_map[h] = seg

    pending = [
        (h, seg)
        for h, seg in unique_map.items()
        if not (cache_dir / f"{h}.mp3").exists()
        or (cache_dir / f"{h}.mp3").stat().st_size < 500
    ]

    print(f"Unique speech segments: {len(unique_map)} (need synthesis: {len(pending)})")
    if not pending:
        return

    completed = 0

    async def worker(h: str, seg: dict) -> None:
        nonlocal completed
        out_mp3 = cache_dir / f"{h}.mp3"
        tmp_mp3 = cache_dir / f"{h}.tmp.mp3"
        async with sem:
            last_err = None
            for attempt in range(4):
                try:
                    comm = edge_tts.Communicate(
                        seg["text"],
                        seg["voice"],
                        rate=seg.get("rate", "+0%"),
                        pitch=seg.get("pitch", "+0Hz"),
                    )
                    await asyncio.wait_for(comm.save(str(tmp_mp3)), timeout=30.0)
                    if tmp_mp3.exists() and tmp_mp3.stat().st_size >= 500:
                        tmp_mp3.replace(out_mp3)
                        completed += 1
                        if completed % 25 == 0 or completed == len(pending):
                            print(f"Synthesized {completed}/{len(pending)} segments")
                        return
                except Exception as exc:
                    last_err = exc
                    await asyncio.sleep(0.8 * (attempt + 1))
            raise RuntimeError(f"Failed TTS segment {h}: {last_err}")

    await asyncio.gather(*(worker(h, seg) for h, seg in pending))


def ensure_wav(mp3_path: Path, wav_path: Path) -> None:
    if wav_path.exists() and wav_path.stat().st_size > 44:
        return
    subprocess.run(
        [
            "/usr/bin/afconvert",
            "-f",
            "WAVE",
            "-d",
            f"LEI16@{SAMPLE_RATE}",
            "-c",
            "1",
            str(mp3_path),
            str(wav_path),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def trim_silence_and_normalize(raw_bytes: bytes) -> bytes:
    n = len(raw_bytes) // 2
    if n == 0:
        return b""
    samples = list(struct.unpack(f"<{n}h", raw_bytes))

    # Trim leading/trailing near-silence while retaining 40ms breath margin
    thresh = 160
    margin = int(SAMPLE_RATE * 0.04)
    start = 0
    while start < n and abs(samples[start]) < thresh:
        start += 1
    end = n - 1
    while end > start and abs(samples[end]) < thresh:
        end -= 1
    start = max(0, start - margin)
    end = min(n, end + margin + 1)
    sliced = samples[start:end] if start < end else samples

    # Compute active RMS over non-silent frames
    active = [s for s in sliced if abs(s) > 120]
    if active:
        rms = math.sqrt(sum(s * s for s in active) / len(active))
        gain = TARGET_RMS / max(150.0, rms)
        peak = max(abs(s) for s in sliced)
        if peak * gain > MAX_PEAK:
            gain = MAX_PEAK / max(1, peak)
        gain = min(2.4, max(0.55, gain))
    else:
        gain = 1.0

    # Gentle 8ms fade-in/out to prevent clicks at stitch boundaries
    fade = min(len(sliced) // 2, int(SAMPLE_RATE * 0.008))
    out = []
    for i, s in enumerate(sliced):
        val = s * gain
        if i < fade:
            val *= i / max(1, fade)
        elif i >= len(sliced) - fade:
            val *= (len(sliced) - 1 - i) / max(1, fade)
        iv = int(round(val))
        if iv > 32767:
            iv = 32767
        elif iv < -32768:
            iv = -32768
        out.append(iv)

    return struct.pack(f"<{len(out)}h", *out)


def silence_bytes(ms: int) -> bytes:
    frames = max(0, int(round(SAMPLE_RATE * ms / 1000.0)))
    return b"\x00\x00" * frames


def stitch_tracks(tracks: list[dict], cache_dir: Path, force: bool = False) -> None:
    wav_cache = cache_dir / "wav"
    wav_cache.mkdir(parents=True, exist_ok=True)

    for track in tracks:
        out_m4a = Path(track["outM4aPath"])
        out_m4a.parent.mkdir(parents=True, exist_ok=True)
        if not force and out_m4a.exists() and out_m4a.stat().st_size > 1000:
            continue

        combined_wav = wav_cache / f"{out_m4a.stem}.combined.wav"
        pcm_chunks = [silence_bytes(200)]

        for idx, seg in enumerate(track["segments"]):
            h = segment_hash(seg)
            mp3_path = cache_dir / f"{h}.mp3"
            wav_path = wav_cache / f"{h}.wav"
            ensure_wav(mp3_path, wav_path)

            with wave.open(str(wav_path), "rb") as w:
                raw = w.readframes(w.getnframes())
            pcm_chunks.append(trim_silence_and_normalize(raw))
            pause_ms = int(seg.get("pauseAfterMs", 400))
            if pause_ms > 0 and idx < len(track["segments"]) - 1:
                pcm_chunks.append(silence_bytes(pause_ms))

        pcm_chunks.append(silence_bytes(250))

        with wave.open(str(combined_wav), "wb") as out_w:
            out_w.setnchannels(1)
            out_w.setsampwidth(2)
            out_w.setframerate(SAMPLE_RATE)
            out_w.writeframes(b"".join(pcm_chunks))

        tmp_m4a = out_m4a.with_suffix(".tmp.m4a")
        subprocess.run(
            [
                "/usr/bin/afconvert",
                "-f",
                "m4af",
                "-d",
                "aac",
                str(combined_wav),
                str(tmp_m4a),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        tmp_m4a.replace(out_m4a)
        if combined_wav.exists():
            combined_wav.unlink()
        print(f"Rendered: {out_m4a.name} ({out_m4a.stat().st_size} bytes, {len(track['segments'])} segments)")


def main() -> None:
    args = sys.argv[1:]
    if not args:
        raise SystemExit("Usage: synthesize_audio.py <manifest.json> <cache_dir> [--fetch-only | --stitch-only | --force]")

    manifest_path = Path(args[0])
    cache_dir = Path(args[1])
    fetch_only = "--fetch-only" in args
    stitch_only = "--stitch-only" in args
    force = "--force" in args

    data = json.loads(manifest_path.read_text(encoding="utf-8"))
    tracks = data["tracks"]
    all_segments = [seg for t in tracks for seg in t["segments"]]

    if not stitch_only:
        asyncio.run(synthesize_missing(all_segments, cache_dir))

    if not fetch_only:
        stitch_tracks(tracks, cache_dir, force=force)


if __name__ == "__main__":
    main()
