import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { C, FONT } from "../theme";
import type { Line } from "../script";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = Easing.bezier(0.22, 1, 0.36, 1);

/** 0→1 spring that starts at `delay` frames. */
export const usePop = (delay = 0, damping = 14, stiffness = 160) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, stiffness, mass: 0.7 } });
};

/** Linear 0→1 progress between two frames, eased. */
export const prog = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], { ...clamp, easing: ease });

export const Scene: React.FC<{ bg?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({
  bg = C.bg,
  children,
  style,
}) => (
  <AbsoluteFill style={{ background: bg, fontFamily: FONT, overflow: "hidden", ...style }}>{children}</AbsoluteFill>
);

/** Small entrance on every cut so cuts feel snappy, not jumpy. */
export const CutIn: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, 10], [1.06, 1], { ...clamp, easing: ease });
  const o = interpolate(frame, [0, 4], [0.4, 1], clamp);
  return <AbsoluteFill style={{ transform: `scale(${s})`, opacity: o }}>{children}</AbsoluteFill>;
};

const SpeakerIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 5 6 9H3v6h3l5 4V5z" fill={color} />
    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
    <path d="M18.5 5.5a9 9 0 0 1 0 13" />
  </svg>
);

/** Burned-in caption, revealed word by word over the shot. */
export const Caption: React.FC<{ line: Line; start?: number; speech?: number }> = ({ line, start = 2, speech = 60 }) => {
  const frame = useCurrentFrame();
  const words = line.text.split(" ");
  const reveal = interpolate(frame, [start, start + speech * 0.95], [0.6, words.length], clamp);
  const isX = line.speaker === "ximena";
  const enter = interpolate(frame, [0, 8], [24, 0], { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 360, pointerEvents: "none" }}>
      <div style={{ transform: `translateY(${enter}px)`, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        {isX && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 26px 12px 20px",
              borderRadius: 999,
              background: C.glow,
              color: C.night,
              fontFamily: FONT,
              fontSize: 34,
              fontWeight: 600,
              letterSpacing: 0.3,
            }}
          >
            <SpeakerIcon color={C.night} /> Así suena Ximena
          </div>
        )}
        <div
          style={{
            maxWidth: 940,
            padding: "26px 40px 30px",
            borderRadius: 34,
            background: isX ? "rgba(6, 82, 92, 0.92)" : "rgba(6, 28, 32, 0.82)",
            color: C.white,
            fontFamily: FONT,
            fontSize: 60,
            lineHeight: 1.18,
            fontWeight: 600,
            textAlign: "center",
            letterSpacing: -0.5,
            boxShadow: "0 24px 60px -24px rgba(0,0,0,.45)",
          }}
        >
          {isX && <span style={{ opacity: 0.9 }}>“</span>}
          {words.map((w, i) => {
            const o = interpolate(reveal, [i, i + 0.6], [0.28, 1], clamp);
            return (
              <span key={i} style={{ opacity: o }}>
                {w}
                {i < words.length - 1 ? " " : ""}
              </span>
            );
          })}
          {isX && <span style={{ opacity: 0.9 }}>”</span>}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Chip: React.FC<{ children: React.ReactNode; dark?: boolean; style?: React.CSSProperties }> = ({
  children,
  dark,
  style,
}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 14,
      padding: "16px 30px",
      borderRadius: 999,
      fontSize: 36,
      fontWeight: 500,
      background: dark ? "rgba(255,255,255,.08)" : C.white,
      color: dark ? C.glowSoft : C.ink,
      border: dark ? "1px solid rgba(155,230,217,.25)" : `1px solid ${C.line}`,
      boxShadow: dark ? "none" : "0 10px 30px -18px rgba(6,40,46,.35)",
      ...style,
    }}
  >
    {children}
  </div>
);

/** Expanding rings, e.g. a ringing phone. */
export const Rings: React.FC<{ x: number; y: number; color: string; size?: number; count?: number; speed?: number }> = ({
  x,
  y,
  color,
  size = 900,
  count = 3,
  speed = 36,
}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const t = ((frame + (i * speed) / count) % speed) / speed;
        const d = 160 + t * size;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - d / 2,
              top: y - d / 2,
              width: d,
              height: d,
              borderRadius: "50%",
              border: `4px solid ${color}`,
              opacity: (1 - t) * 0.55,
            }}
          />
        );
      })}
    </>
  );
};
