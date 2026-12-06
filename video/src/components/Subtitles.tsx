import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  createTikTokStyleCaptions,
  type Caption,
  type TikTokPage,
} from "@remotion/captions";
import { FONT_SANS, PALETTE } from "../theme";

interface GlobalCaptionsProps {
  variant: "web" | "social";
  captions: Caption[];
}

const CaptionPageView: React.FC<{
  page: TikTokPage;
  variant: "web" | "social";
  durationInFrames: number;
}> = ({ page, variant, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const currentTimeMs = (frame / fps) * 1000;
  const absoluteTimeMs = page.startMs + currentTimeMs;

  const entryScale = interpolate(frame, [0, 7], [0.94, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const fadeIn = interpolate(frame, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutStart = Math.max(0, durationInFrames - 4);
  const fadeOut = interpolate(
    frame,
    [fadeOutStart, Math.max(fadeOutStart + 1, durationInFrames)],
    [1, 0.2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const fade = fadeIn * fadeOut;

  if (variant === "web") {
    return (
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          padding: "0 120px 38px",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.88)",
            border: "1.5px solid rgba(255, 255, 255, 0.16)",
            borderRadius: 18,
            padding: "14px 30px",
            maxWidth: 1480,
            textAlign: "center",
            fontFamily: FONT_SANS,
            fontSize: 32,
            fontWeight: 700,
            lineHeight: 1.32,
            whiteSpace: "pre-wrap",
            opacity: fade,
            scale: `${entryScale}`,
            boxShadow: "0 18px 42px -18px rgba(15, 23, 42, 0.45)",
          }}
        >
          {page.tokens.map((token, idx) => {
            const isActive =
              token.fromMs <= absoluteTimeMs + 40 && token.toMs >= absoluteTimeMs - 40;
            return (
              <span
                key={`${token.fromMs}-${idx}`}
                style={{
                  color: isActive ? "#38BDF8" : "#F8FAFC",
                }}
              >
                {token.text}
              </span>
            );
          })}
        </div>
      </AbsoluteFill>
    );
  }

  // 9:16 Social Reels/TikTok/Shorts safe zone with bold punchy word highlight
  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        padding: "0 64px 215px",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.96)",
          border: `3px solid ${PALETTE.ink}`,
          borderRadius: 24,
          padding: "18px 26px",
          maxWidth: 940,
          textAlign: "center",
          fontFamily: FONT_SANS,
          fontSize: 44,
          fontWeight: 800,
          lineHeight: 1.25,
          whiteSpace: "pre-wrap",
          opacity: fade,
          scale: `${entryScale}`,
          boxShadow: "0 16px 36px -14px rgba(15, 23, 42, 0.28)",
        }}
      >
        {page.tokens.map((token, idx) => {
          const isActive =
            token.fromMs <= absoluteTimeMs + 50 && token.toMs >= absoluteTimeMs - 40;
          return (
            <span
              key={`${token.fromMs}-${idx}`}
              style={{
                color: isActive ? "#FFFFFF" : PALETTE.ink,
                backgroundColor: isActive ? "#2563EB" : "transparent",
                borderRadius: isActive ? 10 : 0,
                padding: isActive ? "2px 8px" : "0",
              }}
            >
              {token.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Global synchronized captions overlay powered by @remotion/captions
 * (rules/subtitles.md & rules/display-captions.md).
 */
export const GlobalCaptions: React.FC<GlobalCaptionsProps> = ({
  variant,
  captions,
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const combineMs = variant === "social" ? 1350 : 2800;

  const { pages } = useMemo(() => {
    if (!captions || captions.length === 0) {
      return { pages: [] as TikTokPage[] };
    }
    return createTikTokStyleCaptions({
      captions,
      combineTokensWithinMilliseconds: combineMs,
    });
  }, [captions, combineMs]);

  if (pages.length === 0) {
    return null;
  }

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {pages.map((page, idx) => {
        const nextPage = pages[idx + 1] ?? null;
        const startFrame = Math.max(0, Math.round((page.startMs / 1000) * fps));
        const maxEnd = startFrame + Math.round(((combineMs + 900) / 1000) * fps);
        const nextStart = nextPage
          ? Math.round((nextPage.startMs / 1000) * fps)
          : durationInFrames;
        const endFrame = Math.min(durationInFrames, nextStart, maxEnd);
        const pageDur = endFrame - startFrame;
        if (pageDur <= 1) {
          return null;
        }
        return (
          <Sequence
            key={`${page.startMs}-${idx}`}
            from={startFrame}
            durationInFrames={pageDur}
          >
            <CaptionPageView
              page={page}
              variant={variant}
              durationInFrames={pageDur}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
