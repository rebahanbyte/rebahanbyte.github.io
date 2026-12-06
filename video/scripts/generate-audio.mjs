#!/usr/bin/env node
/**
 * Prepares all static assets, generates ElevenLabs voiceover MP3s with
 * word-level timestamps, and synthesizes a warm royalty-free ambient BGM
 * (unless a custom public/audio/bgm.mp3 is provided).
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const VIDEO_ROOT = path.resolve(__dirname, "..");
const REPO_ROOT = path.resolve(VIDEO_ROOT, "..");
const PUBLIC_DIR = path.join(VIDEO_ROOT, "public");
const ASSETS_DIR = path.join(PUBLIC_DIR, "assets");
const VOICE_DIR = path.join(PUBLIC_DIR, "voiceover");
const AUDIO_DIR = path.join(PUBLIC_DIR, "audio");

const SCENES = JSON.parse(
  fs.readFileSync(path.join(VIDEO_ROOT, "src", "scenes-data.json"), "utf8"),
);

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copySiteAssets() {
  ensureDir(path.join(ASSETS_DIR, "screens"));
  fs.copyFileSync(
    path.join(REPO_ROOT, "rebahan-byte-apps", "assets", "brand", "favicon.svg"),
    path.join(ASSETS_DIR, "favicon.svg"),
  );
  const screensSrc = path.join(REPO_ROOT, "rebahan-byte-apps", "assets", "screens");
  for (const name of fs.readdirSync(screensSrc)) {
    if (name.endsWith(".svg") || name.endsWith(".png")) {
      fs.copyFileSync(
        path.join(screensSrc, name),
        path.join(ASSETS_DIR, "screens", name),
      );
    }
  }
  console.log("Copied site brand logo and 6 UI screens into public/assets/");
}

/**
 * Generates a gentle, warm, royalty-free lo-fi Rhodes chord pad (stereo WAV).
 * Chord progression: Fmaj7 -> Cmaj7 -> Dm7 -> Bbmaj7 (calm, cozy workspace vibe).
 */
function generateWarmAmbientWav(outPath, durationSec = 60) {
  const sampleRate = 44100;
  const numChannels = 2;
  const totalSamples = Math.floor(sampleRate * durationSec);
  const dataSize = totalSamples * numChannels * 2;
  const buf = Buffer.alloc(44 + dataSize);

  // RIFF/WAV header
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(numChannels, 22);
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * numChannels * 2, 28);
  buf.writeUInt16LE(numChannels * 2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(dataSize, 40);

  // Warm electric-piano chord voicings (Hz)
  const chords = [
    [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
    [130.81, 196.0, 246.94, 293.66, 329.63], // Cmaj9
    [146.83, 220.0, 261.63, 329.63, 349.23], // Dm9
    [116.54, 174.61, 220.0, 261.63, 293.66], // Bbmaj9
  ];
  const barSec = 3.2;
  const pulseSec = barSec / 2;

  let offset = 44;
  for (let i = 0; i < totalSamples; i++) {
    const t = i / sampleRate;
    const chordIdx = Math.floor(t / barSec) % chords.length;
    const localBar = t % barSec;
    const chord = chords[chordIdx];

    // Smooth attack and soft sustain envelope per chord change
    const attack = Math.min(1, localBar / 0.24);
    const release = Math.min(1, Math.max(0, (barSec - localBar) / 0.35));
    const chordEnv = attack * release;

    // Subtle soft Rhodes bell pluck twice per bar
    const pulseT = t % pulseSec;
    const pluck = Math.exp(-pulseT * 2.4) * 0.32 + 0.68;

    let sampleL = 0;
    let sampleR = 0;
    for (let n = 0; n < chord.length; n++) {
      const f = chord[n];
      const w = 2 * Math.PI * f * t;
      // Fundamental + soft warm 2nd harmonic
      const tone =
        Math.sin(w) * 0.78 +
        Math.sin(w * 2) * 0.14 * Math.exp(-pulseT * 3.5) +
        Math.sin(w * 0.5) * (n === 0 ? 0.25 : 0);
      // Gentle stereo spread across chord tones
      const pan = n / Math.max(1, chord.length - 1);
      sampleL += tone * (1 - pan * 0.32);
      sampleR += tone * (0.68 + pan * 0.32);
    }

    // Soft master gain + global fade-in/out
    const globalIn = Math.min(1, t / 1.2);
    const globalOut = Math.min(1, Math.max(0, (durationSec - t) / 2.0));
    const gain = 0.085 * chordEnv * pluck * globalIn * globalOut;

    const l = Math.max(-1, Math.min(1, sampleL * gain));
    const r = Math.max(-1, Math.min(1, sampleR * gain));

    buf.writeInt16LE(Math.round(l * 32767), offset);
    buf.writeInt16LE(Math.round(r * 32767), offset + 2);
    offset += 4;
  }

  fs.writeFileSync(outPath, buf);
  console.log(`Generated warm ambient BGM: ${outPath} (${(buf.length / 1024 / 1024).toFixed(2)} MB)`);
}

function probeDurationSec(filePath) {
  try {
    const out = execFileSync(
      "ffprobe",
      [
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        filePath,
      ],
      { encoding: "utf8" },
    ).trim();
    const val = Number.parseFloat(out);
    if (Number.isFinite(val) && val > 0.2) return val;
  } catch {
    // ffprobe optional; fall back to alignment timestamps
  }
  return null;
}

/**
 * Aligns clean subtitle display words across the actual spoken time window
 * returned by ElevenLabs character alignment (or evenly across duration).
 */
function buildDisplayWordTimings(subtitleText, alignment, audioDurSec) {
  const displayWords = subtitleText.trim().split(/\s+/).filter(Boolean);
  if (displayWords.length === 0) return [];

  let speechStart = 0.15;
  let speechEnd = Math.max(0.6, audioDurSec - 0.3);

  if (
    alignment &&
    Array.isArray(alignment.character_start_times_seconds) &&
    Array.isArray(alignment.character_end_times_seconds) &&
    alignment.character_start_times_seconds.length > 0
  ) {
    const starts = alignment.character_start_times_seconds;
    const ends = alignment.character_end_times_seconds;
    speechStart = Math.max(0, starts[0] ?? 0);
    speechEnd = Math.max(speechStart + 0.4, ends[ends.length - 1] ?? speechEnd);
  }

  // Weight each display word slightly by character length for natural pacing.
  const weights = displayWords.map((w) => Math.max(2, w.replace(/[^\p{L}\p{N}]/gu, "").length));
  const totalW = weights.reduce((a, b) => a + b, 0);
  const span = Math.max(0.4, speechEnd - speechStart);

  let cursor = speechStart;
  return displayWords.map((text, idx) => {
    const dur = (weights[idx] / totalW) * span;
    const startSec = Number(cursor.toFixed(3));
    cursor += dur;
    const endSec = Number(cursor.toFixed(3));
    return { text, startSec, endSec };
  });
}

async function generateElevenLabsScene(scene, apiKey, voiceId) {
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}/with-timestamps`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "xi-api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      text: scene.spokenText,
      model_id: "eleven_multilingual_v2",
      voice_settings: {
        stability: 0.5,
        similarity_boost: 0.75,
        style: 0.28,
        use_speaker_boost: true,
      },
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`ElevenLabs failed for ${scene.id} (HTTP ${res.status}): ${body.slice(0, 300)}`);
  }

  const data = await res.json();
  if (!data.audio_base64) {
    throw new Error(`ElevenLabs returned no audio_base64 for ${scene.id}`);
  }

  const mp3Path = path.join(VOICE_DIR, `${scene.id}.mp3`);
  fs.writeFileSync(mp3Path, Buffer.from(data.audio_base64, "base64"));

  const alignment = data.alignment || data.normalized_alignment || null;
  const alignEnd =
    alignment?.character_end_times_seconds?.length > 0
      ? alignment.character_end_times_seconds[alignment.character_end_times_seconds.length - 1]
      : null;

  const probed = probeDurationSec(mp3Path);
  const baseAudioSec = probed ?? alignEnd ?? scene.defaultDurationSec;
  // Add a short breathing pause after each line for smooth visual pacing.
  const durationSec = Number((baseAudioSec + 0.55).toFixed(2));
  const words = buildDisplayWordTimings(scene.subtitleText, alignment, baseAudioSec);

  console.log(`Generated ${scene.id}.mp3 (${baseAudioSec.toFixed(2)}s speech -> ${durationSec}s scene)`);

  return {
    id: scene.id,
    audioFile: `voiceover/${scene.id}.mp3`,
    durationSec,
    subtitleText: scene.subtitleText,
    words,
  };
}

async function main() {
  ensureDir(VOICE_DIR);
  ensureDir(AUDIO_DIR);
  copySiteAssets();

  const customBgm = path.join(AUDIO_DIR, "bgm.mp3");
  let bgmFile = null;
  if (fs.existsSync(customBgm)) {
    bgmFile = "audio/bgm.mp3";
    console.log("Using custom BGM: public/audio/bgm.mp3");
  } else {
    const genBgm = path.join(AUDIO_DIR, "bgm.wav");
    generateWarmAmbientWav(genBgm, 70);
    bgmFile = "audio/bgm.wav";
  }

  const apiKey = (process.env.ELEVENLABS_API_KEY || "").trim();
  const voiceId = (process.env.ELEVENLABS_VOICE_ID || "").trim();

  const scenesOut = [];
  if (apiKey && voiceId) {
    console.log(`Generating ${SCENES.length} Indonesian voiceover scenes via ElevenLabs...`);
    for (const scene of SCENES) {
      scenesOut.push(await generateElevenLabsScene(scene, apiKey, voiceId));
    }
  } else {
    console.warn(
      "WARNING: ELEVENLABS_API_KEY or ELEVENLABS_VOICE_ID missing. Falling back to silent timing.",
    );
    for (const scene of SCENES) {
      scenesOut.push({
        id: scene.id,
        audioFile: null,
        durationSec: scene.defaultDurationSec,
        subtitleText: scene.subtitleText,
        words: buildDisplayWordTimings(scene.subtitleText, null, scene.defaultDurationSec),
      });
    }
  }

  const manifest = { bgmFile, scenes: scenesOut };
  const manifestPath = path.join(VIDEO_ROOT, "src", "generated-manifest.json");
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  const totalSec = scenesOut.reduce((acc, s) => acc + s.durationSec, 0);
  console.log(`Wrote manifest (${scenesOut.length} scenes, ~${totalSec.toFixed(1)}s raw total)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
