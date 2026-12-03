import React from "react";
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CaptionBar, Entrance, GhostMark, SceneShell, WordReveal } from "../components/MotionPrimitives";
import { theme } from "../theme";

const HOOK_MESSAGE =
  "Your account will be blocked today. Send your OTP now at wallet-kyc-example.xyz";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Typewriter finishes around 2.6s (78 frames)
  const typedCount = Math.floor(
    interpolate(frame, [8, 82], [0, HOOK_MESSAGE.length], {
      easing: theme.ease.out,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const visibleMsg = HOOK_MESSAGE.slice(0, typedCount);

  // Two ghost badges spring over OTP & Link
  const otpGhost = spring({ frame: frame - 92, fps, config: theme.spring.bouncy });
  const linkGhost = spring({ frame: frame - 108, fps, config: theme.spring.bouncy });

  return (
    <SceneShell>
      {/* SFX hits 2-3 frames before visual */}
      <Sequence from={89}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.65} />
      </Sequence>
      <Sequence from={105}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.65} />
      </Sequence>
      <Sequence from={162}>
        <Audio src={staticFile("sfx/thump.wav")} volume={0.75} />
      </Sequence>

      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "80px 140px 140px",
          gap: 44,
        }}
      >
        {/* Terminal / SMS bubble */}
        <div
          style={{
            width: "100%",
            maxWidth: 1220,
            background: theme.colors.surface,
            border: `1px solid ${theme.colors.borderSubtle}`,
            borderRadius: 28,
            padding: "46px 56px",
            boxShadow: `0 32px 80px -20px rgba(0,0,0,0.65)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 24,
            }}
          >
            <span
              style={{
                fontFamily: theme.fonts.body,
                fontSize: 18,
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: theme.colors.danger,
              }}
            >
              Incoming Alert • Unknown Sender
            </span>

            <div style={{ display: "flex", gap: 16 }}>
              <div
                style={{
                  opacity: otpGhost,
                  transform: `translateY(${interpolate(otpGhost, [0, 1], [18, 0])}px) scale(${interpolate(
                    otpGhost,
                    [0, 1],
                    [0.7, 1]
                  )})`,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 18px",
                  borderRadius: 999,
                  background: theme.colors.dangerBg,
                  border: `1px solid ${theme.colors.danger}`,
                  color: theme.colors.danger,
                  fontFamily: theme.fonts.body,
                  fontSize: 18,
                  fontWeight: 600,
                }}
              >
                <GhostMark size={24} color={theme.colors.danger} />
                OTP Trap
              </div>

              <div
                style={{
                  opacity: linkGhost,
                  transform: `translateY(${interpolate(linkGhost, [0, 1], [18, 0])}px) scale(${interpolate(
                    linkGhost,
                    [0, 1],
                    [0.7, 1]
                  )})`,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 18px",
                  borderRadius: 999,
                  background: theme.colors.warningBg,
                  border: `1px solid ${theme.colors.warning}`,
                  color: theme.colors.warning,
                  fontFamily: theme.fonts.body,
                  fontSize: 18,
                  fontWeight: 600,
                }}
              >
                <GhostMark size={24} color={theme.colors.warning} />
                Suspicious Link
              </div>
            </div>
          </div>

          <p
            style={{
              fontFamily: theme.fonts.mono,
              fontSize: 36,
              lineHeight: 1.55,
              color: theme.colors.text,
              margin: 0,
              minHeight: 112,
            }}
          >
            {visibleMsg}
            <span
              style={{
                display: "inline-block",
                width: 14,
                height: 36,
                marginLeft: 6,
                verticalAlign: "middle",
                background: theme.colors.accent,
                opacity: frame % 20 < 12 ? 1 : 0,
              }}
            />
          </p>
        </div>

        {/* Hook question */}
        {frame >= 150 && (
          <Entrance delay={152} distance={30}>
            <div style={{ textAlign: "center" }}>
              <WordReveal
                text="Would you pause, or would you panic?"
                delay={154}
                per={3}
                highlightWord="panic?"
                style={{
                  fontFamily: theme.fonts.display,
                  fontSize: 64,
                  fontWeight: 700,
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                  color: theme.colors.text,
                  justifyContent: "center",
                }}
              />
              <Entrance delay={225} distance={20}>
                <p
                  style={{
                    marginTop: 18,
                    fontFamily: theme.fonts.body,
                    fontSize: 28,
                    fontWeight: 400,
                    color: theme.colors.textDim,
                  }}
                >
                  Scam messages are haunting our inboxes.
                </p>
              </Entrance>
            </div>
          </Entrance>
        )}
      </div>

      <CaptionBar
        lines={[
          {
            startSec: 0,
            endSec: 5.2,
            text: "Your account will be blocked today. Send your OTP now.",
          },
          {
            startSec: 5.2,
            endSec: 12.0,
            text: "Would you pause, or would you panic? Scam messages are haunting our inboxes.",
          },
        ]}
      />
    </SceneShell>
  );
};
