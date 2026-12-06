import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_MONO, FONT_SANS, SFX, THEME } from "../theme";

export interface SceneProps {
  variant: "web" | "social";
  durationFrames: number;
}

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);

/**
 * Scene 1: Keresahan (Kantor, Kafe, Rumah -> Laptop Windows tiba-tiba lemot)
 */
export const Scene1Keresahan: React.FC<SceneProps> = ({ variant }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isSocial = variant === "social";

  const titleOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const titleY = interpolate(frame, [0, 16], [26, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const cardOpacity = interpolate(frame, [10, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const cardScale = interpolate(frame, [10, 26], [0.94, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  // Stuttering lag spinner rotation
  const stutterStep = Math.floor(frame / 4) * 4;
  const spinDeg = (stutterStep * 14) % 360;

  // CPU & RAM spikes climbing to 96% and 94%
  const cpuPct = Math.round(
    interpolate(frame, [14, Math.round(2.5 * fps)], [42, 98], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    }),
  );
  const ramPct = Math.round(
    interpolate(frame, [18, Math.round(2.8 * fps)], [55, 95], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    }),
  );

  // Subtle freeze-alert banner after 2.4s
  const alertOpacity = interpolate(
    frame,
    [Math.round(2.2 * fps), Math.round(2.6 * fps)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const places = ["Kantor", "Kafe", "Rumah"];
  const activePlaceIdx = Math.min(2, Math.floor(frame / Math.round(1.1 * fps)));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        fontFamily: FONT_SANS,
        padding: isSocial ? "130px 76px 380px" : "80px 110px 140px",
        display: "flex",
        flexDirection: isSocial ? "column" : "row",
        alignItems: "center",
        justifyContent: "center",
        gap: isSocial ? 44 : 64,
      }}
    >
      <Sequence from={Math.round(2.2 * fps)} durationInFrames={60}>
        <Audio src={SFX.lag} volume={0.22} />
      </Sequence>

      <div
        style={{
          flex: isSocial ? "0 0 auto" : "1 1 0",
          display: "flex",
          flexDirection: "column",
          alignItems: isSocial ? "center" : "flex-start",
          textAlign: isSocial ? "center" : "left",
          gap: 20,
          opacity: titleOpacity,
          translate: `0px ${titleY}px`,
        }}
      >
        <div style={{ display: "flex", gap: 12 }}>
          {places.map((p, idx) => {
            const on = idx === activePlaceIdx;
            return (
              <span
                key={p}
                style={{
                  fontSize: isSocial ? 28 : 22,
                  fontWeight: 700,
                  padding: "8px 18px",
                  borderRadius: 10,
                  backgroundColor: on ? THEME.warnTint : THEME.sidebar,
                  color: on ? THEME.warnInk : THEME.inkMuted,
                  border: `1.5px solid ${on ? "#f3c79b" : THEME.border}`,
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
            fontSize: isSocial ? 74 : 68,
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: "-0.025em",
            color: THEME.ink,
          }}
        >
          Laptop Windows{" "}
          <span style={{ color: THEME.warn }}>tiba-tiba lemot?</span>
        </h1>
      </div>

      {/* Struggling laptop status card */}
      <div
        style={{
          flex: isSocial ? "0 0 auto" : "1.05 1 0",
          width: isSocial ? "100%" : undefined,
          backgroundColor: THEME.surface,
          border: `2px solid ${THEME.border}`,
          borderRadius: 22,
          padding: isSocial ? 36 : 38,
          boxShadow: "0 24px 54px -24px rgba(43, 39, 32, 0.18)",
          opacity: cardOpacity,
          scale: `${cardScale}`,
          display: "flex",
          flexDirection: "column",
          gap: 26,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                border: `5px solid ${THEME.borderSoft}`,
                borderTopColor: THEME.warn,
                rotate: `${spinDeg}deg`,
              }}
            />
            <div>
              <div style={{ fontSize: 28, fontWeight: 700, color: THEME.ink }}>
                Beban Sistem Tinggi
              </div>
              <div
                style={{
                  fontSize: 20,
                  fontFamily: FONT_MONO,
                  color: THEME.warnInk,
                }}
              >
                Status: Not Responding...
              </div>
            </div>
          </div>
        </div>

        {/* CPU Meter */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            <span style={{ color: THEME.inkMuted }}>CPU</span>
            <span style={{ fontFamily: FONT_MONO, color: THEME.warn }}>
              {cpuPct}%
            </span>
          </div>
          <div
            style={{
              height: 18,
              borderRadius: 9,
              backgroundColor: "#efe9dc",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${cpuPct}%`,
                borderRadius: 9,
                backgroundColor: THEME.warn,
              }}
            />
          </div>
        </div>

        {/* RAM Meter */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            <span style={{ color: THEME.inkMuted }}>Memori RAM</span>
            <span style={{ fontFamily: FONT_MONO, color: THEME.warn }}>
              {ramPct}%
            </span>
          </div>
          <div
            style={{
              height: 18,
              borderRadius: 9,
              backgroundColor: "#efe9dc",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${ramPct}%`,
                borderRadius: 9,
                backgroundColor: THEME.warn,
              }}
            />
          </div>
        </div>

        <div
          style={{
            opacity: alertOpacity,
            backgroundColor: THEME.warnTint,
            border: "1.5px solid #f0c294",
            borderRadius: 12,
            padding: "14px 20px",
            fontSize: 22,
            fontWeight: 600,
            color: THEME.warnInk,
          }}
        >
          Kipas berisik, aplikasi macet, kerjaan ikut terhambat.
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 2: Dilema Aplikasi Cleaner (Penuh iklan, bayar, atau bajakan rawan virus -> disapu bersih)
 */
export const Scene2Dilema: React.FC<SceneProps> = ({
  variant,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const isSocial = variant === "social";

  const sweepStart = Math.max(40, durationFrames - 24);
  const sweepX = interpolate(frame, [sweepStart, durationFrames - 6], [0, -1400], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const sweepOpacity = interpolate(frame, [sweepStart, durationFrames - 8], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const annoyances = [
    {
      tag: "IKLAN & POP-UP",
      title: "999 Masalah Ditemukan! Upgrade Pro Sekarang",
      sub: "Baru buka langsung diminta langganan tahunan",
      delay: 8,
    },
    {
      tag: "BERAT DI RAM",
      title: "Cleaner berjalan terus di latar belakang",
      sub: "Bikin startup makin lama dan boros memori",
      delay: 30,
    },
    {
      tag: "RAWAN VIRUS",
      title: "Cleaner_Pro_Crack_Final.exe",
      sub: "Malas cari aplikasi bajakan yang bahayakan data kantor",
      delay: 54,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.sidebar,
        fontFamily: FONT_SANS,
        padding: isSocial ? "130px 76px 380px" : "76px 130px 140px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: isSocial ? 36 : 32,
      }}
    >
      <Sequence from={sweepStart} durationInFrames={30}>
        <Audio src={SFX.whoosh} volume={0.3} />
      </Sequence>

      <h2
        style={{
          margin: 0,
          fontSize: isSocial ? 64 : 58,
          fontWeight: 800,
          textAlign: "center",
          color: THEME.ink,
          letterSpacing: "-0.025em",
          opacity: sweepOpacity,
        }}
      >
        Pembersih PC memang jutaan,{" "}
        <span style={{ color: THEME.warn }}>tapi...</span>
      </h2>

      <div
        style={{
          width: "100%",
          maxWidth: isSocial ? 920 : 1140,
          display: "flex",
          flexDirection: "column",
          gap: 20,
          translate: `${sweepX}px 0px`,
          opacity: sweepOpacity,
        }}
      >
        {annoyances.map((item) => {
          const op = interpolate(frame, [item.delay, item.delay + 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          });
          const y = interpolate(frame, [item.delay, item.delay + 16], [30, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          });
          return (
            <div
              key={item.title}
              style={{
                backgroundColor: THEME.surface,
                border: `2px solid ${THEME.border}`,
                borderRadius: 18,
                padding: isSocial ? "26px 28px" : "24px 30px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 20,
                opacity: op,
                translate: `0px ${y}px`,
                boxShadow: "0 14px 32px -20px rgba(43, 39, 32, 0.16)",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: isSocial ? 20 : 18,
                    fontWeight: 700,
                    color: THEME.warnInk,
                  }}
                >
                  {item.tag}
                </span>
                <div
                  style={{
                    fontSize: isSocial ? 34 : 30,
                    fontWeight: 700,
                    color: THEME.ink,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontSize: isSocial ? 24 : 21,
                    color: THEME.inkMuted,
                  }}
                >
                  {item.sub}
                </div>
              </div>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  backgroundColor: THEME.warnTint,
                  color: THEME.warn,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 30,
                  fontWeight: 800,
                  flexShrink: 0,
                }}
              >
                ×
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 3: Lahirnya Rebahan Byte Apps + Logo Opsi A + Counter 13,2 MB RAM
 */
export const Scene3Lahir: React.FC<SceneProps> = ({ variant }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isSocial = variant === "social";

  const logoScale = interpolate(frame, [4, 22], [0.72, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const logoOpacity = interpolate(frame, [4, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textOpacity = interpolate(frame, [14, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const textY = interpolate(frame, [14, 28], [24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  // Smooth RAM drop from 104.8 MB down to 13.2 MB (real benchmark numbers)
  const ramVal = interpolate(
    frame,
    [Math.round(1.1 * fps), Math.round(2.5 * fps)],
    [104.8, 13.2],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    },
  );
  const ramFormatted = ramVal.toFixed(1).replace(".", ",");

  const badgeOpacity = interpolate(
    frame,
    [Math.round(0.9 * fps), Math.round(1.3 * fps)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        fontFamily: FONT_SANS,
        padding: isSocial ? "140px 76px 380px" : "70px 110px 140px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: isSocial ? 32 : 26,
      }}
    >
      <Sequence from={6} durationInFrames={45}>
        <Audio src={SFX.ding} volume={0.24} />
      </Sequence>
      <Sequence from={Math.round(2.4 * fps)} durationInFrames={30}>
        <Audio src={SFX.switch} volume={0.22} />
      </Sequence>

      <Img
        src={staticFile("assets/favicon.svg")}
        style={{
          width: isSocial ? 176 : 144,
          height: isSocial ? 176 : 144,
          borderRadius: 36,
          opacity: logoOpacity,
          scale: `${logoScale}`,
          boxShadow: "0 22px 48px -18px rgba(15, 118, 110, 0.35)",
        }}
      />

      <div
        style={{
          opacity: textOpacity,
          translate: `0px ${textY}px`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: isSocial ? 82 : 76,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: THEME.ink,
          }}
        >
          Rebahan Byte Apps
        </h1>
        <div
          style={{
            fontSize: isSocial ? 34 : 30,
            fontWeight: 600,
            color: THEME.inkMuted,
          }}
        >
          Gratis · Open Source MIT · Native Rust &amp; Slint
        </div>
      </div>

      {/* Measured RAM callout */}
      <div
        style={{
          opacity: badgeOpacity,
          marginTop: 12,
          background: `linear-gradient(135deg, ${THEME.accentDark} 0%, ${THEME.accentDeep} 100%)`,
          color: THEME.bg,
          borderRadius: 24,
          padding: isSocial ? "28px 46px" : "24px 52px",
          display: "flex",
          alignItems: "baseline",
          gap: 18,
          boxShadow: "0 24px 50px -20px rgba(13, 84, 79, 0.45)",
        }}
      >
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: isSocial ? 74 : 68,
            fontWeight: 800,
            letterSpacing: "-0.03em",
          }}
        >
          {ramFormatted} MB
        </span>
        <span
          style={{
            fontSize: isSocial ? 30 : 28,
            fontWeight: 600,
            color: "#d7ede9",
          }}
        >
          RAM di Windows 11
        </span>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 4: Tur Fitur Nyata (6 layar nyata dari rebahanbyte.github.io)
 */
const TOUR_SCREENS = [
  { file: "assets/screens/beranda.svg", label: "Beranda", ram: "13,2 MB" },
  { file: "assets/screens/monitor.svg", label: "Monitor Sistem", ram: "14,2 MB" },
  { file: "assets/screens/bersih.svg", label: "Bersih-bersih Drive", ram: "10,1 MB" },
  {
    file: "assets/screens/cache-browser.svg",
    label: "Cache Browser · Login Aman",
    ram: "10,1 MB",
  },
  { file: "assets/screens/recycle-bin.svg", label: "Recycle Bin", ram: "9,8 MB" },
  { file: "assets/screens/uninstaller.svg", label: "Uninstaller", ram: "10,1 MB" },
];

export const Scene4Fitur: React.FC<SceneProps> = ({
  variant,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const isSocial = variant === "social";

  const framesPerScreen = Math.max(18, Math.floor(durationFrames / TOUR_SCREENS.length));
  const activeIdx = Math.min(
    TOUR_SCREENS.length - 1,
    Math.floor(frame / framesPerScreen),
  );
  const localFrame = frame - activeIdx * framesPerScreen;
  const active = TOUR_SCREENS[activeIdx];

  const imgOpacity = interpolate(localFrame, [0, 8], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const imgScale = interpolate(localFrame, [0, framesPerScreen], [1.0, 1.035], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        fontFamily: FONT_SANS,
        padding: isSocial ? "120px 44px 370px" : "44px 110px 136px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: isSocial ? 28 : 20,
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

      {/* Active feature header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          maxWidth: isSocial ? 990 : 1380,
          gap: 16,
        }}
      >
        <div
          style={{
            fontSize: isSocial ? 46 : 38,
            fontWeight: 800,
            color: THEME.ink,
            letterSpacing: "-0.02em",
          }}
        >
          {active.label}
        </div>
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: isSocial ? 26 : 22,
            fontWeight: 700,
            padding: "8px 18px",
            borderRadius: 10,
            backgroundColor: THEME.accentTint,
            color: THEME.accentInk,
          }}
        >
          RAM {active.ram}
        </div>
      </div>

      {/* App window frame */}
      <div
        style={{
          width: "100%",
          maxWidth: isSocial ? 990 : 1380,
          borderRadius: 20,
          overflow: "hidden",
          border: `2px solid ${THEME.border}`,
          backgroundColor: THEME.surface,
          boxShadow: "0 28px 60px -24px rgba(43, 39, 32, 0.24)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: isSocial ? "14px 20px" : "12px 20px",
            backgroundColor: THEME.sidebar,
            borderBottom: `1.5px solid ${THEME.borderSoft}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Img
              src={staticFile("assets/favicon.svg")}
              style={{ width: 24, height: 24, borderRadius: 6 }}
            />
            <span style={{ fontSize: 20, fontWeight: 700, color: THEME.ink }}>
              Rebahan Byte Apps · {active.label}
            </span>
          </div>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 18,
              color: THEME.inkMuted,
            }}
          >
            {activeIdx + 1} / {TOUR_SCREENS.length}
          </span>
        </div>

        <div
          style={{
            width: "100%",
            aspectRatio: "16 / 10",
            overflow: "hidden",
            backgroundColor: THEME.bg,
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
        </div>
      </div>

      {/* Progress dots */}
      <div style={{ display: "flex", gap: 10 }}>
        {TOUR_SCREENS.map((sc, idx) => (
          <div
            key={sc.label}
            style={{
              width: idx === activeIdx ? 36 : 12,
              height: 12,
              borderRadius: 6,
              backgroundColor: idx === activeIdx ? THEME.accent : THEME.border,
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 5: Jujur (Offline, Gratis, MIT) + Teaser Rilis 2 Alat PDF Offline
 */
export const Scene5OfflineRilis2: React.FC<SceneProps> = ({ variant }) => {
  const frame = useCurrentFrame();
  const isSocial = variant === "social";

  const pillars = [
    { title: "100% Offline", sub: "Data tetap di PC milikmu" },
    { title: "Tanpa Iklan & Akun", sub: "Buka langsung pakai" },
    { title: "Open Source MIT", sub: "Kode terbuka di GitHub" },
  ];

  const pdfOpacity = interpolate(frame, [26, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const pdfY = interpolate(frame, [26, 42], [32, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.bg,
        fontFamily: FONT_SANS,
        padding: isSocial ? "140px 76px 380px" : "76px 120px 140px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: isSocial ? 36 : 30,
      }}
    >
      <Sequence from={28} durationInFrames={30}>
        <Audio src={SFX.switch} volume={0.24} />
      </Sequence>

      <div
        style={{
          width: "100%",
          maxWidth: isSocial ? 920 : 1380,
          display: "grid",
          gridTemplateColumns: isSocial ? "1fr" : "repeat(3, 1fr)",
          gap: 20,
        }}
      >
        {pillars.map((item, idx) => {
          const delay = idx * 8;
          const op = interpolate(frame, [delay, delay + 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          });
          const y = interpolate(frame, [delay, delay + 14], [24, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          });
          return (
            <div
              key={item.title}
              style={{
                backgroundColor: THEME.surface,
                border: `2px solid ${THEME.border}`,
                borderRadius: 18,
                padding: isSocial ? "26px 30px" : "30px 28px",
                opacity: op,
                translate: `0px ${y}px`,
              }}
            >
              <div
                style={{
                  fontSize: isSocial ? 36 : 32,
                  fontWeight: 800,
                  color: THEME.accentInk,
                  marginBottom: 8,
                }}
              >
                {item.title}
              </div>
              <div style={{ fontSize: isSocial ? 25 : 22, color: THEME.inkMuted }}>
                {item.sub}
              </div>
            </div>
          );
        })}
      </div>

      {/* Release 2 PDF Teaser Card */}
      <div
        style={{
          width: "100%",
          maxWidth: isSocial ? 920 : 1380,
          background: `linear-gradient(135deg, ${THEME.accentDark} 0%, ${THEME.accentDeep} 100%)`,
          color: THEME.bg,
          borderRadius: 24,
          padding: isSocial ? "38px 36px" : "40px 48px",
          opacity: pdfOpacity,
          translate: `0px ${pdfY}px`,
          display: "flex",
          flexDirection: isSocial ? "column" : "row",
          alignItems: isSocial ? "flex-start" : "center",
          justifyContent: "space-between",
          gap: 24,
          boxShadow: "0 24px 54px -22px rgba(13, 84, 79, 0.4)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <span
            style={{
              alignSelf: "flex-start",
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 700,
              padding: "6px 14px",
              borderRadius: 8,
              backgroundColor: "rgba(250, 247, 242, 0.16)",
              color: "#fde6c4",
            }}
          >
            SEGERA HADIR · RILIS 2
          </span>
          <div
            style={{
              fontSize: isSocial ? 48 : 44,
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            Alat PDF Offline
          </div>
          <div
            style={{
              fontSize: isSocial ? 26 : 24,
              color: "#d7ede9",
              lineHeight: 1.4,
            }}
          >
            Kompres ke target KB, gabung, pisah, dan konversi PDF tanpa unggah
            dokumen kantor ke internet.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Scene 6: Penutup / CTA (Logo + rebahanbyte.github.io)
 */
export const Scene6Outro: React.FC<SceneProps> = ({ variant }) => {
  const frame = useCurrentFrame();
  const isSocial = variant === "social";

  const op = interpolate(frame, [0, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const scale = interpolate(frame, [0, 20], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(155deg, ${THEME.accentDark} 0%, ${THEME.accentDeep} 100%)`,
        fontFamily: FONT_SANS,
        color: THEME.bg,
        padding: isSocial ? "140px 76px 380px" : "80px 120px 140px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: isSocial ? 34 : 26,
      }}
    >
      <Sequence from={0} durationInFrames={30}>
        <Audio src={SFX.whoosh} volume={0.22} />
      </Sequence>

      <div
        style={{
          opacity: op,
          scale: `${scale}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: isSocial ? 32 : 24,
        }}
      >
        <Img
          src={staticFile("assets/favicon.svg")}
          style={{
            width: isSocial ? 168 : 140,
            height: isSocial ? 168 : 140,
            borderRadius: 34,
            boxShadow: "0 20px 44px -12px rgba(0, 0, 0, 0.35)",
          }}
        />

        <h1
          style={{
            margin: 0,
            fontSize: isSocial ? 70 : 66,
            fontWeight: 800,
            lineHeight: 1.14,
            letterSpacing: "-0.025em",
            maxWidth: isSocial ? 880 : 1200,
          }}
        >
          Rawat PC Windows dengan tenang dan ringan.
        </h1>

        <div
          style={{
            backgroundColor: THEME.bg,
            color: THEME.accentDark,
            fontFamily: FONT_MONO,
            fontSize: isSocial ? 44 : 42,
            fontWeight: 800,
            padding: isSocial ? "22px 44px" : "20px 48px",
            borderRadius: 18,
            boxShadow: "0 18px 40px -14px rgba(0, 0, 0, 0.3)",
          }}
        >
          rebahanbyte.github.io
        </div>

        <div
          style={{
            fontSize: isSocial ? 28 : 26,
            fontWeight: 600,
            color: "#d7ede9",
          }}
        >
          Gratis · Windows 10 &amp; 11 (x64) · Open Source MIT
        </div>
      </div>
    </AbsoluteFill>
  );
};
