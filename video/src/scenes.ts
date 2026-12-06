import type { Caption } from "@remotion/captions";
import rawScenes from "./scenes-data.json";

export interface SceneScript {
  id: string;
  spokenText: string;
  subtitleText: string;
  defaultDurationSec: number;
}

export interface TimedWord {
  text: string;
  /** Seconds relative to the start of this scene. */
  startSec: number;
  endSec: number;
}

export interface SceneManifestEntry {
  id: string;
  /** Start time of this scene inside the single continuous voiceover track (seconds). */
  startSec: number;
  durationSec: number;
  subtitleText: string;
  words: TimedWord[];
}

export interface AudioManifest {
  /** Single continuous voiceover MP3 across the entire video (natural human flow). */
  voiceFile: string | null;
  bgmFile: string | null;
  totalDurationSec: number;
  scenes: SceneManifestEntry[];
  /** Standard @remotion/captions array across the entire continuous track. */
  captions: Caption[];
}

export const SCENES: SceneScript[] = rawScenes;
