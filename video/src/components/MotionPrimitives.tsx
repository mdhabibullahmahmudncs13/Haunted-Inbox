import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";

export const BgMesh: React.FC = () => {
  const frame = useCurrentFrame();
  const d1 = Math.sin(frame / 55) * 48;
  const d2 = Math.cos(frame / 70) * 40;

  return (
    <AbsoluteFill style={{ background: theme.colors.bg }}>
      <div
        style={{
          position: "absolute",
          width: 1180,
          height: 1180,
          borderRadius: "50%",
          top: -420,
          left: -260 + d1,
          filter: "blur(64px)",
          background: `radial-gradient(circle, ${theme.colors.primary}2e, transparent 62%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 960,
          height: 960,
          borderRadius: "50%",
          bottom: -380,
          right: -240 - d2,
          filter: "blur(72px)",
          background: `radial-gradient(circle, ${theme.colors.accent}22, transparent 65%)`,
        }}
      />
    </AbsoluteFill>
  );
};

export const Grade: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill
      style={{
        backgroundColor: theme.colors.primary,
        mixBlendMode: "soft-light",
        opacity: 0.18,
      }}
    />
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, rgba(0,0,0,0.12), transparent 28%, transparent 72%, rgba(0,0,0,0.22))",
      }}
    />
  </AbsoluteFill>
);

export const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E")`;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        backgroundImage: noise,
        backgroundSize: "220px",
        backgroundPosition: `${(frame * 7) % 220}px ${(frame * 13) % 220}px`,
        opacity: 0.045,
        mixBlendMode: "overlay",
      }}
    />
  );
};

export const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      background: "radial-gradient(ellipse at center, transparent 58%, rgba(0,0,0,0.34) 100%)",
    }}
  />
);

export const SceneShell: React.FC<{
  children: React.ReactNode;
  noExit?: boolean;
}> = ({ children, noExit = false }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const exitY = noExit
    ? 0
    : interpolate(frame, [durationInFrames - 12, durationInFrames - 2], [0, -34], {
        easing: theme.ease.in,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const exitO = noExit
    ? 1
    : interpolate(frame, [durationInFrames - 12, durationInFrames - 2], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  return (
    <AbsoluteFill>
      <BgMesh />
      <AbsoluteFill style={{ opacity: exitO, transform: `translateY(${exitY}px)` }}>
        {children}
      </AbsoluteFill>
      <Grade />
      <Grain />
      <Vignette />
    </AbsoluteFill>
  );
};

export const Entrance: React.FC<{
  delay?: number;
  distance?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ delay = 0, distance = 36, children, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: theme.spring.smooth });

  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [distance, 0])}px) scale(${interpolate(
          p,
          [0, 1],
          [0.94, 1]
        )})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const WordReveal: React.FC<{
  text: string;
  delay?: number;
  per?: number;
  highlightWord?: string;
  style?: React.CSSProperties;
}> = ({ text, delay = 0, per = 3, highlightWord, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.26em", ...style }}>
      {text.split(" ").map((word, i) => {
        const p = spring({
          frame: frame - delay - i * per,
          fps,
          config: theme.spring.snappy,
        });
        const isHighlighted =
          highlightWord &&
          word.toLowerCase().replace(/[^a-z0-9]/g, "") ===
            highlightWord.toLowerCase().replace(/[^a-z0-9]/g, "");

        return (
          <span
            key={`${word}-${i}`}
            style={{
              display: "inline-block",
              opacity: p,
              color: isHighlighted ? theme.colors.accent : undefined,
              transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px)`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

export const GhostMark: React.FC<{
  size?: number;
  color?: string;
  breathe?: boolean;
}> = ({ size = 36, color = theme.colors.accent, breathe = true }) => {
  const frame = useCurrentFrame();
  const floatY = breathe ? Math.sin(frame / 26) * 3.5 : 0;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      style={{ transform: `translateY(${floatY}px)`, flexShrink: 0 }}
    >
      <path
        d="M16 3C10.477 3 6 7.477 6 13v13.25c0 .7.81 1.09 1.37.66l2.63-2.02 2.45 2.18a1 1 0 0 0 1.33 0L16 25l2.22 2.07a1 1 0 0 0 1.33 0L22 24.89l2.63 2.02c.56.43 1.37.04 1.37-.66V13c0-5.523-4.477-10-10-10Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12.5" cy="13.5" r="1.6" fill={color} />
      <circle cx="19.5" cy="13.5" r="1.6" fill={color} />
      <path
        d="M13 18.5c1 .9 2 .9 3 0 1 .9 2 .9 3 0"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const CaptionBar: React.FC<{
  lines: Array<{ startSec: number; endSec: number; text: string }>;
}> = ({ lines }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const active = lines.find((l) => t >= l.startSec && t < l.endSec);
  if (!active) return null;

  const localFrame = Math.max(0, (t - active.startSec) * fps);
  const remainingFrames = Math.max(0, (active.endSec - t) * fps);

  const inP = spring({ frame: localFrame, fps, config: theme.spring.snappy });
  const outO = interpolate(remainingFrames, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 120,
        right: 120,
        bottom: 44,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          opacity: inP * outO,
          transform: `translateY(${interpolate(inP, [0, 1], [14, 0])}px)`,
          background: "rgba(9, 10, 16, 0.86)",
          border: `1px solid ${theme.colors.borderSubtle}`,
          borderRadius: 999,
          padding: "14px 28px",
          fontFamily: theme.fonts.body,
          fontSize: 23,
          fontWeight: 500,
          lineHeight: 1.35,
          color: theme.colors.text,
          textAlign: "center",
          maxWidth: 1380,
        }}
      >
        {active.text}
      </div>
    </div>
  );
};
