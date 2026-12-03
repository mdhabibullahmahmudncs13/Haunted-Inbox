import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { CaptionBar, Entrance, SceneShell, WordReveal } from "../components/MotionPrimitives";
import { theme } from "../theme";

const ROADMAP = [
  {
    title: "Bangla Interface",
    desc: "Full Bangla labels, ghost explanations, and next-step guidance.",
  },
  {
    title: "Shareable Warning Cards",
    desc: "Export or copy scam alerts that automatically hide phone numbers and links.",
  },
  {
    title: "Sharper Detection Rules",
    desc: "Expanded test corpus covering more real-world scam patterns and edge cases.",
  },
];

export const Scene6Roadmap: React.FC = () => {
  return (
    <SceneShell>
      <Sequence from={10}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.5} />
      </Sequence>

      <div
        style={{
          height: "100%",
          padding: "60px 110px 135px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 58,
        }}
      >
        <WordReveal
          text="What comes next"
          delay={6}
          per={4}
          highlightWord="next"
          style={{
            fontFamily: theme.fonts.display,
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.08,
            color: theme.colors.text,
          }}
        />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
          {ROADMAP.map((item, idx) => (
            <Entrance key={item.title} delay={36 + idx * 14}>
              <div
                style={{
                  background: theme.colors.surface,
                  border: `1px solid ${theme.colors.borderSubtle}`,
                  borderRadius: 26,
                  padding: "36px 30px",
                  height: "100%",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    padding: "6px 16px",
                    borderRadius: 999,
                    background: theme.colors.canary,
                    color: theme.colors.inkDark,
                    fontFamily: theme.fonts.body,
                    fontSize: 16,
                    fontWeight: 700,
                    marginBottom: 18,
                  }}
                >
                  Coming next
                </span>
                <h3
                  style={{
                    fontFamily: theme.fonts.display,
                    fontSize: 34,
                    fontWeight: 700,
                    color: theme.colors.text,
                    margin: "0 0 14px",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontFamily: theme.fonts.body,
                    fontSize: 22,
                    lineHeight: 1.5,
                    color: theme.colors.textDim,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            </Entrance>
          ))}
        </div>
      </div>

      <CaptionBar
        lines={[
          {
            startSec: 0,
            endSec: 15.0,
            text: "Coming next: Bangla interface, shareable warning cards hiding numbers & links, and sharper rules.",
          },
        ]}
      />
    </SceneShell>
  );
};
