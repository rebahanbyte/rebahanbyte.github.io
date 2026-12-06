import React from "react";
import { Composition } from "remotion";
import manifestJson from "./generated-manifest.json";
import { RebahanVideo, totalVideoFrames } from "./RebahanVideo";
import type { AudioManifest } from "./scenes";

const FPS = 30;
const manifest = manifestJson as AudioManifest;
const totalFrames = totalVideoFrames(manifest, FPS);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DemoWeb16x9"
        component={RebahanVideo}
        durationInFrames={totalFrames}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{
          variant: "web" as const,
          manifest,
        }}
      />
      <Composition
        id="PromoSosmed9x16"
        component={RebahanVideo}
        durationInFrames={totalFrames}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{
          variant: "social" as const,
          manifest,
        }}
      />
    </>
  );
};
