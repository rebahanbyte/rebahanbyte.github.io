import React from "react";
import { AbsoluteFill, interpolate, staticFile, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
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
import { GlobalCaptions } from "./components/Subtitles";

export const TRANSITION_FRAMES = 14;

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

/**
 * Base audio duration of each scene in frames.
 * Because TransitionSeries overlaps adjacent scenes by TRANSITION_FRAMES,
 * we add TRANSITION_FRAMES to every non-final sequence so each scene starts
 * at its EXACT continuous-voiceover timestamp with 0 ms drift!
 */
export function baseSceneFrames(entry: SceneManifestEntry, fps: number): number {
  return Math.max(Math.round(entry.durationSec * fps), 2 * fps);
}

export function totalVideoFrames(manifest: AudioManifest, fps: number): number {
  const sum = manifest.scenes.reduce(
    (acc, entry) => acc + baseSceneFrames(entry, fps),
    0,
  );
  return Math.max(fps, sum);
}

function renderTransition(index: number) {
  const timing = linearTiming({ durationInFrames: TRANSITION_FRAMES });
  if (index === 0) {
    return (
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={timing}
      />
    );
  }
  if (index === 1) {
    return (
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-left" })}
        timing={timing}
      />
    );
  }
  if (index === 2) {
    return (
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={timing}
      />
    );
  }
  if (index === 3) {
    return (
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={timing}
      />
    );
  }
  return (
    <TransitionSeries.Transition presentation={fade()} timing={timing} />
  );
}

export const RebahanVideo: React.FC<RebahanVideoProps> = ({
  variant,
  manifest,
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const isCustomMp3 = manifest.bgmFile?.endsWith(".mp3") ?? false;
  const bgmBaseVolume = isCustomMp3 ? 0.14 : 0.3;

  return (
    <AbsoluteFill>
      {/* Background chill lo-fi beat with smooth fade-in/out */}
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
              [
                Math.max(0, durationInFrames - Math.round(1.8 * fps)),
                durationInFrames,
              ],
              [1, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            return bgmBaseVolume * fadeIn * fadeOut;
          }}
        />
      ) : null}

      {/* Single continuous expressive ElevenLabs voiceover track */}
      {manifest.voiceFile ? (
        <Audio src={staticFile(manifest.voiceFile)} volume={1} />
      ) : null}

      {/* Animated Editorial Scenes with varied TransitionSeries cuts */}
      <TransitionSeries>
        {manifest.scenes.map((entry, idx) => {
          const Comp = SCENE_COMPONENTS[entry.id] ?? Scene6Outro;
          const isLast = idx === manifest.scenes.length - 1;
          const seqFrames =
            baseSceneFrames(entry, fps) + (isLast ? 0 : TRANSITION_FRAMES);

          return (
            <React.Fragment key={entry.id}>
              <TransitionSeries.Sequence durationInFrames={seqFrames}>
                <Comp variant={variant} durationFrames={seqFrames} />
              </TransitionSeries.Sequence>
              {!isLast ? renderTransition(idx) : null}
            </React.Fragment>
          );
        })}
      </TransitionSeries>

      {/* Global word-highlighted @remotion/captions overlay */}
      <GlobalCaptions variant={variant} captions={manifest.captions} />
    </AbsoluteFill>
  );
};
