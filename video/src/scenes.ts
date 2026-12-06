import rawScenes from "./scenes-data.json";

export interface SceneScript {
  id: string;
  spokenText: string;
  subtitleText: string;
  defaultDurationSec: number;
}

export interface TimedWord {
  text: string;
  startSec: number;
  endSec: number;
}

export interface SceneManifestEntry {
  id: string;
  audioFile: string | null;
  durationSec: number;
  subtitleText: string;
  words: TimedWord[];
}

export interface AudioManifest {
  bgmFile: string | null;
  scenes: SceneManifestEntry[];
}

export const SCENES: SceneScript[] = rawScenes;
