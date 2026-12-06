import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import type { AudioManifest, SceneManifestEntry } from "./scenes";
import {
  Scene1Keresahan,
  Scene2Dilema,
  Scene3Lahir,
  Scene4Fitur,
  Scene5OfflineRilis2,
  Scene6Outro,
  type SceneProps,
} from "./components/SceneVisuals";
import { Subtitles } from "./components/Subtitles";

export const TRANSITION_FRAMES = 12;

export type RebahanVideoProps = {
  variant: "web" | "social";
  manifest: AudioManifest;
};

const SCENE_COMPONENTS: Record<string, React.FC<SceneProps>> = {
  "scene-01": Scene1Keresahan,
  "scene-02": Scene2Dilema,
  "scene-03": Scene3Lahir,
  "scene-04": Scene4Fitur,
  "scene-05": Scene5OfflineRilis2,
  "scene-06": Scene6Outro,
};

export function sceneDurationFrames(entry: SceneManifestEntry, fps: number): number {
  return Math.max(Math.round(entry.durationSec * fps), 2 * fps);
}

export function totalVideoFrames(manifest: AudioManifest, fps: number): number {
  const sum = manifest.scenes.reduce(
    (acc, entry) => acc + sceneDurationFrames(entry, fps),
    0,
  );
  const overlap = Math.max(0, manifest.scenes.length - 1) * TRANSITION_FRAMES;
  return Math.max(fps, sum - overlap);
}

export const RebahanVideo: React.FC<RebahanVideoProps> = ({
  variant,
  manifest,
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const isCustomMp3 = manifest.bgmFile?.endsWith(".mp3") ?? false;
  const bgmBaseVolume = isCustomMp3 ? 0.14 : 0.36;

  return (
    <AbsoluteFill>
      {manifest.bgmFile ? (
        <Audio
          src={staticFile(manifest.bgmFile)}
          loop
          volume={(f) => {
            const fadeIn = interpolate(f, [0, fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const fadeOut = interpolate(
              f,
              [Math.max(0, durationInFrames - Math.round(1.6 * fps)), durationInFrames],
              [1, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            return bgmBaseVolume * fadeIn * fadeOut;
          }}
        />
      ) : null}

      <TransitionSeries>
        {manifest.scenes.map((entry, idx) => {
          const Comp = SCENE_COMPONENTS[entry.id] ?? Scene6Outro;
          const durFrames = sceneDurationFrames(entry, fps);
          return (
            <React.Fragment key={entry.id}>
              <TransitionSeries.Sequence durationInFrames={durFrames}>
                <AbsoluteFill>
                  <Comp variant={variant} durationFrames={durFrames} />
                  {entry.audioFile ? (
                    <Audio src={staticFile(entry.audioFile)} volume={1} />
                  ) : null}
                  <Subtitles
                    variant={variant}
                    subtitleText={entry.subtitleText}
                    words={entry.words}
                    durationFrames={durFrames}
                  />
                </AbsoluteFill>
              </TransitionSeries.Sequence>
              {idx < manifest.scenes.length - 1 ? (
                <TransitionSeries.Transition
                  presentation={fade()}
                  timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
                />
              ) : null}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
