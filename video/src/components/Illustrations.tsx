import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { PALETTE } from "../theme";

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
const EASE_POP = Easing.bezier(0.34, 1.56, 0.64, 1);
const EASE_IO = Easing.bezier(0.45, 0, 0.55, 1);

const INK = PALETTE.ink;

/**
 * Shared blinking + breathing helper so the same character feels alive
 * and consistent across every single scene.
 */
function useCharacterLife() {
  const frame = useCurrentFrame();
  const breathY = Math.sin(frame * 0.11) * 2.2;
  const cycle = frame % 96;
  const blinkScaleY = cycle >= 88 && cycle <= 92 ? 0.12 : 1;
  const plantSway = Math.sin(frame * 0.08) * 3.5;
  const steamOffset = (frame * 1.4) % 36;
  return { frame, breathY, blinkScaleY, plantSway, steamOffset };
}

/**
 * Consistent desk plant in terracotta pot with gentle swaying leaves.
 */
const DeskPlant: React.FC<{ x: number; y: number; sway: number }> = ({
  x,
  y,
  sway,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <g transform={`rotate(${sway} 28 52)`}>
      <path
        d="M28 54 C14 34, 4 18, 12 6 C22 10, 30 28, 28 54 Z"
        fill={PALETTE.plantDark}
        stroke={INK}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <path
        d="M28 54 C42 32, 54 16, 46 4 C34 10, 26 28, 28 54 Z"
        fill={PALETTE.plantGreen}
        stroke={INK}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <path
        d="M28 54 C24 30, 24 12, 29 0 C35 12, 34 32, 28 54 Z"
        fill="#4ADE80"
        stroke={INK}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
    </g>
    <path
      d="M12 52 L44 52 L39 80 L17 80 Z"
      fill={PALETTE.potTerra}
      stroke={INK}
      strokeWidth={2.5}
      strokeLinejoin="round"
    />
    <rect
      x={9}
      y={46}
      width={38}
      height={9}
      rx={4}
      fill="#FB923C"
      stroke={INK}
      strokeWidth={2.5}
    />
  </g>
);

/**
 * Steaming ceramic coffee mug.
 */
const CoffeeMug: React.FC<{ x: number; y: number; steamOffset: number }> = ({
  x,
  y,
  steamOffset,
}) => {
  const op1 = Math.sin((steamOffset / 36) * Math.PI);
  const op2 = Math.sin((((steamOffset + 18) % 36) / 36) * Math.PI);
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path
        d={`M14 ${8 - steamOffset * 0.65} C10 ${2 - steamOffset * 0.65}, 18 ${-4 - steamOffset * 0.65}, 14 ${-12 - steamOffset * 0.65}`}
        fill="none"
        stroke="#94A3B8"
        strokeWidth={2.4}
        strokeLinecap="round"
        opacity={op1 * 0.75}
      />
      <path
        d={`M25 ${10 - ((steamOffset + 18) % 36) * 0.65} C21 ${4 - ((steamOffset + 18) % 36) * 0.65}, 29 ${-2 - ((steamOffset + 18) % 36) * 0.65}, 25 ${-10 - ((steamOffset + 18) % 36) * 0.65}`}
        fill="none"
        stroke="#94A3B8"
        strokeWidth={2.4}
        strokeLinecap="round"
        opacity={op2 * 0.75}
      />
      <path
        d="M36 20 C46 20, 46 34, 36 34"
        fill="none"
        stroke={INK}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <rect
        x={6}
        y={14}
        width={31}
        height={28}
        rx={7}
        fill={PALETTE.white}
        stroke={INK}
        strokeWidth={2.6}
      />
      <rect x={11} y={22} width={21} height={6} rx={3} fill="#FDBA74" />
    </g>
  );
};

type Mood = "focused" | "stressed" | "defensive" | "happy" | "calm" | "relaxed";

/**
 * Consistent Character Bust (Raka — friendly modern Indonesian worker).
 * Drawn with clean 2D editorial lines, layered shading, natural blink, and mood expressions.
 */
const EditorialCharacter: React.FC<{
  x: number;
  y: number;
  mood: Mood;
  breathY: number;
  blinkScaleY: number;
  frame: number;
}> = ({ x, y, mood, breathY, blinkScaleY, frame }) => {
  const headTilt =
    mood === "stressed"
      ? -6 + Math.sin(frame * 0.25) * 1.4
      : mood === "defensive"
        ? -9 + Math.sin(frame * 0.2) * 1.8
        : mood === "relaxed"
          ? 7 + Math.sin(frame * 0.08) * 2
          : Math.sin(frame * 0.07) * 1.6;

  const typingBobL = mood === "focused" || mood === "calm" ? Math.sin(frame * 0.55) * 3 : 0;
  const typingBobR = mood === "focused" || mood === "calm" ? Math.cos(frame * 0.55) * 3 : 0;

  return (
    <g transform={`translate(${x}, ${y + breathY})`}>
      {/* Chair backrest behind character */}
      <rect
        x={-68}
        y={-18}
        width={126}
        height={138}
        rx={34}
        fill="#DBEAFE"
        stroke={INK}
        strokeWidth={2.8}
      />
      <rect
        x={-54}
        y={-4}
        width={98}
        height={110}
        rx={24}
        fill="#EFF6FF"
      />

      {/* Torso — Cobalt casual overshirt over crisp white tee */}
      <path
        d="M-64 134 C-66 72, -48 44, 0 44 C48 44, 66 72, 64 134 Z"
        fill={PALETTE.shirt}
        stroke={INK}
        strokeWidth={2.8}
        strokeLinejoin="round"
      />
      {/* White inner tee V-panel */}
      <path
        d="M-18 46 L0 94 L18 46 Z"
        fill={PALETTE.white}
        stroke={INK}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      {/* Shirt collar folds */}
      <path
        d="M-26 48 L-12 72 L-2 52"
        fill={PALETTE.shirtLight}
        stroke={INK}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <path
        d="M26 48 L12 72 L2 52"
        fill={PALETTE.shirtLight}
        stroke={INK}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Neck */}
      <rect
        x={-13}
        y={22}
        width={26}
        height={30}
        rx={10}
        fill={PALETTE.skinShadow}
        stroke={INK}
        strokeWidth={2.6}
      />

      {/* Articulated Head */}
      <g transform={`translate(0, -14) rotate(${headTilt} 0 36)`}>
        {/* Ears */}
        <circle cx={-42} cy={4} r={10} fill={PALETTE.skin} stroke={INK} strokeWidth={2.5} />
        <circle cx={42} cy={4} r={10} fill={PALETTE.skin} stroke={INK} strokeWidth={2.5} />

        {/* Face shape */}
        <rect
          x={-40}
          y={-46}
          width={80}
          height={86}
          rx={38}
          fill={PALETTE.skin}
          stroke={INK}
          strokeWidth={2.8}
        />

        {/* Soft warm cheek blush */}
        <ellipse cx={-23} cy={12} rx={8} ry={4.5} fill="#FDA4AF" opacity={0.45} />
        <ellipse cx={23} cy={12} rx={8} ry={4.5} fill="#FDA4AF" opacity={0.45} />

        {/* Hair crown & layered fringe */}
        <path
          d="M-43 -8 C-48 -46, -24 -64, 6 -62 C36 -60, 48 -40, 43 -6 C36 -22, 24 -30, 8 -26 C-8 -22, -24 -30, -43 -8 Z"
          fill={PALETTE.hair}
          stroke={INK}
          strokeWidth={2.6}
          strokeLinejoin="round"
        />
        {/* Hair shine highlight */}
        <path
          d="M-16 -49 C-4 -54, 14 -53, 24 -46"
          fill="none"
          stroke="#475569"
          strokeWidth={4}
          strokeLinecap="round"
        />

        {/* Eyes */}
        {mood === "happy" || mood === "relaxed" ? (
          <>
            <path
              d="M-24 -2 C-20 -10, -12 -10, -8 -2"
              fill="none"
              stroke={INK}
              strokeWidth={3.2}
              strokeLinecap="round"
            />
            <path
              d="M8 -2 C12 -10, 20 -10, 24 -2"
              fill="none"
              stroke={INK}
              strokeWidth={3.2}
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <g transform={`translate(-16, -3) scale(1, ${blinkScaleY})`}>
              <circle cx={0} cy={0} r={5} fill={INK} />
              <circle cx={1.8} cy={-1.8} r={1.8} fill={PALETTE.white} />
            </g>
            <g transform={`translate(16, -3) scale(1, ${blinkScaleY})`}>
              <circle cx={0} cy={0} r={5} fill={INK} />
              <circle cx={1.8} cy={-1.8} r={1.8} fill={PALETTE.white} />
            </g>
          </>
        )}

        {/* Eyebrows */}
        {mood === "stressed" || mood === "defensive" ? (
          <>
            <path
              d="M-26 -17 L-8 -11"
              stroke={INK}
              strokeWidth={3.2}
              strokeLinecap="round"
            />
            <path
              d="M26 -17 L8 -11"
              stroke={INK}
              strokeWidth={3.2}
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <path
              d="M-25 -15 C-19 -19, -12 -19, -8 -16"
              fill="none"
              stroke={INK}
              strokeWidth={2.8}
              strokeLinecap="round"
            />
            <path
              d="M8 -16 C12 -19, 19 -19, 25 -15"
              fill="none"
              stroke={INK}
              strokeWidth={2.8}
              strokeLinecap="round"
            />
          </>
        )}

        {/* Nose */}
        <path
          d="M0 1 C2 6, 1 9, -2 10"
          fill="none"
          stroke={PALETTE.skinShadow}
          strokeWidth={2.4}
          strokeLinecap="round"
        />

        {/* Mouth */}
        {mood === "stressed" ? (
          <path
            d="M-11 23 C-5 18, 5 18, 11 23"
            fill="none"
            stroke={INK}
            strokeWidth={3}
            strokeLinecap="round"
          />
        ) : mood === "defensive" ? (
          <ellipse cx={0} cy={22} rx={7} ry={6} fill="#991B1B" stroke={INK} strokeWidth={2.5} />
        ) : mood === "happy" || mood === "relaxed" ? (
          <path
            d="M-14 17 C-8 29, 8 29, 14 17 Z"
            fill={PALETTE.white}
            stroke={INK}
            strokeWidth={2.6}
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M-10 19 C-4 24, 4 24, 10 19"
            fill="none"
            stroke={INK}
            strokeWidth={2.8}
            strokeLinecap="round"
          />
        )}

        {/* Sweat drop when stressed */}
        {(mood === "stressed" || mood === "defensive") && (
          <path
            d={`M34 ${-26 + (frame % 24) * 0.6} C34 ${-26 + (frame % 24) * 0.6}, 41 ${-17 + (frame % 24) * 0.6}, 34 ${-13 + (frame % 24) * 0.6} C27 ${-17 + (frame % 24) * 0.6}, 34 ${-26 + (frame % 24) * 0.6}, 34 ${-26 + (frame % 24) * 0.6} Z`}
            fill="#38BDF8"
            stroke={INK}
            strokeWidth={1.8}
            opacity={0.9}
          />
        )}
      </g>

      {/* Arms tailored per mood */}
      {mood === "stressed" ? (
        <>
          {/* Left hand rubbing forehead */}
          <path
            d="M-54 88 C-74 52, -62 0, -34 -24"
            fill="none"
            stroke={PALETTE.shirt}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path
            d="M-54 88 C-74 52, -62 0, -34 -24"
            fill="none"
            stroke={INK}
            strokeWidth={2.8}
            strokeLinecap="round"
          />
          <circle cx={-32} cy={-24} r={11} fill={PALETTE.skin} stroke={INK} strokeWidth={2.5} />
          {/* Right hand resting toward desk */}
          <path
            d="M52 88 C66 106, 56 126, 36 130"
            fill="none"
            stroke={PALETTE.shirt}
            strokeWidth={20}
            strokeLinecap="round"
          />
          <circle cx={34} cy={130} r={10} fill={PALETTE.skin} stroke={INK} strokeWidth={2.4} />
        </>
      ) : mood === "defensive" ? (
        <>
          {/* Both hands up waving off pop-ups */}
          <path
            d="M-54 84 C-86 64, -92 34, -76 14"
            fill="none"
            stroke={PALETTE.shirt}
            strokeWidth={20}
            strokeLinecap="round"
          />
          <circle cx={-76} cy={12} r={12} fill={PALETTE.skin} stroke={INK} strokeWidth={2.5} />
          <path
            d="M54 84 C86 64, 92 34, 76 14"
            fill="none"
            stroke={PALETTE.shirt}
            strokeWidth={20}
            strokeLinecap="round"
          />
          <circle cx={76} cy={12} r={12} fill={PALETTE.skin} stroke={INK} strokeWidth={2.5} />
        </>
      ) : mood === "relaxed" ? (
        <>
          {/* Hands relaxed behind head */}
          <path
            d="M-52 84 C-92 50, -82 -14, -42 -26"
            fill="none"
            stroke={PALETTE.shirt}
            strokeWidth={20}
            strokeLinecap="round"
          />
          <path
            d="M52 84 C92 50, 82 -14, 42 -26"
            fill="none"
            stroke={PALETTE.shirt}
            strokeWidth={20}
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          {/* Typing / comfortable arms resting forward */}
          <ellipse
            cx={-48}
            cy={124 + typingBobL}
            rx={15}
            ry={11}
            fill={PALETTE.skin}
            stroke={INK}
            strokeWidth={2.5}
          />
          <ellipse
            cx={48}
            cy={124 + typingBobR}
            rx={15}
            ry={11}
            fill={PALETTE.skin}
            stroke={INK}
            strokeWidth={2.5}
          />
        </>
      )}
    </g>
  );
};

/**
 * SCENE 1 ILLUSTRATION:
 * Kantor -> Kafe -> Rumah dynamic daylight backdrop + Worker + Laptop suddenly overheating/lagging.
 */
export const Scene1Illustration: React.FC<{ activePlace: number; lagProgress: number }> = ({
  activePlace,
  lagProgress,
}) => {
  const { frame, breathY, blinkScaleY, plantSway, steamOffset } = useCharacterLife();
  const isLag = lagProgress > 0.2;
  const jitterX = isLag ? Math.sin(frame * 1.9) * 3.5 * lagProgress : 0;
  const jitterY = isLag ? Math.cos(frame * 2.3) * 2.0 * lagProgress : 0;
  const stutterSpin = Math.floor(frame / 4) * 36;

  return (
    <svg viewBox="0 0 680 520" style={{ width: "100%", height: "auto", overflow: "visible" }}>
      {/* Soft luminous stage card behind scene */}
      <rect
        x={20}
        y={24}
        width={640}
        height={452}
        rx={38}
        fill={PALETTE.white}
        stroke="#CBD5E1"
        strokeWidth={2.5}
      />

      {/* Sunlit background window (shared daylight core) */}
      <clipPath id="s1-stage-clip">
        <rect x={24} y={28} width={632} height={444} rx={34} />
      </clipPath>

      <g clipPath="url(#s1-stage-clip)">
        <rect
          x={24}
          y={28}
          width={632}
          height={444}
          fill={activePlace === 1 ? "#FFF7ED" : activePlace === 2 ? "#F0F9FF" : "#EFF6FF"}
        />

        {/* Sunbeam diagonal glow */}
        <polygon
          points="70,28 290,28 450,472 190,472"
          fill={PALETTE.s1Sun}
          opacity={0.28}
        />

        {/* Dynamic environment prop per location */}
        {activePlace === 0 && (
          /* KANTOR: Office window + sticky-note whiteboard */
          <g>
            <rect x={60} y={62} width={170} height={150} rx={16} fill="#DBEAFE" stroke={INK} strokeWidth={2.5} />
            <line x1={145} y1={62} x2={145} y2={212} stroke={INK} strokeWidth={2.2} />
            <line x1={60} y1={137} x2={230} y2={137} stroke={INK} strokeWidth={2.2} />
            <circle cx={104} cy={98} r={20} fill="#FDE047" />
            <rect x={470} y={76} width={145} height={116} rx={12} fill={PALETTE.white} stroke={INK} strokeWidth={2.4} />
            <rect x={488} y={96} width={32} height={28} rx={4} fill="#FDE047" stroke={INK} strokeWidth={1.8} />
            <rect x={530} y={96} width={32} height={28} rx={4} fill="#93C5FD" stroke={INK} strokeWidth={1.8} />
            <rect x={572} y={96} width={28} height={28} rx={4} fill="#86EFAC" stroke={INK} strokeWidth={1.8} />
            <line x1={488} y1={148} x2={592} y2={148} stroke="#94A3B8" strokeWidth={4} strokeLinecap="round" />
            <line x1={488} y1={164} x2={560} y2={164} stroke="#CBD5E1" strokeWidth={4} strokeLinecap="round" />
          </g>
        )}

        {activePlace === 1 && (
          /* KAFE: Warm pendant lamps + espresso shelf */
          <g>
            <g transform={`rotate(${Math.sin(frame * 0.08) * 2.5} 150 28)`}>
              <line x1={150} y1={28} x2={150} y2={106} stroke={INK} strokeWidth={2.5} />
              <path d="M116 128 C116 104, 184 104, 184 128 Z" fill="#FB923C" stroke={INK} strokeWidth={2.5} />
              <circle cx={150} cy={132} r={10} fill="#FEF08A" />
            </g>
            <g transform={`rotate(${Math.cos(frame * 0.08) * 2.5} 530 28)`}>
              <line x1={530} y1={28} x2={530} y2={92} stroke={INK} strokeWidth={2.5} />
              <path d="M500 112 C500 90, 560 90, 560 112 Z" fill="#FBBF24" stroke={INK} strokeWidth={2.5} />
              <circle cx={530} cy={116} r={9} fill="#FEF08A" />
            </g>
            <rect x={460} y={162} width={150} height={10} rx={5} fill={PALETTE.deskWood} stroke={INK} strokeWidth={2.2} />
            <rect x={480} y={136} width={24} height={26} rx={5} fill="#FFFFFF" stroke={INK} strokeWidth={2.2} />
            <rect x={516} y={130} width={26} height={32} rx={5} fill="#38BDF8" stroke={INK} strokeWidth={2.2} />
            <rect x={556} y={140} width={28} height={22} rx={5} fill="#FDBA74" stroke={INK} strokeWidth={2.2} />
          </g>
        )}

        {activePlace === 2 && (
          /* RUMAH: Cozy bookshelf + sky clouds window */
          <g>
            <rect x={68} y={64} width={160} height={138} rx={20} fill="#BAE6FD" stroke={INK} strokeWidth={2.5} />
            <circle cx={115} cy={112} r={16} fill={PALETTE.white} />
            <circle cx={136} cy={116} r={20} fill={PALETTE.white} />
            <circle cx={162} cy={116} r={14} fill={PALETTE.white} />
            <rect x={464} y={120} width={154} height={10} rx={5} fill={PALETTE.deskWood} stroke={INK} strokeWidth={2.2} />
            <rect x={478} y={76} width={18} height={44} rx={3} fill="#60A5FA" stroke={INK} strokeWidth={2} />
            <rect x={500} y={84} width={16} height={36} rx={3} fill="#F472B6" stroke={INK} strokeWidth={2} />
            <rect x={520} y={72} width={20} height={48} rx={3} fill="#FBBF24" stroke={INK} strokeWidth={2} />
            <rect x={544} y={88} width={16} height={32} rx={3} fill="#34D399" stroke={INK} strokeWidth={2} />
          </g>
        )}

        {/* Character seated at desk */}
        <EditorialCharacter
          x={340}
          y={222}
          mood={isLag ? "stressed" : "focused"}
          breathY={breathY}
          blinkScaleY={blinkScaleY}
          frame={frame}
        />

        {/* Wooden desk surface */}
        <rect
          x={24}
          y={346}
          width={632}
          height={24}
          fill={PALETTE.deskWood}
          stroke={INK}
          strokeWidth={2.8}
        />
        <rect x={24} y={370} width={632} height={104} fill="#F8FAFC" />

        {/* Desk props */}
        <DeskPlant x={74} y={266} sway={plantSway} />
        <CoffeeMug x={534} y={304} steamOffset={steamOffset} />

        {/* Laptop + Lag/Overheat Animation */}
        <g transform={`translate(${222 + jitterX}, ${246 + jitterY})`}>
          {/* Overheat wavy lines */}
          {isLag && (
            <g opacity={lagProgress}>
              {[0, 1, 2].map((i) => {
                const waveY = ((frame * 1.8 + i * 16) % 44);
                const waveOp = Math.sin((waveY / 44) * Math.PI);
                return (
                  <path
                    key={i}
                    d={`M${46 + i * 72} ${12 - waveY} C${36 + i * 72} ${-4 - waveY}, ${56 + i * 72} ${-16 - waveY}, ${46 + i * 72} ${-30 - waveY}`}
                    fill="none"
                    stroke={PALETTE.s1Alert}
                    strokeWidth={4}
                    strokeLinecap="round"
                    opacity={waveOp}
                  />
                );
              })}
            </g>
          )}

          {/* Laptop back/lid facing viewer slightly tilted */}
          <rect
            x={16}
            y={0}
            width={204}
            height={118}
            rx={14}
            fill={isLag ? "#FFF1F2" : "#FFFFFF"}
            stroke={isLag ? PALETTE.s1Alert : INK}
            strokeWidth={3.2}
          />
          {/* Inner screen display */}
          <rect
            x={26}
            y={10}
            width={184}
            height={94}
            rx={8}
            fill={isLag ? "#FFE4E6" : "#EFF6FF"}
          />

          {!isLag ? (
            /* Smooth work screen */
            <g>
              <rect x={36} y={22} width={76} height={12} rx={4} fill="#60A5FA" />
              <rect x={36} y={42} width={154} height={8} rx={4} fill="#BFDBFE" />
              <rect x={36} y={56} width={128} height={8} rx={4} fill="#BFDBFE" />
              <rect x={36} y={74} width={54} height={18} rx={6} fill="#34D399" />
            </g>
          ) : (
            /* Frozen stuttering spinner + warning icon */
            <g>
              <g transform={`translate(118, 48) rotate(${stutterSpin})`}>
                <circle
                  cx={0}
                  cy={0}
                  r={18}
                  fill="none"
                  stroke="#FECDD3"
                  strokeWidth={6}
                />
                <path
                  d="M0 -18 A18 18 0 0 1 18 0"
                  fill="none"
                  stroke={PALETTE.s1Alert}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
              </g>
              <rect x={54} y={76} width={128} height={18} rx={6} fill={PALETTE.s1Alert} />
              <text
                x={118}
                y={89}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize={11}
                fontWeight={800}
              >
                NOT RESPONDING
              </text>
            </g>
          )}

          {/* Laptop keyboard base */}
          <path
            d="M0 116 L236 116 L248 130 L-12 130 Z"
            fill={PALETTE.laptopShell}
            stroke={INK}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          <rect x={92} y={120} width={52} height={4} rx={2} fill={PALETTE.laptopEdge} />
        </g>

        {/* Floating CPU/Fan alert bubble when lagging */}
        {isLag && (
          <g
            transform={`translate(454, ${172 + Math.sin(frame * 0.25) * 4}) scale(${interpolate(lagProgress, [0.2, 1], [0.6, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_POP })})`}
          >
            <rect
              x={0}
              y={0}
              width={162}
              height={62}
              rx={18}
              fill={PALETTE.s1Alert}
              stroke={INK}
              strokeWidth={2.6}
            />
            <text x={81} y={27} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={800}>
              CPU 98% · LAG!
            </text>
            <text x={81} y={48} textAnchor="middle" fill="#FFE4E6" fontSize={13} fontWeight={700}>
              Kipas ngebut...
            </text>
          </g>
        )}
      </g>
    </svg>
  );
};

/**
 * SCENE 2 ILLUSTRATION:
 * Same character besieged by 3 colorful animated annoyance pop-ups (Ad Megaphone,
 * Heavy RAM Anvil, Sketchy Crack Bug) -> swept clean by bright sky-blue wave!
 */
export const Scene2Illustration: React.FC<{ sweepProgress: number }> = ({
  sweepProgress,
}) => {
  const { frame, breathY, blinkScaleY } = useCharacterLife();

  const pop1 = interpolate(frame, [6, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_POP,
  });
  const pop2 = interpolate(frame, [26, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_POP,
  });
  const pop3 = interpolate(frame, [46, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_POP,
  });

  const flyOutX = interpolate(sweepProgress, [0, 1], [0, 820], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const chaosOpacity = interpolate(sweepProgress, [0, 0.7], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const waveX = interpolate(sweepProgress, [0, 1], [-260, 820], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_IO,
  });

  return (
    <svg viewBox="0 0 700 520" style={{ width: "100%", height: "auto", overflow: "visible" }}>
      <rect
        x={20}
        y={24}
        width={660}
        height={452}
        rx={38}
        fill={PALETTE.white}
        stroke="#FECACA"
        strokeWidth={2.5}
      />

      <clipPath id="s2-stage-clip">
        <rect x={24} y={28} width={652} height={444} rx={34} />
      </clipPath>

      <g clipPath="url(#s2-stage-clip)">
        <rect x={24} y={28} width={652} height={444} fill="#FFF5F5" />

        {/* Radial subtle comic burst */}
        <circle cx={350} cy={250} r={210} fill="#FEF3C7" opacity={0.55} />
        <circle cx={350} cy={250} r={140} fill="#FFE4E6" opacity={0.55} />

        {/* Character defending against pop-ups */}
        <EditorialCharacter
          x={350}
          y={238}
          mood={sweepProgress > 0.35 ? "happy" : "defensive"}
          breathY={breathY}
          blinkScaleY={blinkScaleY}
          frame={frame}
        />

        {/* Desk + Laptop */}
        <rect x={24} y={362} width={652} height={24} fill={PALETTE.deskWood} stroke={INK} strokeWidth={2.8} />
        <rect x={24} y={386} width={652} height={86} fill="#FFFBEB" />

        <g transform="translate(242, 272)">
          <rect x={16} y={0} width={184} height={102} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
          <rect x={26} y={10} width={164} height={80} rx={6} fill="#FEE2E2" />
          <path d="M0 100 L216 100 L226 112 L-10 112 Z" fill={PALETTE.laptopShell} stroke={INK} strokeWidth={2.8} />
        </g>

        {/* 3 Animated Pop-up Obstacles (fly away on sweep) */}
        <g transform={`translate(${flyOutX}, 0)`} opacity={chaosOpacity}>
          {/* Pop-up 1: Loud Megaphone Ad + Upgrade Pro Lock */}
          <g
            transform={`translate(46, ${64 + Math.sin(frame * 0.18) * 6}) scale(${pop1})`}
          >
            <rect
              x={0}
              y={0}
              width={224}
              height={118}
              rx={20}
              fill="#FEF08A"
              stroke={INK}
              strokeWidth={3}
            />
            <rect x={0} y={0} width={224} height={30} rx={18} fill={PALETTE.s2Amber} stroke={INK} strokeWidth={2.5} />
            <circle cx={22} cy={15} r={5} fill="#FFFFFF" />
            <circle cx={38} cy={15} r={5} fill="#FFFFFF" />
            {/* Megaphone icon */}
            <path d="M26 68 L62 52 L62 88 L26 76 Z" fill={PALETTE.s2Purple} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
            <rect x={18} y={66} width={10} height={14} rx={3} fill="#F472B6" stroke={INK} strokeWidth={2} />
            <path d="M70 58 Q78 70 70 82" fill="none" stroke={PALETTE.s2Red} strokeWidth={3.5} strokeLinecap="round" />
            <text x={88} y={66} fill={INK} fontSize={17} fontWeight={800}>
              IKLAN &amp; PRO!
            </text>
            <rect x={88} y={76} width={116} height={24} rx={8} fill={PALETTE.s2Purple} />
            <text x={146} y={92} textAnchor="middle" fill="#FFFFFF" fontSize={12} fontWeight={800}>
              BAYAR Rp 399rb
            </text>
          </g>

          {/* Pop-up 2: Heavy Bloated Cleaner Weight */}
          <g
            transform={`translate(432, ${56 + Math.cos(frame * 0.16) * 7}) scale(${pop2})`}
          >
            <rect
              x={0}
              y={0}
              width={218}
              height={116}
              rx={20}
              fill="#FFE4E6"
              stroke={INK}
              strokeWidth={3}
            />
            <rect x={0} y={0} width={218} height={30} rx={18} fill={PALETTE.s2Red} stroke={INK} strokeWidth={2.5} />
            <text x={109} y={20} textAnchor="middle" fill="#FFFFFF" fontSize={13} fontWeight={800}>
              BERAT DI LATAR BELAKANG
            </text>
            {/* Heavy kettlebell weight */}
            <path d="M36 62 C36 48, 56 48, 56 62" fill="none" stroke={INK} strokeWidth={4} />
            <circle cx={46} cy={80} r={22} fill="#475569" stroke={INK} strokeWidth={2.6} />
            <text x={46} y={85} textAnchor="middle" fill="#FFFFFF" fontSize={12} fontWeight={800}>
              RAM
            </text>
            <text x={82} y={72} fill={PALETTE.s2Red} fontSize={22} fontWeight={800}>
              480 MB!
            </text>
            <text x={82} y={94} fill={PALETTE.inkSoft} fontSize={13} fontWeight={700}>
              Startup makin lemot
            </text>
          </g>

          {/* Pop-up 3: Sketchy Crack EXE + Animated Bug */}
          <g
            transform={`translate(416, ${234 + Math.sin(frame * 0.22 + 1) * 6}) scale(${pop3})`}
          >
            <rect
              x={0}
              y={0}
              width={236}
              height={110}
              rx={20}
              fill="#F3E8FF"
              stroke={INK}
              strokeWidth={3}
            />
            {/* Warning triangle */}
            <path d="M40 30 L64 74 L16 74 Z" fill={PALETTE.s2Amber} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
            <text x={40} y={66} textAnchor="middle" fill={INK} fontSize={22} fontWeight={800}>
              !
            </text>
            <text x={78} y={48} fill={PALETTE.s2Purple} fontSize={15} fontWeight={800}>
              Crack_Final.exe
            </text>
            <text x={78} y={70} fill={PALETTE.s2Red} fontSize={15} fontWeight={800}>
              RAWAN VIRUS!
            </text>
            <text x={78} y={92} fill={PALETTE.inkSoft} fontSize={12} fontWeight={700}>
              Bahayakan data kerja
            </text>
            {/* Tiny animated cartoon bug */}
            <g transform={`translate(${196 + Math.sin(frame * 0.4) * 5}, 34)`}>
              <ellipse cx={0} cy={0} rx={11} ry={9} fill={PALETTE.s2Red} stroke={INK} strokeWidth={2} />
              <circle cx={-3} cy={-2} r={2} fill="#FFFFFF" />
              <circle cx={3} cy={-2} r={2} fill="#FFFFFF" />
            </g>
          </g>
        </g>

        {/* Clean Sky-Blue Wave Sweep */}
        {sweepProgress > 0.01 && (
          <g transform={`translate(${waveX}, 0)`}>
            <path
              d="M0 0 C80 120, -40 280, 50 480 L220 480 C130 280, 240 120, 160 0 Z"
              fill={PALETTE.s2Sweep}
              opacity={0.92}
            />
            <path
              d="M40 0 C110 130, 10 280, 90 480 L165 480 C95 280, 185 130, 120 0 Z"
              fill="#7DD3FC"
              opacity={0.85}
            />
          </g>
        )}
      </g>
    </svg>
  );
};

/**
 * SCENE 3 ILLUSTRATION:
 * Bright Sky-Cyan & Mint Breeze relief! Same character smiling with coffee,
 * cool breeze waves from laptop, floating emerald feather, and RAM gauge dropping 105 -> 13,2 MB.
 */
export const Scene3Illustration: React.FC<{ ramVal: number }> = ({ ramVal }) => {
  const { frame, breathY, blinkScaleY, plantSway, steamOffset } = useCharacterLife();
  const featherY = Math.sin(frame * 0.1) * 10;
  const featherRot = Math.sin(frame * 0.08) * 12;

  // Gauge needle angle from +55deg (heavy red) down to -55deg (light emerald)
  const gaugeAngle = interpolate(ramVal, [104.8, 13.2], [58, -58], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isLight = ramVal < 22;

  return (
    <svg viewBox="0 0 700 500" style={{ width: "100%", height: "auto", overflow: "visible" }}>
      <rect
        x={20}
        y={20}
        width={660}
        height={448}
        rx={38}
        fill={PALETTE.white}
        stroke="#BAE6FD"
        strokeWidth={2.5}
      />
      <clipPath id="s3-stage-clip">
        <rect x={24} y={24} width={652} height={440} rx={34} />
      </clipPath>

      <g clipPath="url(#s3-stage-clip)">
        <defs>
          <linearGradient id="s3-sky-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#ECFDF5" />
          </linearGradient>
        </defs>
        <rect x={24} y={24} width={652} height={440} fill="url(#s3-sky-bg)" />

        {/* Cool flowing breeze ribbons */}
        <path
          d={`M${40 + ((frame * 2.5) % 80)} 110 C170 74, 290 144, 420 96 C510 66, 590 100, 660 84`}
          fill="none"
          stroke="#7DD3FC"
          strokeWidth={6}
          strokeLinecap="round"
          opacity={0.55}
        />
        <path
          d={`M${20 + ((frame * 2.1 + 40) % 80)} 154 C150 124, 270 184, 400 144 C500 114, 590 150, 670 132`}
          fill="none"
          stroke="#6EE7B7"
          strokeWidth={5}
          strokeLinecap="round"
          opacity={0.55}
        />

        {/* Floating sparkles */}
        {[
          { cx: 120, cy: 96, s: 10 },
          { cx: 560, cy: 84, s: 12 },
          { cx: 470, cy: 170, s: 8 },
        ].map((sp, i) => {
          const pulse = 0.7 + Math.sin(frame * 0.16 + i * 2) * 0.35;
          return (
            <path
              key={i}
              d={`M${sp.cx} ${sp.cy - sp.s} Q${sp.cx} ${sp.cy} ${sp.cx + sp.s} ${sp.cy} Q${sp.cx} ${sp.cy} ${sp.cx} ${sp.cy + sp.s} Q${sp.cx} ${sp.cy} ${sp.cx - sp.s} ${sp.cy} Q${sp.cx} ${sp.cy} ${sp.cx} ${sp.cy - sp.s} Z`}
              fill={i % 2 === 0 ? PALETTE.s3Sky : PALETTE.s3Emerald}
              opacity={pulse}
            />
          );
        })}

        {/* Happy relieved character */}
        <EditorialCharacter
          x={250}
          y={224}
          mood="happy"
          breathY={breathY}
          blinkScaleY={blinkScaleY}
          frame={frame}
        />

        {/* Desk */}
        <rect x={24} y={350} width={652} height={24} fill={PALETTE.deskWood} stroke={INK} strokeWidth={2.8} />
        <rect x={24} y={374} width={652} height={90} fill="#F8FAFC" />

        <DeskPlant x={52} y={270} sway={plantSway} />
        <CoffeeMug x={378} y={308} steamOffset={steamOffset} />

        {/* Cool smooth laptop */}
        <g transform="translate(148, 256)">
          <rect x={16} y={0} width={176} height={102} rx={12} fill="#FFFFFF" stroke={PALETTE.s3Sky} strokeWidth={3} />
          <rect x={26} y={10} width={156} height={80} rx={6} fill="#ECFEFF" />
          <circle cx={104} cy={50} r={22} fill={PALETTE.s3Emerald} />
          <path d="M93 50 L101 58 L116 42" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M0 100 L208 100 L218 112 L-10 112 Z" fill={PALETTE.laptopShell} stroke={INK} strokeWidth={2.8} />
        </g>

        {/* Animated Lightweight Gauge Card + Floating Feather on right */}
        <g transform="translate(454, 152)">
          <rect
            x={0}
            y={0}
            width={196}
            height={186}
            rx={26}
            fill={PALETTE.white}
            stroke={isLight ? PALETTE.s3Emerald : "#94A3B8"}
            strokeWidth={3}
          />
          {/* Gauge arc */}
          <path
            d="M34 102 A64 64 0 0 1 162 102"
            fill="none"
            stroke="#E2E8F0"
            strokeWidth={14}
            strokeLinecap="round"
          />
          <path
            d="M34 102 A64 64 0 0 1 98 38"
            fill="none"
            stroke={PALETTE.s3Emerald}
            strokeWidth={14}
            strokeLinecap="round"
          />
          <path
            d="M140 54 A64 64 0 0 1 162 102"
            fill="none"
            stroke="#FCA5A5"
            strokeWidth={14}
            strokeLinecap="round"
          />
          {/* Needle */}
          <g transform={`translate(98, 102) rotate(${gaugeAngle})`}>
            <line x1={0} y1={4} x2={0} y2={-48} stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <circle cx={0} cy={0} r={8} fill={isLight ? PALETTE.s3Emerald : PALETTE.s1Alert} stroke={INK} strokeWidth={2.5} />
          </g>
          <text x={98} y={142} textAnchor="middle" fill={isLight ? PALETTE.s3Emerald : PALETTE.s1Alert} fontSize={28} fontWeight={800}>
            {ramVal.toFixed(1).replace(".", ",")} MB
          </text>
          <text x={98} y={166} textAnchor="middle" fill={PALETTE.inkSoft} fontSize={14} fontWeight={700}>
            SUPER ENTENG!
          </text>
        </g>

        {/* Floating bright feather symbolizing featherweight footprint */}
        <g transform={`translate(458, ${72 + featherY}) rotate(${featherRot} 24 24)`}>
          <path
            d="M4 44 C10 14, 34 4, 52 4 C48 24, 34 42, 4 44 Z"
            fill="#34D399"
            stroke={INK}
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
          <path d="M4 44 L44 10" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
};

/**
 * SCENE 4 SIDE MINI-ILLUSTRATION:
 * Living illustrated companion badge that animates differently for each of the 6 features.
 */
export const Scene4FeatureBadge: React.FC<{ featureIdx: number }> = ({ featureIdx }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame * 0.14) * 5;

  return (
    <svg viewBox="0 0 220 220" style={{ width: "100%", height: "auto", overflow: "visible" }}>
      <g transform={`translate(0, ${bob})`}>
        <rect
          x={14}
          y={14}
          width={192}
          height={192}
          rx={38}
          fill={PALETTE.white}
          stroke="#CBD5E1"
          strokeWidth={3}
        />

        {featureIdx === 0 && (
          /* Beranda: Sparkling health check */
          <g>
            <circle cx={110} cy={110} r={58} fill="#DCFCE7" stroke={INK} strokeWidth={3} />
            <path
              d="M84 112 L102 130 L138 92"
              fill="none"
              stroke={PALETTE.s4Emerald}
              strokeWidth={11}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx={162} cy={56} r={10} fill="#FBBF24" />
          </g>
        )}

        {featureIdx === 1 && (
          /* Monitor: Live ECG pulse wave */
          <g>
            <rect x={38} y={54} width={144} height={112} rx={20} fill="#EFF6FF" stroke={INK} strokeWidth={3} />
            <path
              d={`M48 116 L76 116 L90 ${80 + Math.sin(frame * 0.4) * 8} L106 ${142 - Math.sin(frame * 0.4) * 6} L122 96 L136 116 L172 116`}
              fill="none"
              stroke={PALETTE.s4Indigo}
              strokeWidth={6}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {featureIdx === 2 && (
          /* Bersih Drive: Sweeping sunny broom + sparkles */
          <g transform={`rotate(${Math.sin(frame * 0.28) * 14} 110 80)`}>
            <line x1={134} y1={44} x2={98} y2={116} stroke="#F59E0B" strokeWidth={10} strokeLinecap="round" />
            <path d="M84 110 L118 124 L106 168 L62 152 Z" fill="#38BDF8" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <circle cx={146} cy={146} r={8} fill="#FDE047" />
            <circle cx={162} cy={126} r={6} fill="#34D399" />
          </g>
        )}

        {featureIdx === 3 && (
          /* Cache Browser: Emerald shield + golden lock protecting login */
          <g>
            <path
              d="M110 42 L166 64 L166 114 C166 150, 140 170, 110 182 C80 170, 54 150, 54 114 L54 64 Z"
              fill="#D1FAE5"
              stroke={PALETTE.s4Emerald}
              strokeWidth={4}
              strokeLinejoin="round"
            />
            <path
              d="M94 102 L94 88 C94 78, 126 78, 126 88 L126 102"
              fill="none"
              stroke={INK}
              strokeWidth={5}
              strokeLinecap="round"
            />
            <rect x={84} y={100} width={52} height={42} rx={10} fill="#FBBF24" stroke={INK} strokeWidth={3} />
            <circle cx={110} cy={120} r={5} fill={INK} />
          </g>
        )}

        {featureIdx === 4 && (
          /* Recycle Bin: Crisp sky bin popping open */
          <g>
            <rect
              x={68}
              y={88}
              width={84}
              height={82}
              rx={12}
              fill="#E0F2FE"
              stroke={INK}
              strokeWidth={3}
            />
            <g transform={`translate(62, ${68 + Math.sin(frame * 0.25) * 4}) rotate(${-10 + Math.sin(frame * 0.25) * 6})`}>
              <rect x={0} y={0} width={96} height={16} rx={6} fill="#0EA5E9" stroke={INK} strokeWidth={3} />
              <rect x={34} y={-10} width={28} height={10} rx={4} fill="#38BDF8" stroke={INK} strokeWidth={2.5} />
            </g>
            <line x1={94} y1={106} x2={94} y2={152} stroke="#0284C7" strokeWidth={5} strokeLinecap="round" />
            <line x1={110} y1={106} x2={110} y2={152} stroke="#0284C7" strokeWidth={5} strokeLinecap="round" />
            <line x1={126} y1={106} x2={126} y2={152} stroke="#0284C7" strokeWidth={5} strokeLinecap="round" />
          </g>
        )}

        {featureIdx === 5 && (
          /* Uninstaller: Clean app box lifting away neatly */
          <g>
            <rect x={64} y={84} width={92} height={82} rx={14} fill="#FFE4E6" stroke={INK} strokeWidth={3} />
            <path d="M64 110 L156 110" stroke={INK} strokeWidth={3} />
            <circle cx={110} cy={138} r={16} fill={PALETTE.s4Coral} />
            <path d="M103 131 L117 145 M117 131 L103 145" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" />
            <path
              d={`M110 ${72 - Math.abs(Math.sin(frame * 0.2)) * 10} L110 ${46 - Math.abs(Math.sin(frame * 0.2)) * 10}`}
              stroke={PALETTE.s4Indigo}
              strokeWidth={6}
              strokeLinecap="round"
            />
            <path
              d={`M98 ${56 - Math.abs(Math.sin(frame * 0.2)) * 10} L110 ${44 - Math.abs(Math.sin(frame * 0.2)) * 10} L122 ${56 - Math.abs(Math.sin(frame * 0.2)) * 10}`}
              fill="none"
              stroke={PALETTE.s4Indigo}
              strokeWidth={6}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}
      </g>
    </svg>
  );
};

/**
 * SCENE 5 ILLUSTRATION:
 * Same character inside a glowing translucent Indigo-Blue offline shield dome,
 * cloud-internet crossed out politely outside, and coral-red PDF pages gliding
 * smoothly into the local laptop for Release 2!
 */
export const Scene5Illustration: React.FC<{ pdfPhase: number }> = ({ pdfPhase }) => {
  const { frame, breathY, blinkScaleY } = useCharacterLife();

  const shieldPulse = 1 + Math.sin(frame * 0.12) * 0.015;
  const pdf1X = interpolate(pdfPhase, [0, 1], [-90, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const pdf1Y = interpolate(pdfPhase, [0, 1], [-60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  return (
    <svg viewBox="0 0 700 500" style={{ width: "100%", height: "auto", overflow: "visible" }}>
      <rect
        x={20}
        y={20}
        width={660}
        height={448}
        rx={38}
        fill={PALETTE.white}
        stroke="#DDD6FE"
        strokeWidth={2.5}
      />

      <clipPath id="s5-stage-clip">
        <rect x={24} y={24} width={652} height={440} rx={34} />
      </clipPath>

      <g clipPath="url(#s5-stage-clip)">
        <defs>
          <linearGradient id="s5-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5F3FF" />
            <stop offset="100%" stopColor="#EFF6FF" />
          </linearGradient>
        </defs>
        <rect x={24} y={24} width={652} height={440} fill="url(#s5-bg)" />

        {/* Outside the dome: Crossed-out Cloud Internet icon (100% offline!) */}
        <g transform={`translate(526, ${64 + Math.sin(frame * 0.1) * 5})`}>
          <path
            d="M28 56 C12 56, 4 44, 10 32 C12 18, 28 12, 42 18 C52 6, 76 10, 82 26 C96 28, 100 48, 84 56 Z"
            fill="#E2E8F0"
            stroke="#64748B"
            strokeWidth={2.6}
          />
          <line x1={16} y1={14} x2={88} y2={62} stroke={PALETTE.s5Pdf} strokeWidth={5} strokeLinecap="round" />
          <text x={52} y={80} textAnchor="middle" fill="#64748B" fontSize={13} fontWeight={800}>
            TANPA INTERNET
          </text>
        </g>

        {/* Translucent glowing Indigo-Sky Protective Dome around Character & Laptop */}
        <g transform={`translate(286, 260) scale(${shieldPulse}) translate(-286, -260)`}>
          <ellipse
            cx={286}
            cy={256}
            rx={226}
            ry={196}
            fill="#DBEAFE"
            fillOpacity={0.35}
            stroke={PALETTE.s5Indigo}
            strokeWidth={3.5}
            strokeDasharray="10 8"
          />
          <ellipse
            cx={286}
            cy={256}
            rx={206}
            ry={178}
            fill="#EEF2FF"
            fillOpacity={0.45}
            stroke="#818CF8"
            strokeWidth={2}
          />
        </g>

        {/* Calm Character working safely inside dome */}
        <EditorialCharacter
          x={286}
          y={226}
          mood="calm"
          breathY={breathY}
          blinkScaleY={blinkScaleY}
          frame={frame}
        />

        {/* Desk inside dome */}
        <rect x={80} y={352} width={412} height={22} rx={11} fill={PALETTE.deskWood} stroke={INK} strokeWidth={2.8} />

        {/* Laptop */}
        <g transform="translate(184, 258)">
          <rect x={16} y={0} width={172} height={96} rx={12} fill="#FFFFFF" stroke={PALETTE.s5Indigo} strokeWidth={3} />
          <rect x={26} y={10} width={152} height={74} rx={6} fill="#EEF2FF" />
          {/* Local lock badge on screen */}
          <rect x={76} y={34} width={52} height={32} rx={8} fill={PALETTE.s5Indigo} />
          <path d="M90 34 L90 25 C90 17, 114 17, 114 25 L114 34" fill="none" stroke={PALETTE.s5Indigo} strokeWidth={4} />
          <text x={102} y={55} textAnchor="middle" fill="#FFFFFF" fontSize={12} fontWeight={800}>
            LOKAL
          </text>
          <path d="M0 94 L204 94 L214 106 L-10 106 Z" fill={PALETTE.laptopShell} stroke={INK} strokeWidth={2.8} />
        </g>

        {/* Release 2 Animated Coral-Red PDF Pages gliding safely inside */}
        {pdfPhase > 0.02 && (
          <g opacity={pdfPhase} transform={`translate(${pdf1X}, ${pdf1Y})`}>
            {/* Floating stacked PDF cards */}
            <g transform={`translate(456, ${192 + Math.sin(frame * 0.14) * 5})`}>
              {/* Back sheet */}
              <rect
                x={20}
                y={-12}
                width={158}
                height={186}
                rx={20}
                fill="#FFE4E6"
                stroke={INK}
                strokeWidth={2.5}
                transform="rotate(6 99 80)"
              />
              {/* Main front PDF sheet */}
              <rect
                x={0}
                y={0}
                width={162}
                height={190}
                rx={20}
                fill={PALETTE.white}
                stroke={PALETTE.s5Pdf}
                strokeWidth={3.2}
              />
              <rect x={18} y={18} width={66} height={30} rx={8} fill={PALETTE.s5Pdf} />
              <text x={51} y={38} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800}>
                PDF
              </text>
              <rect x={94} y={22} width={48} height={22} rx={6} fill="#DCFCE7" />
              <text x={118} y={37} textAnchor="middle" fill="#15803D" fontSize={11} fontWeight={800}>
                RILIS 2
              </text>
              <rect x={18} y={64} width={124} height={10} rx={5} fill="#E2E8F0" />
              <rect x={18} y={84} width={104} height={10} rx={5} fill="#E2E8F0" />
              <rect x={18} y={104} width={116} height={10} rx={5} fill="#E2E8F0" />
              {/* Mini action chips */}
              <rect x={18} y={132} width={126} height={38} rx={10} fill="#FFF1F2" stroke="#FECDD3" strokeWidth={2} />
              <text x={81} y={156} textAnchor="middle" fill={PALETTE.s5Pdf} fontSize={13} fontWeight={800}>
                Gabung · Pisah · Kompres
              </text>
            </g>
          </g>
        )}
      </g>
    </svg>
  );
};

/**
 * SCENE 6 ILLUSTRATION:
 * Bright Golden-Hour Sunrise & Clear Sky — Same character leaning back
 * completely relaxed & smiling ("rebahan tenang") while laptop runs smoothly.
 */
export const Scene6Illustration: React.FC = () => {
  const { frame, breathY, blinkScaleY, plantSway, steamOffset } = useCharacterLife();
  const sunRotate = (frame * 0.4) % 360;

  return (
    <svg viewBox="0 0 640 460" style={{ width: "100%", height: "auto", overflow: "visible" }}>
      <rect
        x={16}
        y={16}
        width={608}
        height={420}
        rx={38}
        fill={PALETTE.white}
        stroke="#FDE68A"
        strokeWidth={2.5}
      />

      <clipPath id="s6-stage-clip">
        <rect x={20} y={20} width={600} height={412} rx={34} />
      </clipPath>

      <g clipPath="url(#s6-stage-clip)">
        <defs>
          <linearGradient id="s6-sunrise" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="65%" stopColor="#FEF3C7" />
            <stop offset="100%" stopColor="#FFEDD5" />
          </linearGradient>
        </defs>
        <rect x={20} y={20} width={600} height={412} fill="url(#s6-sunrise)" />

        {/* Radiant warm sun in background */}
        <g transform={`translate(510, 108) rotate(${sunRotate})`}>
          <circle cx={0} cy={0} r={44} fill="#FDE047" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1={0}
              y1={-56}
              x2={0}
              y2={-70}
              stroke="#FBBF24"
              strokeWidth={6}
              strokeLinecap="round"
              transform={`rotate(${deg})`}
            />
          ))}
        </g>

        {/* Soft drifting daylight clouds */}
        <g transform={`translate(${66 + Math.sin(frame * 0.04) * 14}, 72)`} opacity={0.92}>
          <circle cx={26} cy={22} r={20} fill={PALETTE.white} />
          <circle cx={52} cy={16} r={24} fill={PALETTE.white} />
          <circle cx={80} cy={24} r={18} fill={PALETTE.white} />
          <rect x={24} y={22} width={58} height={20} fill={PALETTE.white} />
        </g>

        {/* Relaxed smiling character leaning back */}
        <EditorialCharacter
          x={320}
          y={204}
          mood="relaxed"
          breathY={breathY}
          blinkScaleY={blinkScaleY}
          frame={frame}
        />

        {/* Desk */}
        <rect x={20} y={336} width={600} height={24} fill={PALETTE.deskWood} stroke={INK} strokeWidth={2.8} />
        <rect x={20} y={360} width={600} height={72} fill="#FFFBEB" />

        <DeskPlant x={60} y={256} sway={plantSway} />
        <CoffeeMug x={500} y={294} steamOffset={steamOffset} />

        {/* Peaceful glowing laptop */}
        <g transform="translate(216, 244)">
          <rect x={16} y={0} width={176} height={96} rx={12} fill="#FFFFFF" stroke={PALETTE.s6Emerald} strokeWidth={3} />
          <rect x={26} y={10} width={156} height={74} rx={6} fill="#ECFDF5" />
          <circle cx={104} cy={47} r={20} fill={PALETTE.s6Emerald} />
          <path d="M94 47 L101 54 L115 39" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M0 94 L208 94 L218 106 L-10 106 Z" fill={PALETTE.laptopShell} stroke={INK} strokeWidth={2.8} />
        </g>
      </g>
    </svg>
  );
};
