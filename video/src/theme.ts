import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

const { fontFamily: jakartaFamily } = loadJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const { fontFamily: monoFamily } = loadMono("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

export const FONT_SANS = `${jakartaFamily}, "Segoe UI", system-ui, sans-serif`;
export const FONT_MONO = `${monoFamily}, ui-monospace, Consolas, monospace`;

/**
 * Bright, vibrant animated-film color script — intentionally independent from
 * the desktop app's beige/teal UI so the video feels like a lively modern
 * 2D editorial animation with distinct emotional color shifts per scene.
 */
export const PALETTE = {
  // Core editorial ink & crisp white surfaces
  ink: "#1E293B",
  inkSoft: "#475569",
  inkMuted: "#64748B",
  white: "#FFFFFF",

  // Character consistent wardrobe & skin palette
  skin: "#F4C2A0",
  skinShadow: "#E2A37E",
  hair: "#1E293B",
  shirt: "#2563EB",
  shirtLight: "#60A5FA",
  shirtShadow: "#1D4ED8",
  deskWood: "#E8B98A",
  deskWoodEdge: "#CE9762",
  laptopShell: "#E2E8F0",
  laptopEdge: "#94A3B8",
  plantGreen: "#22C55E",
  plantDark: "#16A34A",
  potTerra: "#F97316",

  // Scene 1: Bright Daylight Sky & Warm Sun -> Coral Lag Alert
  s1Top: "#E8F3FF",
  s1Bottom: "#FFF6E5",
  s1Sun: "#FDE68A",
  s1Accent: "#2563EB",
  s1Alert: "#FF5A4E",
  s1AlertSoft: "#FFE4E1",

  // Scene 2: Energetic Coral-Blush & Citrus Yellow Ad Chaos -> Clean Sky Sweep
  s2Top: "#FFF1F2",
  s2Bottom: "#FEF9C3",
  s2Red: "#EF4444",
  s2Amber: "#F59E0B",
  s2Purple: "#7C3AED",
  s2Sweep: "#0EA5E9",

  // Scene 3: Fresh Airy Sky Cyan & Mint Relief
  s3Top: "#E0F7FA",
  s3Bottom: "#F0FDF4",
  s3Sky: "#0EA5E9",
  s3Emerald: "#10B981",
  s3Mint: "#A7F3D0",

  // Scene 4: Crisp Studio Periwinkle-White for UI Contrast
  s4Top: "#F5F8FF",
  s4Bottom: "#EBF1FF",
  s4Indigo: "#4F46E5",
  s4Cyan: "#06B6D4",
  s4Amber: "#F59E0B",
  s4Emerald: "#10B981",
  s4Coral: "#F43F5E",

  // Scene 5: Fresh Lavender-Sky Privacy Dome & Coral PDF Pages
  s5Top: "#F3F0FF",
  s5Bottom: "#EFF6FF",
  s5Indigo: "#4F46E5",
  s5Blue: "#3B82F6",
  s5Pdf: "#F43F5E",
  s5Mint: "#10B981",

  // Scene 6: Bright Sunrise & Clear Blue Sky Outro
  s6Top: "#FFF7ED",
  s6Bottom: "#E0F2FE",
  s6Gold: "#F59E0B",
  s6Sky: "#0284C7",
  s6Emerald: "#10B981",
} as const;

export const SFX = {
  lag: "https://remotion.media/loading-lag.wav",
  whoosh: "https://remotion.media/whoosh.wav",
  ding: "https://remotion.media/ding.wav",
  switch: "https://remotion.media/switch.wav",
  click: "https://remotion.media/mouse-click.wav",
  pageTurn: "https://remotion.media/page-turn.wav",
} as const;
