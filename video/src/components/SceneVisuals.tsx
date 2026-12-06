import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { FONT_MONO, FONT_SANS, PALETTE, SFX } from "../theme";
import {
  Scene1Illustration,
  Scene2Illustration,
  Scene3Illustration,
  Scene4FeatureBadge,
  Scene5Illustration,
  Scene6Illustration,
} from "./Illustrations";
import { WordHighlight } from "./KineticText";

export interface SceneProps {
  variant: "web" | "social";
  durationFrames: number;
}

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
const EASE_POP = Easing.bezier(0.34, 1.56, 0.64, 1);

/**
 * SCENE 1 — KERESAHAN (Bright Daylight Sky & Sun -> Coral Alert)
 * Character working at Kantor / Kafe / Rumah -> Laptop suddenly lags & overheats.
 */
export const Scene1Keresahan: React.FC<SceneProps> = ({ variant }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isSocial = variant === "social";

  const enterOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const enterY = interpolate(frame, [0, 18], [32, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  // Switch scenery dynamically with the voiceover rhythm: Kantor -> Kafe -> Rumah
  const activePlace = frame < 38 ? 0 : frame < 76 ? 1 : 2;
  const lagProgress = interpolate(
    frame,
    [Math.round(3.1 * fps), Math.round(3.7 * fps)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    },
  );

  const places = ["Kantor", "Kafe", "Rumah"];

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${PALETTE.s1Top} 0%, ${PALETTE.s1Bottom} 100%)`,
        fontFamily: FONT_SANS,
        padding: isSocial ? "120px 68px 390px" : "70px 104px 136px",
        display: "flex",
        flexDirection: isSocial ? "column" : "row",
        alignItems: "center",
        justifyContent: "center",
        gap: isSocial ? 40 : 60,
      }}
    >
      <Sequence from={Math.round(3.15 * fps)} durationInFrames={55}>
        <Audio src={SFX.lag} volume={0.22} />
      </Sequence>

      {/* Left / Top Kinetic Message */}
      <div
        style={{
          flex: isSocial ? "0 0 auto" : "0.92 1 0",
          display: "flex",
          flexDirection: "column",
          alignItems: isSocial ? "center" : "flex-start",
          textAlign: isSocial ? "center" : "left",
          gap: 24,
          opacity: enterOpacity,
          translate: `0px ${enterY}px`,
        }}
      >
        <div style={{ display: "flex", gap: 12 }}>
          {places.map((p, idx) => {
            const on = idx === activePlace;
            return (
              <span
                key={p}
                style={{
                  fontSize: isSocial ? 28 : 24,
                  fontWeight: 800,
                  padding: "10px 22px",
                  borderRadius: 999,
                  backgroundColor: on ? PALETTE.s1Accent : PALETTE.white,
                  color: on ? PALETTE.white : PALETTE.inkSoft,
                  border: `2.5px solid ${on ? PALETTE.ink : "#CBD5E1"}`,
                  boxShadow: on ? "0 6px 0 rgba(30, 41, 59, 0.16)" : "none",
                }}
              >
                {p}
              </span>
            );
          })}
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: isSocial ? 82 : 76,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            color: PALETTE.ink,
          }}
        >
          Lagi fokus kerja, eh laptop{" "}
          <WordHighlight
            color="#FECACA"
            textColor="#B91C1C"
            delay={Math.round(3.0 * fps)}
            duration={16}
          >
            tiba-tiba lemot?
          </WordHighlight>
        </h1>
      </div>

      {/* Right / Bottom Animated Editorial Illustration */}
      <div
        style={{
          flex: isSocial ? "0 0 auto" : "1.12 1 0",
          width: isSocial ? "100%" : undefined,
          maxWidth: isSocial ? 920 : 880,
          opacity: enterOpacity,
          scale: `${interpolate(frame, [4, 22], [0.94, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          })}`,
        }}
      >
        <Scene1Illustration
          activePlace={activePlace}
          lagProgress={lagProgress}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 2 — DILEMA CLEANER (Coral-Blush & Citrus Yellow -> Sky-Blue Clean Sweep)
 * Animated character surrounded by aggressive ads, heavy RAM weight, and crack virus -> swept away!
 */
export const Scene2Dilema: React.FC<SceneProps> = ({
  variant,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isSocial = variant === "social";

  const sweepStart = Math.min(
    Math.max(Math.round(2.4 * fps), durationFrames - 30),
    Math.max(10, durationFrames - 16),
  );
  const sweepEnd = Math.max(sweepStart + 10, durationFrames - 4);
  const sweepProgress = interpolate(
    frame,
    [sweepStart, sweepEnd],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.4, 0, 0.2, 1),
    },
  );

  const headOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(140deg, ${PALETTE.s2Top} 0%, ${PALETTE.s2Bottom} 100%)`,
        fontFamily: FONT_SANS,
        padding: isSocial ? "120px 64px 390px" : "64px 104px 136px",
        display: "flex",
        flexDirection: isSocial ? "column" : "row-reverse",
        alignItems: "center",
        justifyContent: "center",
        gap: isSocial ? 36 : 56,
      }}
    >
      <Sequence from={sweepStart} durationInFrames={30}>
        <Audio src={SFX.whoosh} volume={0.32} />
      </Sequence>

      {/* Kinetic Headline */}
      <div
        style={{
          flex: isSocial ? "0 0 auto" : "0.9 1 0",
          display: "flex",
          flexDirection: "column",
          alignItems: isSocial ? "center" : "flex-start",
          textAlign: isSocial ? "center" : "left",
          gap: 20,
          opacity: headOpacity,
        }}
      >
        <div
          style={{
            fontSize: isSocial ? 26 : 22,
            fontWeight: 800,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: PALETTE.s2Red,
            backgroundColor: PALETTE.white,
            padding: "8px 18px",
            borderRadius: 999,
            border: `2px solid ${PALETTE.s2Red}`,
          }}
        >
          MASALAH CLEANER BIASA
        </div>

        <h2
          style={{
            margin: 0,
            fontSize: isSocial ? 76 : 70,
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: "-0.03em",
            color: PALETTE.ink,
          }}
        >
          Penuh iklan, disuruh bayar, atau{" "}
          <WordHighlight color="#FDE047" textColor="#991B1B" delay={44} duration={16}>
            rawan virus?
          </WordHighlight>
        </h2>
      </div>

      {/* Animated Chaos-to-Clean Illustration */}
      <div
        style={{
          flex: isSocial ? "0 0 auto" : "1.15 1 0",
          width: isSocial ? "100%" : undefined,
          maxWidth: isSocial ? 930 : 900,
          scale: `${interpolate(frame, [0, 18], [0.94, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          })}`,
        }}
      >
        <Scene2Illustration sweepProgress={sweepProgress} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 3 — LAHIRNYA REBAHAN BYTE APPS (Airy Sky Cyan & Mint Breeze)
 * Bright relief illustration with featherweight animated gauge dropping to 13,2 MB.
 */
export const Scene3Lahir: React.FC<SceneProps> = ({ variant }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isSocial = variant === "social";

  const logoScale = interpolate(frame, [4, 22], [0.5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_POP,
  });

  const ramVal = interpolate(
    frame,
    [Math.round(1.1 * fps), Math.round(2.7 * fps)],
    [104.8, 13.2],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    },
  );

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${PALETTE.s3Top} 0%, ${PALETTE.s3Bottom} 100%)`,
        fontFamily: FONT_SANS,
        padding: isSocial ? "120px 64px 390px" : "66px 104px 136px",
        display: "flex",
        flexDirection: isSocial ? "column" : "row",
        alignItems: "center",
        justifyContent: "center",
        gap: isSocial ? 36 : 56,
      }}
    >
      <Sequence from={6} durationInFrames={45}>
        <Audio src={SFX.ding} volume={0.26} />
      </Sequence>
      <Sequence from={Math.round(2.5 * fps)} durationInFrames={30}>
        <Audio src={SFX.switch} volume={0.24} />
      </Sequence>

      {/* Brand Hero Column */}
      <div
        style={{
          flex: isSocial ? "0 0 auto" : "0.9 1 0",
          display: "flex",
          flexDirection: "column",
          alignItems: isSocial ? "center" : "flex-start",
          textAlign: isSocial ? "center" : "left",
          gap: 22,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            scale: `${logoScale}`,
          }}
        >
          <div
            style={{
              width: isSocial ? 98 : 88,
              height: isSocial ? 98 : 88,
              borderRadius: 24,
              backgroundColor: PALETTE.white,
              border: `3px solid ${PALETTE.ink}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 12px 28px -10px rgba(14, 165, 233, 0.4)",
            }}
          >
            <Img
              src={staticFile("assets/favicon.svg")}
              style={{ width: isSocial ? 74 : 66, height: isSocial ? 74 : 66, borderRadius: 16 }}
            />
          </div>
          <span
            style={{
              fontSize: isSocial ? 26 : 22,
              fontWeight: 800,
              padding: "10px 20px",
              borderRadius: 999,
              backgroundColor: PALETTE.s3Emerald,
              color: PALETTE.white,
              border: `2.5px solid ${PALETTE.ink}`,
            }}
          >
            GRATIS &amp; TERBUKA
          </span>
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: isSocial ? 80 : 74,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            color: PALETTE.ink,
          }}
        >
          Rebahan Byte Apps.{" "}
          <WordHighlight color={PALETTE.s3Mint} textColor="#065F46" delay={36} duration={18}>
            Cuma 10–14 MB!
          </WordHighlight>
        </h1>
      </div>

      {/* Animated Relief & Featherweight Gauge Illustration */}
      <div
        style={{
          flex: isSocial ? "0 0 auto" : "1.15 1 0",
          width: isSocial ? "100%" : undefined,
          maxWidth: isSocial ? 930 : 900,
          scale: `${interpolate(frame, [4, 22], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          })}`,
        }}
      >
        <Scene3Illustration ramVal={ramVal} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 4 — TUR FITUR NYATA + KURSOR ANIMASI + ILUSTRASI AKSI HIDUP
 * Crisp Studio Periwinkle-White stage where real screenshots POP with animated cursor & living badge!
 */
const TOUR_SCREENS = [
  {
    file: "assets/screens/beranda.svg",
    label: "Beranda Ringkas",
    ram: "13,2 MB",
    accent: PALETTE.s4Emerald,
    cursorTarget: { x: 14, y: 24 },
  },
  {
    file: "assets/screens/monitor.svg",
    label: "Monitor Performa",
    ram: "14,2 MB",
    accent: PALETTE.s4Indigo,
    cursorTarget: { x: 14, y: 34 },
  },
  {
    file: "assets/screens/bersih.svg",
    label: "Bersihkan File Sampah",
    ram: "10,1 MB",
    accent: PALETTE.s4Cyan,
    cursorTarget: { x: 14, y: 44 },
  },
  {
    file: "assets/screens/cache-browser.svg",
    label: "Cache Browser · Login Aman",
    ram: "10,1 MB",
    accent: PALETTE.s4Emerald,
    cursorTarget: { x: 14, y: 54 },
  },
  {
    file: "assets/screens/recycle-bin.svg",
    label: "Rapikan Recycle Bin",
    ram: "9,8 MB",
    accent: PALETTE.s4Cyan,
    cursorTarget: { x: 14, y: 64 },
  },
  {
    file: "assets/screens/uninstaller.svg",
    label: "Hapus Program Rapi",
    ram: "10,1 MB",
    accent: PALETTE.s4Coral,
    cursorTarget: { x: 14, y: 74 },
  },
];

export const Scene4Fitur: React.FC<SceneProps> = ({
  variant,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const isSocial = variant === "social";

  const framesPerScreen = Math.max(
    18,
    Math.floor(durationFrames / TOUR_SCREENS.length),
  );
  const activeIdx = Math.min(
    TOUR_SCREENS.length - 1,
    Math.floor(frame / framesPerScreen),
  );
  const localFrame = frame - activeIdx * framesPerScreen;
  const active = TOUR_SCREENS[activeIdx];
  const prev = TOUR_SCREENS[Math.max(0, activeIdx - 1)];

  const imgOpacity = interpolate(localFrame, [0, 8], [0.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const imgScale = interpolate(localFrame, [0, framesPerScreen], [1.0, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animated cursor gliding smoothly to sidebar item & clicking with cyan ripple
  const cursorX = interpolate(
    localFrame,
    [0, 12],
    [prev.cursorTarget.x + 8, active.cursorTarget.x],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT },
  );
  const cursorY = interpolate(
    localFrame,
    [0, 12],
    [prev.cursorTarget.y, active.cursorTarget.y],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT },
  );
  const clickRipple = interpolate(localFrame, [10, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${PALETTE.s4Top} 0%, ${PALETTE.s4Bottom} 100%)`,
        fontFamily: FONT_SANS,
        padding: isSocial ? "115px 46px 380px" : "48px 90px 136px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: isSocial ? 28 : 22,
      }}
    >
      {TOUR_SCREENS.map((sc, idx) => (
        <Sequence
          key={sc.label}
          from={idx * framesPerScreen}
          durationInFrames={20}
        >
          <Audio src={idx % 2 === 0 ? SFX.click : SFX.pageTurn} volume={0.22} />
        </Sequence>
      ))}

      {/* Top Feature Header */}
      <div
        style={{
          width: "100%",
          maxWidth: isSocial ? 980 : 1520,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        <div
          style={{
            fontSize: isSocial ? 48 : 44,
            fontWeight: 800,
            color: PALETTE.ink,
            letterSpacing: "-0.025em",
          }}
        >
          {active.label}
        </div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: isSocial ? 28 : 24,
            fontWeight: 800,
            padding: "10px 22px",
            borderRadius: 999,
            backgroundColor: active.accent,
            color: PALETTE.white,
            border: `2.5px solid ${PALETTE.ink}`,
          }}
        >
          RAM {active.ram}
        </div>
      </div>

      {/* Main Stage: Bright Laptop Mockup + Animated Feature Companion Illustration */}
      <div
        style={{
          width: "100%",
          maxWidth: isSocial ? 980 : 1520,
          display: "flex",
          flexDirection: isSocial ? "column" : "row",
          alignItems: "center",
          justifyContent: "center",
          gap: isSocial ? 26 : 36,
        }}
      >
        {/* Bright Studio App Window with Animated Clicking Cursor */}
        <div
          style={{
            flex: isSocial ? "0 0 auto" : "1 1 0",
            width: isSocial ? "100%" : undefined,
            borderRadius: 24,
            overflow: "hidden",
            border: `3.5px solid ${PALETTE.ink}`,
            backgroundColor: PALETTE.white,
            boxShadow: "0 28px 60px -22px rgba(79, 70, 229, 0.25)",
            position: "relative",
          }}
        >
          {/* Crisp studio title bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 20px",
              backgroundColor: "#F8FAFC",
              borderBottom: "2px solid #E2E8F0",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FB7185" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FBBF24" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#34D399" }} />
              <span style={{ marginLeft: 10, fontSize: 19, fontWeight: 700, color: PALETTE.ink }}>
                Rebahan Byte Apps · {active.label}
              </span>
            </div>
            <span style={{ fontFamily: FONT_MONO, fontSize: 17, fontWeight: 700, color: PALETTE.inkMuted }}>
              {activeIdx + 1} / {TOUR_SCREENS.length}
            </span>
          </div>

          {/* Live App Screen + Animated Pointer Cursor */}
          <div
            style={{
              width: "100%",
              aspectRatio: "16 / 10",
              overflow: "hidden",
              position: "relative",
              backgroundColor: PALETTE.white,
            }}
          >
            <Img
              src={staticFile(active.file)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                opacity: imgOpacity,
                scale: `${imgScale}`,
              }}
            />

            {/* Animated Click Ripple & Vector Cursor */}
            <div
              style={{
                position: "absolute",
                left: `${cursorX}%`,
                top: `${cursorY}%`,
                pointerEvents: "none",
              }}
            >
              {clickRipple > 0 && clickRipple < 1 && (
                <div
                  style={{
                    position: "absolute",
                    left: -24,
                    top: -24,
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    border: `4px solid ${PALETTE.s4Indigo}`,
                    scale: `${0.4 + clickRipple * 1.4}`,
                    opacity: 1 - clickRipple,
                  }}
                />
              )}
              <svg width={38} height={38} viewBox="0 0 32 32">
                <path
                  d="M4 3 L25 14 L15 17 L11 27 Z"
                  fill={PALETTE.s4Indigo}
                  stroke={PALETTE.white}
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Living Illustrated Feature Companion Badge */}
        <div
          style={{
            width: isSocial ? 240 : 280,
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
          }}
        >
          <Scene4FeatureBadge featureIdx={activeIdx} />
          <div style={{ display: "flex", gap: 8 }}>
            {TOUR_SCREENS.map((sc, idx) => (
              <div
                key={sc.label}
                style={{
                  width: idx === activeIdx ? 34 : 11,
                  height: 11,
                  borderRadius: 6,
                  backgroundColor: idx === activeIdx ? active.accent : "#CBD5E1",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 5 — 100% OFFLINE & TEASER RILIS 2 ALAT PDF OFFLINE
 * Fresh Lavender-Sky backdrop + Protective Indigo Dome + Gliding Coral PDF Pages.
 */
export const Scene5OfflineRilis2: React.FC<SceneProps> = ({
  variant,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const isSocial = variant === "social";

  const pdfStart = Math.round(durationFrames * 0.42);
  const pdfPhase = interpolate(frame, [pdfStart, pdfStart + 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const showPdfText = frame >= pdfStart;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${PALETTE.s5Top} 0%, ${PALETTE.s5Bottom} 100%)`,
        fontFamily: FONT_SANS,
        padding: isSocial ? "120px 64px 390px" : "66px 104px 136px",
        display: "flex",
        flexDirection: isSocial ? "column" : "row-reverse",
        alignItems: "center",
        justifyContent: "center",
        gap: isSocial ? 36 : 56,
      }}
    >
      <Sequence from={pdfStart} durationInFrames={30}>
        <Audio src={SFX.pageTurn} volume={0.28} />
      </Sequence>
      <Sequence from={pdfStart + 14} durationInFrames={40}>
        <Audio src={SFX.ding} volume={0.2} />
      </Sequence>

      {/* Two-Beat Kinetic Copy (Offline -> Rilis 2 PDF) */}
      <div
        style={{
          flex: isSocial ? "0 0 auto" : "0.92 1 0",
          display: "flex",
          flexDirection: "column",
          alignItems: isSocial ? "center" : "flex-start",
          textAlign: isSocial ? "center" : "left",
          gap: 22,
        }}
      >
        <div
          style={{
            fontSize: isSocial ? 26 : 22,
            fontWeight: 800,
            padding: "10px 22px",
            borderRadius: 999,
            backgroundColor: showPdfText ? PALETTE.s5Pdf : PALETTE.s5Indigo,
            color: PALETTE.white,
            border: `2.5px solid ${PALETTE.ink}`,
          }}
        >
          {showPdfText ? "SEGERA DI RILIS 2" : "100% OFFLINE & PRIVAT"}
        </div>

        <h2
          style={{
            margin: 0,
            fontSize: isSocial ? 76 : 70,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            color: PALETTE.ink,
          }}
        >
          {showPdfText ? (
            <>
              Alat PDF Offline,{" "}
              <WordHighlight
                color="#FECDD3"
                textColor="#BE123C"
                delay={pdfStart + 6}
                duration={18}
              >
                dokumen tetap lokal.
              </WordHighlight>
            </>
          ) : (
            <>
              Tanpa iklan, tanpa akun,{" "}
              <WordHighlight color="#C7D2FE" textColor="#3730A3" delay={12} duration={18}>
                aman di perangkat.
              </WordHighlight>
            </>
          )}
        </h2>
      </div>

      {/* Animated Shield Dome + Gliding PDF Pages Illustration */}
      <div
        style={{
          flex: isSocial ? "0 0 auto" : "1.15 1 0",
          width: isSocial ? "100%" : undefined,
          maxWidth: isSocial ? 930 : 900,
        }}
      >
        <Scene5Illustration pdfPhase={pdfPhase} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * SCENE 6 — PENUTUP & CTA (Golden-Hour Sunrise & Clear Blue Sky)
 * Relaxed smiling character leaning back + crisp high-contrast CTA card for rebahanbyte.github.io.
 */
export const Scene6Outro: React.FC<SceneProps> = ({ variant }) => {
  const frame = useCurrentFrame();
  const isSocial = variant === "social";

  const ctaScale = interpolate(frame, [10, 28], [0.85, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_POP,
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(155deg, ${PALETTE.s6Top} 0%, ${PALETTE.s6Bottom} 100%)`,
        fontFamily: FONT_SANS,
        padding: isSocial ? "115px 64px 390px" : "64px 104px 136px",
        display: "flex",
        flexDirection: isSocial ? "column" : "row",
        alignItems: "center",
        justifyContent: "center",
        gap: isSocial ? 36 : 56,
      }}
    >
      <Sequence from={8} durationInFrames={45}>
        <Audio src={SFX.ding} volume={0.28} />
      </Sequence>

      {/* Left / Top Relaxed Character Illustration */}
      <div
        style={{
          flex: isSocial ? "0 0 auto" : "1.05 1 0",
          width: isSocial ? "100%" : undefined,
          maxWidth: isSocial ? 860 : 820,
        }}
      >
        <Scene6Illustration />
      </div>

      {/* Right / Bottom Crisp CTA Card */}
      <div
        style={{
          flex: isSocial ? "0 0 auto" : "0.95 1 0",
          display: "flex",
          flexDirection: "column",
          alignItems: isSocial ? "center" : "flex-start",
          textAlign: isSocial ? "center" : "left",
          gap: 24,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Img
            src={staticFile("assets/favicon.svg")}
            style={{
              width: isSocial ? 74 : 68,
              height: isSocial ? 74 : 68,
              borderRadius: 18,
              border: `2.5px solid ${PALETTE.ink}`,
            }}
          />
          <span
            style={{
              fontSize: isSocial ? 34 : 30,
              fontWeight: 800,
              color: PALETTE.ink,
            }}
          >
            Rebahan Byte Apps
          </span>
        </div>

        <h2
          style={{
            margin: 0,
            fontSize: isSocial ? 72 : 66,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            color: PALETTE.ink,
          }}
        >
          Rawat komputer dengan{" "}
          <WordHighlight color="#BAE6FD" textColor="#0369A1" delay={10} duration={18}>
            tenang &amp; ringan.
          </WordHighlight>
        </h2>

        {/* High-contrast Download CTA Pill */}
        <div
          style={{
            scale: `${ctaScale}`,
            backgroundColor: PALETTE.white,
            border: `3.5px solid ${PALETTE.ink}`,
            borderRadius: 24,
            padding: isSocial ? "22px 38px" : "20px 36px",
            boxShadow: "0 12px 0 rgba(30, 41, 59, 0.14)",
            display: "flex",
            flexDirection: "column",
            alignItems: isSocial ? "center" : "flex-start",
            gap: 8,
          }}
        >
          <span
            style={{
              fontSize: isSocial ? 24 : 20,
              fontWeight: 800,
              color: PALETTE.s6Emerald,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            UNDUH GRATIS · WINDOWS 10 / 11
          </span>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: isSocial ? 42 : 38,
              fontWeight: 800,
              color: PALETTE.s6Sky,
            }}
          >
            rebahanbyte.github.io
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
