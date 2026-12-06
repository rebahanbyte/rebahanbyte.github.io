import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);

/**
 * Word Highlight wipe component adapted from remotion-best-practices
 * (rules/text-animations.md): paints a highlighter marker sweep smoothly
 * behind a focal keyword using interpolate() + Easing.bezier().
 */
export const WordHighlight: React.FC<{
  children: React.ReactNode;
  color: string;
  textColor?: string;
  delay?: number;
  duration?: number;
}> = ({ children, color, textColor, delay = 14, duration = 18 }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        padding: "0 10px",
        margin: "0 -4px",
        color: textColor,
      }}
    >
      <span
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "52%",
          height: "0.96em",
          transform: `translateY(-50%) scaleX(${progress})`,
          transformOrigin: "left center",
          backgroundColor: color,
          borderRadius: "0.22em",
          zIndex: 0,
        }}
      />
      <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
    </span>
  );
};
