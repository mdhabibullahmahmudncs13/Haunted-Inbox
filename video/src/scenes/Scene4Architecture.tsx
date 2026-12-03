import React from "react";
import { Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CaptionBar, Entrance, SceneShell, WordReveal } from "../components/MotionPrimitives";
import { theme } from "../theme";

const MAIN_NODES = [
  { label: "Message", sub: "EN / বাংলা / Banglish" },
  { label: "Normalizer", sub: "NFC + Digits + ZW" },
  { label: "6 Rules", sub: "Pure TypeScript" },
  { label: "Scorer", sub: "0–100 Capped" },
  { label: "Ghosts & Steps", sub: "Safe Plain Text" },
];

const KIRO_FILES = [
  ".kiro/specs/haunted-inbox/requirements.md",
  ".kiro/specs/haunted-inbox/design.md",
  ".kiro/specs/haunted-inbox/tasks.md",
  ".kiro/steering/safety-and-privacy.md",
  ".kiro/steering/scanner-architecture.md",
  ".kiro/hooks/scanner-test-on-save.kiro.hook",
];

export const Scene4Architecture: React.FC = () => {
  const frame = useCurrentFrame();
  const showKiro = frame >= 540;

  return (
    <SceneShell>
      <Sequence from={0}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={540}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={690}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.55} />
      </Sequence>

      <div
        style={{
          height: "100%",
          padding: "56px 100px 130px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 54,
        }}
      >
        <div>
          <Entrance delay={4}>
            <span
              style={{
                display: "inline-block",
                padding: "8px 18px",
                borderRadius: 999,
                background: theme.colors.surface,
                border: `1px solid ${theme.colors.borderSubtle}`,
                color: theme.colors.accent,
                fontFamily: theme.fonts.body,
                fontSize: 18,
                fontWeight: 600,
                marginBottom: 18,
              }}
            >
              React • TypeScript • Vite • Tailwind • Vercel Serverless
            </span>
          </Entrance>

          <WordReveal
            text={showKiro ? "Built with Kiro & Property Tests" : "Client-First Architecture"}
            delay={showKiro ? 544 : 10}
            per={4}
            highlightWord={showKiro ? "Kiro" : "Client-First"}
            style={{
              fontFamily: theme.fonts.display,
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.08,
              color: theme.colors.text,
            }}
          />
        </div>

        {!showKiro ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            {/* Main flow */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
              {MAIN_NODES.map((node, i) => (
                <React.Fragment key={node.label}>
                  <Entrance delay={26 + i * 10} style={{ flex: 1 }}>
                    <div
                      style={{
                        background: theme.colors.surface,
                        border: `1px solid ${i === 2 ? theme.colors.primary : theme.colors.borderSubtle}`,
                        boxShadow: i === 2 ? `0 0 40px ${theme.colors.glow}` : undefined,
                        borderRadius: 20,
                        padding: "28px 20px",
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: theme.fonts.display,
                          fontSize: 28,
                          fontWeight: 700,
                          color: theme.colors.text,
                        }}
                      >
                        {node.label}
                      </div>
                      <div
                        style={{
                          marginTop: 8,
                          fontFamily: theme.fonts.body,
                          fontSize: 18,
                          color: theme.colors.accent,
                        }}
                      >
                        {node.sub}
                      </div>
                    </div>
                  </Entrance>
                  {i < MAIN_NODES.length - 1 && (
                    <span
                      style={{
                        fontFamily: theme.fonts.mono,
                        fontSize: 32,
                        color: theme.colors.accent,
                      }}
                    >
                      →
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Dotted optional AI branch */}
            <Entrance delay={120}>
              <div
                style={{
                  border: `2px dashed ${theme.colors.accent}`,
                  borderRadius: 22,
                  padding: "26px 34px",
                  background: "rgba(34, 211, 238, 0.06)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 20,
                }}
              >
                <span
                  style={{
                    fontFamily: theme.fonts.body,
                    fontSize: 20,
                    fontWeight: 600,
                    color: theme.colors.accent,
                  }}
                >
                  Optional AI Branch:
                </span>
                {["Masker", "Consent Gate", "api/explain.ts (Private Key)", "OpenRouter AI"].map(
                  (step, idx, arr) => (
                    <React.Fragment key={step}>
                      <span
                        style={{
                          padding: "10px 20px",
                          borderRadius: 999,
                          background: theme.colors.surface,
                          border: `1px solid ${theme.colors.borderSubtle}`,
                          fontFamily: theme.fonts.mono,
                          fontSize: 19,
                          color: theme.colors.text,
                        }}
                      >
                        {step}
                      </span>
                      {idx < arr.length - 1 && (
                        <span style={{ color: theme.colors.textDim, fontSize: 24 }}>⇢</span>
                      )}
                    </React.Fragment>
                  )
                )}
              </div>
            </Entrance>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }}>
            <Entrance delay={560}>
              <div
                style={{
                  background: theme.colors.surface,
                  border: `1px solid ${theme.colors.borderSubtle}`,
                  borderRadius: 22,
                  padding: "30px 32px",
                }}
              >
                <div
                  style={{
                    fontFamily: theme.fonts.display,
                    fontSize: 26,
                    fontWeight: 700,
                    color: theme.colors.accent,
                    marginBottom: 18,
                  }}
                >
                  /.kiro Repository Evidence
                </div>
                {KIRO_FILES.map((file, idx) => (
                  <Entrance key={file} delay={575 + idx * 8} distance={14}>
                    <div
                      style={{
                        fontFamily: theme.fonts.mono,
                        fontSize: 19,
                        color: theme.colors.text,
                        padding: "10px 14px",
                        borderRadius: 10,
                        background: theme.colors.bgAlt,
                        marginBottom: 10,
                      }}
                    >
                      {file}
                    </div>
                  </Entrance>
                ))}
              </div>
            </Entrance>

            <Entrance delay={620}>
              <div
                style={{
                  background: "#0B0D14",
                  border: `1px solid ${theme.colors.neutralSafe}`,
                  borderRadius: 22,
                  padding: "30px 32px",
                  fontFamily: theme.fonts.mono,
                  fontSize: 20,
                  lineHeight: 1.75,
                  color: theme.colors.text,
                }}
              >
                <div style={{ color: theme.colors.textDim }}>$ npm test</div>
                <div style={{ color: theme.colors.neutralSafe, marginTop: 12 }}>
                  ✓ tests/scanner.test.ts (12)
                </div>
                <div style={{ color: theme.colors.neutralSafe }}>
                  ✓ tests/scanner.prop.test.ts (2 fast-check suites)
                </div>
                <div style={{ color: theme.colors.neutralSafe }}>
                  ✓ tests/explainApi.test.ts (7)
                </div>
                <div style={{ color: theme.colors.neutralSafe }}>
                  ✓ tests/share.test.ts (4)
                </div>
                <div style={{ marginTop: 18, color: theme.colors.accent, fontWeight: 600 }}>
                  25 passed • 0 &lt;= start &lt; end &lt;= length • score 0–100
                </div>
              </div>
            </Entrance>
          </div>
        )}
      </div>

      <CaptionBar
        lines={[
          {
            startSec: 0,
            endSec: 18.0,
            text: "Pure TypeScript in the browser normalizes Bangla digits & hidden chars, runs 6 rules, and scores 0–100.",
          },
          {
            startSec: 18.0,
            endSec: 35.0,
            text: "Built with Kiro specs, steering files, a test-on-save hook, Vitest, and fast-check property tests.",
          },
        ]}
      />
    </SceneShell>
  );
};
