import React from "react";
import { Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CaptionBar, Entrance, GhostMark, SceneShell, WordReveal } from "../components/MotionPrimitives";
import { theme } from "../theme";

const AUDIENCE_CARDS = [
  {
    title: "Wallet Users",
    sub: "Spot fake mobile-wallet alerts & OTP traps before replying.",
    tag: "English • বাংলা • Banglish",
  },
  {
    title: "Online Sellers",
    sub: "Check suspicious buyer links & fake payment screenshots fast.",
    tag: "Unclickable Link Inspection",
  },
  {
    title: "Students & Families",
    sub: "Verify prize claims & urgent courier texts in under 30 seconds.",
    tag: "No Login Required",
  },
];

export const Scene2Solution: React.FC = () => {
  const frame = useCurrentFrame();
  const slowDrift = interpolate(frame, [0, 600], [0, -18], {
    easing: theme.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell>
      <Sequence from={0}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.5} />
      </Sequence>

      <div
        style={{
          height: "100%",
          padding: "60px 110px 130px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 56,
          transform: `translateY(${slowDrift}px)`,
        }}
      >
        {/* Top brand hero */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 40 }}>
          <div style={{ maxWidth: 1080 }}>
            <Entrance delay={4}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "10px 22px",
                  borderRadius: 999,
                  background: theme.colors.surface,
                  border: `1px solid ${theme.colors.borderSubtle}`,
                  marginBottom: 22,
                }}
              >
                <span
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 8,
                    background: theme.colors.canary,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <GhostMark size={20} color={theme.colors.inkDark} breathe={false} />
                </span>
                <span
                  style={{
                    fontFamily: theme.fonts.body,
                    fontSize: 20,
                    fontWeight: 600,
                    color: theme.colors.text,
                  }}
                >
                  Haunted Inbox • Client-Side Scam Inspector
                </span>
              </div>
            </Entrance>

            <WordReveal
              text="Meet Haunted Inbox"
              delay={12}
              per={4}
              highlightWord="Haunted"
              style={{
                fontFamily: theme.fonts.display,
                fontSize: 82,
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: theme.colors.text,
              }}
            />

            <Entrance delay={36} distance={24}>
              <p
                style={{
                  marginTop: 18,
                  fontFamily: theme.fonts.body,
                  fontSize: 30,
                  lineHeight: 1.45,
                  color: theme.colors.textDim,
                }}
              >
                Reveals red flags hiding in suspicious messages across English, বাংলা &amp; Banglish—with zero login.
              </p>
            </Entrance>
          </div>

          <Entrance delay={24}>
            <div
              style={{
                width: 196,
                height: 196,
                borderRadius: 40,
                background: theme.colors.surface,
                border: `1px solid ${theme.colors.primary}`,
                boxShadow: `0 0 60px ${theme.colors.glow}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <GhostMark size={108} color={theme.colors.accent} />
            </div>
          </Entrance>
        </div>

        {/* 3 audience cards staggered */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
          {AUDIENCE_CARDS.map((card, idx) => (
            <Entrance key={card.title} delay={90 + idx * 14}>
              <div
                style={{
                  background: theme.colors.surface,
                  border: `1px solid ${theme.colors.borderSubtle}`,
                  borderRadius: 24,
                  padding: "32px 30px",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 18,
                }}
              >
                <div>
                  <span
                    style={{
                      display: "inline-block",
                      padding: "6px 14px",
                      borderRadius: 999,
                      background: theme.colors.bgAlt,
                      color: theme.colors.accent,
                      fontFamily: theme.fonts.body,
                      fontSize: 16,
                      fontWeight: 600,
                      marginBottom: 16,
                    }}
                  >
                    {card.tag}
                  </span>
                  <h3
                    style={{
                      fontFamily: theme.fonts.display,
                      fontSize: 34,
                      fontWeight: 600,
                      color: theme.colors.text,
                      margin: 0,
                    }}
                  >
                    {card.title}
                  </h3>
                  <p
                    style={{
                      marginTop: 12,
                      fontFamily: theme.fonts.body,
                      fontSize: 22,
                      lineHeight: 1.45,
                      color: theme.colors.textDim,
                    }}
                  >
                    {card.sub}
                  </p>
                </div>
              </div>
            </Entrance>
          ))}
        </div>
      </div>

      <CaptionBar
        lines={[
          {
            startSec: 0,
            endSec: 7.0,
            text: "Meet Haunted Inbox, a web app that reveals the red flags hiding in suspicious messages.",
          },
          {
            startSec: 7.0,
            endSec: 14.0,
            text: "Built for Bangladeshi mobile-wallet users, online sellers, and families checking a message.",
          },
          {
            startSec: 14.0,
            endSec: 20.0,
            text: "It reads English, Bangla and Banglish, with no login required.",
          },
        ]}
      />
    </SceneShell>
  );
};
