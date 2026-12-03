import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { CaptionBar, Entrance, SceneShell, WordReveal } from "../components/MotionPrimitives";
import { theme } from "../theme";

const PILLARS = [
  {
    num: "01",
    title: "Understand why",
    body: "Understand why a message is risky within 30 seconds—not just a generic warning.",
  },
  {
    num: "02",
    title: "Private by design",
    body: "Zero accounts, zero message storage, and unclickable link parsing by default.",
  },
  {
    num: "03",
    title: "Know what to do",
    body: "Walk away with a clear, practical lesson you can apply to the very next scam.",
  },
];

export const Scene5Impact: React.FC = () => {
  return (
    <SceneShell>
      <Sequence from={16}>
        <Audio src={staticFile("sfx/thump.wav")} volume={0.6} />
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
          text="From panic to clarity in 30 seconds"
          delay={6}
          per={4}
          highlightWord="clarity"
          style={{
            fontFamily: theme.fonts.display,
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.08,
            color: theme.colors.text,
          }}
        />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
          {PILLARS.map((item, i) => (
            <Entrance key={item.num} delay={40 + i * 16}>
              <div
                style={{
                  background: theme.colors.surface,
                  border: `1px solid ${theme.colors.borderSubtle}`,
                  borderRadius: 26,
                  padding: "38px 32px",
                  height: "100%",
                }}
              >
                <div
                  style={{
                    fontFamily: theme.fonts.mono,
                    fontSize: 22,
                    fontWeight: 600,
                    color: theme.colors.accent,
                    marginBottom: 16,
                  }}
                >
                  {item.num}
                </div>
                <h3
                  style={{
                    fontFamily: theme.fonts.display,
                    fontSize: 38,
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
                    fontSize: 23,
                    lineHeight: 1.5,
                    color: theme.colors.textDim,
                  }}
                >
                  {item.body}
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
            endSec: 10.0,
            text: "Understand why a message is risky within thirty seconds.",
          },
          {
            startSec: 10.0,
            endSec: 20.0,
            text: "Not just a warning, but a lesson you can reuse—without ever storing your message.",
          },
        ]}
      />
    </SceneShell>
  );
};
