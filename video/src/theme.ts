import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";

const { fontFamily } = loadFont("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

export const FONT_SANS = `${fontFamily}, "Segoe UI", system-ui, sans-serif`;
export const FONT_MONO = `ui-monospace, "Cascadia Mono", Consolas, monospace`;

export const THEME = {
  bg: "#faf7f2",
  sidebar: "#f2ede3",
  surface: "#ffffff",
  surfaceSoft: "#f7f3eb",
  border: "#ddd5c5",
  borderSoft: "#ede7da",
  ink: "#2b2720",
  inkMuted: "#595145",
  accent: "#0f766e",
  accentDeep: "#115e59",
  accentDark: "#0d544f",
  accentTint: "#e6f2f0",
  accentInk: "#0b4f4a",
  warn: "#c2410c",
  warnTint: "#fdf1e2",
  warnInk: "#8a3b08",
} as const;

export const SFX = {
  lag: "https://remotion.media/loading-lag.wav",
  whoosh: "https://remotion.media/whoosh.wav",
  ding: "https://remotion.media/ding.wav",
  switch: "https://remotion.media/switch.wav",
  click: "https://remotion.media/mouse-click.wav",
  pageTurn: "https://remotion.media/page-turn.wav",
} as const;
