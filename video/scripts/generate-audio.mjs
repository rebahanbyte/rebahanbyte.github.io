#!/usr/bin/env node
/**
 * Generates ONE continuous, expressive ElevenLabs voiceover track with exact
 * character-level alignment (eliminating robotic per-scene restarts), builds
 * exact scene cut slices AND standard @remotion/captions JSON, synthesizes a
 * warm 82 BPM lo-fi chill beat WAV (unless custom public/audio/bgm.mp3 exists),
 * and copies site assets into public/assets/.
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
 * Generates an upbeat, bright warm chill lo-fi beat (88 BPM):
 * - Crisp electric piano chords (Fmaj9 -> G6 -> Em7 -> Am9) — bright & optimistic
 * - Smooth rounded bassline
 * - Soft tight kick & gentle shaker groove
 */
function generateBrightChillBeatWav(outPath, durationSec = 75) {
  const sr = 44100;
  const ch = 2;
  const totalSamples = Math.floor(sr * durationSec);
  const dataSize = totalSamples * ch * 2;
  const buf = Buffer.alloc(44 + dataSize);

  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(ch, 22);
  buf.writeUInt32LE(sr, 24);
  buf.writeUInt32LE(sr * ch * 2, 28);
  buf.writeUInt16LE(ch * 2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(dataSize, 40);

  const bpm = 88;
  const beatSec = 60 / bpm;
  const barSec = beatSec * 4;

  // Bright uplifting progression (Hz): Fmaj9 -> G6 -> Em7 -> Am9
  const chords = [
    { bass: 87.31, notes: [174.61, 220.0, 261.63, 329.63, 392.0] },
    { bass: 98.0, notes: [196.0, 246.94, 293.66, 329.63, 440.0] },
    { bass: 82.41, notes: [164.81, 196.0, 246.94, 293.66, 392.0] },
    { bass: 110.0, notes: [220.0, 261.63, 329.63, 392.0, 493.88] },
  ];

  let seed = 4242;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 0xffffffff) * 2 - 1;
  };

  let offset = 44;
  let lpNoise = 0;

  for (let i = 0; i < totalSamples; i++) {
    const t = i / sr;
    const barIdx = Math.floor(t / barSec) % chords.length;
    const localBar = t % barSec;
    const beatPos = (t / beatSec) % 4;
    const localBeat = t % beatSec;
    const halfBeat = t % (beatSec / 2);
    const c = chords[barIdx];

    // 1. Bright Rhodes keys with subtle stereo spread
    const chordAttack = Math.min(1, localBar / 0.09);
    const chordRelease = Math.min(1, Math.max(0, (barSec - localBar) / 0.24));
    const chordDecay = 0.52 + 0.48 * Math.exp(-localBar * 0.8);
    const tremolo = 0.93 + 0.07 * Math.sin(2 * Math.PI * 3.8 * t);
    let padL = 0;
    let padR = 0;
    for (let n = 0; n < c.notes.length; n++) {
      const f = c.notes[n];
      const w = 2 * Math.PI * f * t;
      const bell = Math.exp(-localBar * 4.8) * 0.2;
      const voice = Math.sin(w) * 0.72 + Math.sin(w * 2) * bell;
      const pan = n / Math.max(1, c.notes.length - 1);
      padL += voice * (1 - pan * 0.34);
      padR += voice * (0.66 + pan * 0.34);
    }
    const padEnv = chordAttack * chordRelease * chordDecay * tremolo * 0.082;
    padL *= padEnv;
    padR *= padEnv;

    // 2. Plucky marimba/sparkle arpeggio note on offbeats
    const arpIdx = Math.floor(beatPos * 2) % c.notes.length;
    const arpFreq = c.notes[arpIdx] * 2;
    const arpEnv = Math.exp(-halfBeat * 14) * 0.032;
    const arp = Math.sin(2 * Math.PI * arpFreq * t) * arpEnv;

    // 3. Smooth bassline
    const bassEnv =
      Math.exp(-localBar * 1.45) * 0.8 +
      (beatPos >= 2.5 ? Math.exp(-(localBar - 2.5 * beatSec) * 2.1) * 0.55 : 0);
    const bass = Math.sin(2 * Math.PI * c.bass * t) * bassEnv * 0.125;

    // 4. Soft tight kick on beats 0 and 2.5
    let kick = 0;
    const kickTrig =
      beatPos < 0.22
        ? localBeat
        : beatPos >= 2.5 && beatPos < 2.72
          ? localBar - 2.5 * beatSec
          : -1;
    if (kickTrig >= 0 && kickTrig < 0.16) {
      const freq = 55 + 90 * Math.exp(-kickTrig * 28);
      kick = Math.sin(2 * Math.PI * freq * kickTrig) * Math.exp(-kickTrig * 19) * 0.2;
    }

    // 5. Soft brushed shaker & gentle rim click
    const rawN = rand();
    lpNoise = lpNoise * 0.7 + rawN * 0.3;
    const shakerEnv = Math.exp(-halfBeat * 30) * 0.022;
    const snareTrig =
      beatPos >= 1 && beatPos < 1.14
        ? localBar - beatSec
        : beatPos >= 3 && beatPos < 3.14
          ? localBar - 3 * beatSec
          : -1;
    const rim = snareTrig >= 0 ? lpNoise * Math.exp(-snareTrig * 34) * 0.06 : 0;
    const perc = lpNoise * shakerEnv + rim;

    const gIn = Math.min(1, t / 0.7);
    const gOut = Math.min(1, Math.max(0, (durationSec - t) / 1.8));
    const mixL = (padL + arp * 0.8 + bass + kick + perc * 0.9) * gIn * gOut;
    const mixR = (padR + arp * 1.2 + bass + kick + perc * 1.1) * gIn * gOut;

    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, mixL)) * 32767), offset);
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, mixR)) * 32767), offset + 2);
    offset += 4;
  }

  fs.writeFileSync(outPath, buf);
  console.log(`Generated bright chill BGM: ${outPath} (${(buf.length / 1024 / 1024).toFixed(2)} MB)`);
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
    if (Number.isFinite(val) && val > 0.5) return val;
  } catch {
    // fallback below
  }
  return null;
}

/**
 * Distributes display words across [relStart, relEnd] proportionally to word length.
 */
function buildSceneWords(subtitleText, relStart, relEnd) {
  const words = subtitleText.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const weights = words.map((w) => Math.max(2, w.replace(/[^\p{L}\p{N}]/gu, "").length));
  const totalW = weights.reduce((a, b) => a + b, 0);
  const span = Math.max(0.4, relEnd - relStart);
  let cur = relStart;
  return words.map((text, i) => {
    const dur = (weights[i] / totalW) * span;
    const startSec = Number(cur.toFixed(3));
    cur += dur;
    const endSec = Number(cur.toFixed(3));
    return { text, startSec, endSec };
  });
}

/**
 * Converts per-scene relative TimedWords into a flat @remotion/captions Caption[]
 * array with leading spaces (per rules/display-captions.md whitespace preservation).
 */
function buildRemotionCaptions(scenes) {
  const captions = [];
  for (const sc of scenes) {
    for (const w of sc.words) {
      const startMs = Math.round((sc.startSec + w.startSec) * 1000);
      const endMs = Math.max(startMs + 80, Math.round((sc.startSec + w.endSec) * 1000));
      captions.push({
        text: captions.length === 0 ? w.text : ` ${w.text}`,
        startMs,
        endMs,
        timestampMs: Math.round((startMs + endMs) / 2),
        confidence: 1,
      });
    }
  }
  return captions;
}

function computeContinuousSceneSlices(scenes, fullSpoken, alignment, totalAudioSec) {
  const starts = alignment?.character_start_times_seconds;
  const ends = alignment?.character_end_times_seconds;
  const hasAlign =
    Array.isArray(starts) &&
    Array.isArray(ends) &&
    starts.length > 0 &&
    starts.length === ends.length;

  const charSpans = [];
  let searchFrom = 0;
  for (const sc of scenes) {
    const idx = fullSpoken.indexOf(sc.spokenText, searchFrom);
    const startChar = idx >= 0 ? idx : searchFrom;
    const endChar = Math.min(fullSpoken.length - 1, startChar + sc.spokenText.length - 1);
    charSpans.push({ startChar, endChar });
    searchFrom = endChar + 1;
  }

  const slices = [];
  let prevCut = 0;

  for (let i = 0; i < scenes.length; i++) {
    const sc = scenes[i];
    const { startChar, endChar } = charSpans[i];

    let speechStartAbs;
    let speechEndAbs;

    if (hasAlign) {
      const sIdx = Math.min(starts.length - 1, Math.max(0, startChar));
      const eIdx = Math.min(ends.length - 1, Math.max(sIdx, endChar));
      speechStartAbs = starts[sIdx] ?? prevCut;
      speechEndAbs = ends[eIdx] ?? speechStartAbs + sc.defaultDurationSec;
    } else {
      const totalChars = Math.max(1, fullSpoken.length);
      speechStartAbs = (startChar / totalChars) * totalAudioSec;
      speechEndAbs = ((endChar + 1) / totalChars) * totalAudioSec;
    }

    const startSec = i === 0 ? 0 : prevCut;
    let endSec;
    if (i < scenes.length - 1 && hasAlign) {
      const nextStartChar = charSpans[i + 1].startChar;
      const nextIdx = Math.min(starts.length - 1, Math.max(0, nextStartChar));
      const nextSpeechStart = starts[nextIdx] ?? speechEndAbs + 0.25;
      endSec = Math.max(speechEndAbs + 0.08, (speechEndAbs + nextSpeechStart) / 2);
    } else if (i === scenes.length - 1) {
      endSec = Math.max(totalAudioSec + 1.0, speechEndAbs + 1.35);
    } else {
      endSec = speechEndAbs + 0.15;
    }

    const durationSec = Number(Math.max(2.0, endSec - startSec).toFixed(3));
    const relSpeechStart = Math.max(0.05, speechStartAbs - startSec);
    const relSpeechEnd = Math.min(
      durationSec - 0.1,
      Math.max(relSpeechStart + 0.5, speechEndAbs - startSec),
    );

    slices.push({
      id: sc.id,
      startSec: Number(startSec.toFixed(3)),
      durationSec,
      subtitleText: sc.subtitleText,
      words: buildSceneWords(sc.subtitleText, relSpeechStart, relSpeechEnd),
    });

    prevCut = startSec + durationSec;
  }

  return {
    totalDurationSec: Number(prevCut.toFixed(3)),
    scenes: slices,
    captions: buildRemotionCaptions(slices),
  };
}

async function generateSingleTrackElevenLabs(apiKey, voiceId) {
  const fullSpoken = SCENES.map((s) => s.spokenText).join("\n\n");
  const url = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}/with-timestamps`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "xi-api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      text: fullSpoken,
      model_id: "eleven_multilingual_v2",
      voice_settings: {
        stability: 0.32,
        similarity_boost: 0.78,
        style: 0.58,
        use_speaker_boost: true,
      },
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`ElevenLabs failed (HTTP ${res.status}): ${body.slice(0, 400)}`);
  }

  const data = await res.json();
  if (!data.audio_base64) {
    throw new Error("ElevenLabs returned no audio_base64");
  }

  const mp3Path = path.join(VOICE_DIR, "full-narration.mp3");
  fs.writeFileSync(mp3Path, Buffer.from(data.audio_base64, "base64"));

  const alignment = data.alignment || data.normalized_alignment || null;
  const alignEnd =
    alignment?.character_end_times_seconds?.length > 0
      ? alignment.character_end_times_seconds[alignment.character_end_times_seconds.length - 1]
      : null;

  const probed = probeDurationSec(mp3Path);
  const totalAudioSec =
    probed ?? alignEnd ?? SCENES.reduce((a, s) => a + s.defaultDurationSec, 0);

  console.log(`Generated continuous narration MP3 (${totalAudioSec.toFixed(2)}s)`);
  const sliced = computeContinuousSceneSlices(SCENES, fullSpoken, alignment, totalAudioSec);
  for (const s of sliced.scenes) {
    console.log(`  ${s.id}: start=${s.startSec}s dur=${s.durationSec}s (${s.words.length} words)`);
  }

  return {
    voiceFile: "voiceover/full-narration.mp3",
    ...sliced,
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
    generateBrightChillBeatWav(genBgm, 75);
    bgmFile = "audio/bgm.wav";
  }

  const apiKey = (process.env.ELEVENLABS_API_KEY || "").trim();
  const voiceId = (process.env.ELEVENLABS_VOICE_ID || "").trim();

  let voiceResult;
  if (apiKey && voiceId) {
    console.log("Generating continuous natural Indonesian voiceover via ElevenLabs...");
    voiceResult = await generateSingleTrackElevenLabs(apiKey, voiceId);
  } else {
    console.warn("WARNING: ELEVENLABS_API_KEY or ELEVENLABS_VOICE_ID missing. Using fallback timing.");
    let cur = 0;
    const scenes = SCENES.map((sc) => {
      const entry = {
        id: sc.id,
        startSec: Number(cur.toFixed(3)),
        durationSec: sc.defaultDurationSec,
        subtitleText: sc.subtitleText,
        words: buildSceneWords(sc.subtitleText, 0.2, sc.defaultDurationSec - 0.4),
      };
      cur += sc.defaultDurationSec;
      return entry;
    });
    voiceResult = {
      voiceFile: null,
      totalDurationSec: Number(cur.toFixed(3)),
      scenes,
      captions: buildRemotionCaptions(scenes),
    };
  }

  const manifest = {
    voiceFile: voiceResult.voiceFile,
    bgmFile,
    totalDurationSec: voiceResult.totalDurationSec,
    scenes: voiceResult.scenes,
    captions: voiceResult.captions,
  };

  const manifestPath = path.join(VIDEO_ROOT, "src", "generated-manifest.json");
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  console.log(`Wrote manifest (total=${manifest.totalDurationSec.toFixed(2)}s, captions=${manifest.captions.length})`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
