import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { CaptionBar, Entrance, GhostMark, SceneShell, WordReveal } from "../components/MotionPrimitives";
import { theme } from "../theme";

export const Scene7Closing: React.FC = () => {
  return (
    <SceneShell noExit>
      <Sequence from={4}>
        <Audio src={staticFile("sfx/thump.wav")} volume={0.65} />
      </Sequence>

      <div
        style={{
          height: "100%",
          padding: "70px 120px 130px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 28,
        }}
      >
        <Entrance delay={4}>
          <div
            style={{
              width: 136,
              height: 136,
              borderRadius: 34,
              background: theme.colors.surface,
              border: `2px solid ${theme.colors.primary}`,
              boxShadow: `0 0 60px ${theme.colors.glow}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <GhostMark size={74} color={theme.colors.accent} />
          </div>
        </Entrance>

        <WordReveal
          text="Haunted Inbox"
          delay={16}
          per={5}
          highlightWord="Haunted"
          style={{
            fontFamily: theme.fonts.display,
            fontSize: 88,
            fontWeight: 700,
            lineHeight: 1.05,
            justifyContent: "center",
            color: theme.colors.text,
          }}
        />

        <Entrance delay={40} distance={20}>
          <p
            style={{
              fontFamily: theme.fonts.body,
              fontSize: 30,
              color: theme.colors.textDim,
              margin: 0,
            }}
          >
            Before you reply, pay or share a code, find the ghosts.
          </p>
        </Entrance>

        <Entrance delay={64} distance={20}>
          <div style={{ display: "flex", gap: 22, marginTop: 12 }}>
            <div
              style={{
                padding: "14px 28px",
                borderRadius: 999,
                background: theme.colors.canary,
                color: theme.colors.inkDark,
                fontFamily: theme.fonts.mono,
                fontSize: 21,
                fontWeight: 600,
              }}
            >
              https://haunted-inbox-henna.vercel.app
            </div>
            <div
              style={{
                padding: "14px 28px",
                borderRadius: 999,
                background: theme.colors.surface,
                border: `1px solid ${theme.colors.borderSubtle}`,
                color: theme.colors.text,
                fontFamily: theme.fonts.mono,
                fontSize: 21,
                fontWeight: 500,
              }}
            >
              github.com/mdhabibullahmahmudncs13/Haunted-Inbox
            </div>
          </div>
        </Entrance>
      </div>

      <CaptionBar
        lines={[
          {
            startSec: 0,
            endSec: 10.0,
            text: "Before you reply, pay or share a code, find the ghosts. This is Haunted Inbox. Thank you.",
          },
        ]}
      />
    </SceneShell>
  );
};
