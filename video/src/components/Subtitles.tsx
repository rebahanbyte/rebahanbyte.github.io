import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { TimedWord } from "../scenes";
import { FONT_SANS, THEME } from "../theme";

interface SubtitlesProps {
  variant: "web" | "social";
  subtitleText: string;
  words: TimedWord[];
  durationFrames: number;
}

function fallbackWords(text: string, durationSec: number): TimedWord[] {
  const list = text.trim().split(/\s+/).filter(Boolean);
  if (list.length === 0) return [];
  const start = 0.15;
  const span = Math.max(0.5, durationSec - 0.55);
  const step = span / list.length;
  return list.map((w, i) => ({
    text: w,
    startSec: start + i * step,
    endSec: start + (i + 1) * step,
  }));
}

function chunkWords(words: TimedWord[], maxWordsPerChunk: number): TimedWord[][] {
  const chunks: TimedWord[][] = [];
  for (let i = 0; i < words.length; i += maxWordsPerChunk) {
    chunks.push(words.slice(i, i + maxWordsPerChunk));
  }
  return chunks;
}

export const Subtitles: React.FC<SubtitlesProps> = ({
  variant,
  subtitleText,
  words,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowSec = frame / fps;
  const durSec = durationFrames / fps;

  const timed = words.length > 0 ? words : fallbackWords(subtitleText, durSec);
  if (timed.length === 0) return null;

  const fadeOpacity = interpolate(
    frame,
    [0, 6, Math.max(7, durationFrames - 8), durationFrames],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    },
  );

  // Pick active chunk based on current timestamp
  const chunkSize = variant === "social" ? 5 : 12;
  const chunks = chunkWords(timed, chunkSize);
  let activeChunkIdx = 0;
  for (let i = 0; i < chunks.length; i++) {
    const first = chunks[i][0];
    if (nowSec >= first.startSec - 0.08) {
      activeChunkIdx = i;
    }
  }
  const activeChunk = chunks[activeChunkIdx] ?? chunks[0];

  if (variant === "web") {
    const lineText = activeChunk.map((w) => w.text).join(" ");
    return (
      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          bottom: 44,
          display: "flex",
          justifyContent: "center",
          opacity: fadeOpacity,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(43, 39, 32, 0.90)",
            color: THEME.bg,
            fontFamily: FONT_SANS,
            fontSize: 32,
            fontWeight: 600,
            lineHeight: 1.35,
            padding: "14px 28px",
            borderRadius: 14,
            textAlign: "center",
            maxWidth: 1480,
            border: "1px solid rgba(250, 247, 242, 0.14)",
          }}
        >
          {lineText}
        </div>
      </div>
    );
  }

  // Social 9:16: dynamic word-by-word highlight inside Reels/TikTok/Shorts safe area
  return (
    <div
      style={{
        position: "absolute",
        left: 68,
        right: 68,
        bottom: 220,
        display: "flex",
        justifyContent: "center",
        opacity: fadeOpacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(250, 247, 242, 0.95)",
          border: `2px solid ${THEME.border}`,
          borderRadius: 22,
          padding: "20px 26px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px 12px",
          maxWidth: 940,
          boxShadow: "0 16px 40px -16px rgba(43, 39, 32, 0.22)",
        }}
      >
        {activeChunk.map((w, idx) => {
          const isActive = nowSec >= w.startSec - 0.04 && nowSec <= w.endSec + 0.08;
          const isSpoken = nowSec > w.endSec + 0.08;
          return (
            <span
              key={`${activeChunkIdx}-${idx}`}
              style={{
                fontFamily: FONT_SANS,
                fontSize: 44,
                fontWeight: isActive ? 800 : 700,
                lineHeight: 1.2,
                padding: isActive ? "4px 14px" : "4px 4px",
                borderRadius: 12,
                backgroundColor: isActive ? THEME.accent : "transparent",
                color: isActive ? THEME.bg : isSpoken ? THEME.ink : THEME.inkMuted,
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
