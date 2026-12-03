import React from "react";
import { Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CaptionBar, Entrance, GhostMark, SceneShell } from "../components/MotionPrimitives";
import { theme } from "../theme";

/**
 * Scene 3 (0:32 - 1:35 = 63s = 1890 frames @ 30fps)
 * 0-450f   (0:32-0:47): Tap Banglish Wallet Alert -> High Risk 100/100 + 5 ghosts
 * 450-900f (0:47-1:02): Zoom/tap OTP ghost (+60 pts) then Link ghost (+35 pts)
 * 900-1260f (1:02-1:14): Next steps + Bangla Prize Offer sample
 * 1260-1590f (1:14-1:25): Negation check ("Never share your OTP") -> 0/100 No known red flags
 * 1590-1890f (1:25-1:35): Masked text + consent box + optional AI summary
 */
export const Scene3LiveDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase =
    frame < 450
      ? "banglish"
      : frame < 900
        ? "inspect"
        : frame < 1260
          ? "bangla"
          : frame < 1590
            ? "negation"
            : "ai";

  // Score counter for Banglish (0 -> 100)
  const banglishScore = Math.round(
    interpolate(
      spring({ frame: frame - 24, fps, config: { damping: 28, stiffness: 65 } }),
      [0, 1],
      [0, 100]
    )
  );

  // Subtle camera zoom when inspecting OTP / Link ghosts
  const inspectZoom =
    phase === "inspect"
      ? interpolate(frame, [450, 485, 875, 900], [1, 1.045, 1.045, 1], {
          easing: theme.ease.inOut,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const activeGhostTab = frame < 680 ? "otp" : "link";

  return (
    <SceneShell>
      {/* Beat SFX cues */}
      <Sequence from={18}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.6} />
      </Sequence>
      <Sequence from={36}>
        <Audio src={staticFile("sfx/thump.wav")} volume={0.65} />
      </Sequence>
      <Sequence from={450}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.6} />
      </Sequence>
      <Sequence from={678}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.6} />
      </Sequence>
      <Sequence from={900}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={1260}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={1590}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={1700}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.6} />
      </Sequence>

      <div
        style={{
          height: "100%",
          padding: "56px 100px 128px",
          display: "flex",
          flexDirection: "column",
          gap: 22,
          transform: `scale(${inspectZoom})`,
          transformOrigin: "50% 45%",
        }}
      >
        {/* Top live app bar mockup */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: theme.colors.surfaceLight,
            borderRadius: 20,
            padding: "16px 28px",
            border: `1px solid ${theme.colors.borderLight}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: theme.colors.canary,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <GhostMark size={22} color={theme.colors.inkDark} breathe={false} />
            </span>
            <span
              style={{
                fontFamily: theme.fonts.display,
                fontSize: 24,
                fontWeight: 600,
                color: theme.colors.inkDark,
              }}
            >
              Haunted Inbox
            </span>
          </div>

          {/* Sample pills */}
          <div style={{ display: "flex", gap: 12 }}>
            {[
              { id: "banglish", label: "Banglish Wallet Alert" },
              { id: "bangla", label: "Bangla Prize Offer" },
              { id: "negation", label: "Safe Warning Check" },
              { id: "ai", label: "Optional AI" },
            ].map((tab) => {
              const selected =
                (phase === "banglish" || phase === "inspect") && tab.id === "banglish"
                  ? true
                  : phase === tab.id;
              return (
                <div
                  key={tab.id}
                  style={{
                    padding: "10px 20px",
                    borderRadius: 999,
                    background: selected ? theme.colors.inkDark : theme.colors.surfaceSoft,
                    color: selected ? theme.colors.surfaceLight : theme.colors.inkSlate,
                    fontFamily: theme.fonts.body,
                    fontSize: 17,
                    fontWeight: 600,
                  }}
                >
                  {tab.label}
                </div>
              );
            })}
          </div>
        </div>

        {/* Main interactive demo viewport */}
        {(phase === "banglish" || phase === "inspect") && (
          <div style={{ display: "flex", flexDirection: "column", gap: 22, flex: 1 }}>
            {/* Risk banner */}
            <div
              style={{
                background: "#FEF1F2",
                border: "2px solid #D92D47",
                borderRadius: 20,
                padding: "22px 30px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <span
                    style={{
                      fontFamily: theme.fonts.display,
                      fontSize: 34,
                      fontWeight: 700,
                      color: theme.colors.inkDark,
                    }}
                  >
                    High Risk
                  </span>
                  <span
                    style={{
                      padding: "6px 18px",
                      borderRadius: 999,
                      background: "#D92D47",
                      color: "#FFFFFF",
                      fontFamily: theme.fonts.body,
                      fontSize: 20,
                      fontWeight: 600,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    Score {banglishScore}/100
                  </span>
                </div>
                <p
                  style={{
                    margin: "8px 0 0",
                    fontFamily: theme.fonts.body,
                    fontSize: 20,
                    color: theme.colors.inkSlate,
                  }}
                >
                  5 ghosts revealed • Never treat unexpected alerts as safe
                </p>
              </div>
            </div>

            {/* Whiteboard + Inspector */}
            <div style={{ display: "grid", gridTemplateColumns: "1.45fr 1fr", gap: 24, alignItems: "stretch" }}>
              <div
                style={{
                  background: theme.colors.surfaceLight,
                  borderRadius: 22,
                  padding: "28px 32px",
                  border: `1px solid ${theme.colors.borderLight}`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 20,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: theme.fonts.body,
                      fontSize: 18,
                      fontWeight: 600,
                      color: theme.colors.inkSlate,
                      marginBottom: 18,
                    }}
                  >
                    Inspected Message Board (5 ghosts found)
                  </div>

                  <div
                    style={{
                      background: theme.colors.surfaceSoft,
                      border: `1px solid ${theme.colors.borderLight}`,
                      borderRadius: 14,
                      padding: "26px 28px",
                      fontFamily: theme.fonts.mono,
                      fontSize: 24,
                      lineHeight: 1.85,
                      color: theme.colors.inkDark,
                    }}
                  >
                    <HighlightChip color="#DCF7F3" border="#2DD4BF">
                      Mobile Wallet Customer Care
                    </HighlightChip>
                    : Apnar account{" "}
                    <HighlightChip color="#FFF0E2" border="#FF7F5C">
                      ajkei block hoye jabe
                    </HighlightChip>
                    ! Verify korte ekhoni{" "}
                    <HighlightChip
                      color="#F1EFFF"
                      border="#4262FF"
                      active={phase === "inspect" && activeGhostTab === "link"}
                    >
                      https://wallet-kyc-example.xyz
                    </HighlightChip>{" "}
                    e login korun ebong apnar{" "}
                    <HighlightChip
                      color="#FFE5F1"
                      border="#FF7AB8"
                      active={phase === "inspect" && activeGhostTab === "otp"}
                    >
                      4-digit PIN ar OTP pathan
                    </HighlightChip>
                    . Helpline: 01700000000
                  </div>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {[
                    "OTP / PIN Request (+60)",
                    "Suspicious Link (+35)",
                    "Urgency / Threat (+20)",
                    "Impersonation (+15)",
                  ].map((pill) => (
                    <span
                      key={pill}
                      style={{
                        padding: "7px 14px",
                        borderRadius: 999,
                        background: theme.colors.surfaceSoft,
                        border: `1px solid ${theme.colors.borderLight}`,
                        fontFamily: theme.fonts.body,
                        fontSize: 15,
                        fontWeight: 600,
                        color: theme.colors.inkDark,
                      }}
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Inspector panel */}
              <div
                style={{
                  background: "#F1EFFF",
                  border: "2px solid #4262FF",
                  borderRadius: 22,
                  padding: "28px 30px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 16,
                    }}
                  >
                    <span
                      style={{
                        padding: "6px 16px",
                        borderRadius: 999,
                        background: "#FFFFFF",
                        color: "#4262FF",
                        fontFamily: theme.fonts.body,
                        fontSize: 16,
                        fontWeight: 600,
                      }}
                    >
                      {activeGhostTab === "otp"
                        ? "The PIN-Snatcher Ghost"
                        : "The Phantom Link"}
                    </span>
                    <span
                      style={{
                        padding: "6px 16px",
                        borderRadius: 999,
                        background: theme.colors.canary,
                        color: theme.colors.inkDark,
                        fontFamily: theme.fonts.body,
                        fontSize: 17,
                        fontWeight: 700,
                      }}
                    >
                      {activeGhostTab === "otp" ? "+60 pts" : "+35 pts"}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: theme.fonts.display,
                      fontSize: 32,
                      fontWeight: 700,
                      color: theme.colors.inkDark,
                      margin: "0 0 14px",
                    }}
                  >
                    {activeGhostTab === "otp" ? "OTP / PIN Request" : "Suspicious Link"}
                  </h3>

                  <p
                    style={{
                      fontFamily: theme.fonts.body,
                      fontSize: 22,
                      lineHeight: 1.5,
                      color: theme.colors.inkSlate,
                    }}
                  >
                    {activeGhostTab === "otp"
                      ? "Real mobile wallets never ask you to share or reply with your secret OTP or PIN."
                      : "Look-alike .xyz domain parsed strictly as plain text—we never open or linkify submitted URLs."}
                  </p>
                </div>

                <div
                  style={{
                    background: "#FFFFFF",
                    borderRadius: 14,
                    padding: "16px 20px",
                    fontFamily: theme.fonts.body,
                    fontSize: 18,
                    fontWeight: 600,
                    color: theme.colors.inkDark,
                  }}
                >
                  Every point is transparent—no black-box score.
                </div>
              </div>
            </div>
          </div>
        )}

        {phase === "bangla" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 26, alignItems: "start" }}>
            <Entrance delay={904}>
              <div
                style={{
                  background: theme.colors.surfaceLight,
                  borderRadius: 22,
                  padding: "30px",
                  height: "100%",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    padding: "6px 14px",
                    borderRadius: 999,
                    background: "#109457",
                    color: "#FFFFFF",
                    fontFamily: theme.fonts.body,
                    fontSize: 16,
                    fontWeight: 600,
                    marginBottom: 14,
                  }}
                >
                  What to do next
                </span>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: 24,
                    fontFamily: theme.fonts.body,
                    fontSize: 22,
                    lineHeight: 1.65,
                    color: theme.colors.inkDark,
                  }}
                >
                  <li>Never reply with your OTP, PIN, or password.</li>
                  <li>Do not tap unknown links—open the official app yourself.</li>
                  <li>Never send an advance fee to unlock a prize or parcel.</li>
                </ul>
              </div>
            </Entrance>

            <Entrance delay={980}>
              <div
                style={{
                  background: theme.colors.surfaceLight,
                  borderRadius: 22,
                  padding: "30px",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontFamily: theme.fonts.display,
                      fontSize: 26,
                      fontWeight: 600,
                      color: theme.colors.inkDark,
                    }}
                  >
                    Bangla Prize Offer
                  </span>
                  <span
                    style={{
                      padding: "6px 16px",
                      borderRadius: 999,
                      background: "#D92D47",
                      color: "#FFFFFF",
                      fontFamily: theme.fonts.body,
                      fontSize: 17,
                      fontWeight: 600,
                    }}
                  >
                    High Risk • 100/100
                  </span>
                </div>

                <div
                  style={{
                    background: theme.colors.surfaceSoft,
                    borderRadius: 14,
                    padding: "24px",
                    fontFamily: theme.fonts.mono,
                    fontSize: 24,
                    lineHeight: 1.9,
                    color: theme.colors.inkDark,
                  }}
                >
                  <HighlightChip color="#FFF6CC" border="#F2BE16">
                    অভিনন্দন!
                  </HighlightChip>{" "}
                  <HighlightChip color="#DCF7F3" border="#2DD4BF">
                    Mobile Wallet Head Office থেকে
                  </HighlightChip>{" "}
                  আপনি{" "}
                  <HighlightChip color="#FFF6CC" border="#F2BE16">
                    ২ লাখ টাকা জিতেছেন
                  </HighlightChip>
                  ।{" "}
                  <HighlightChip color="#FFE7DF" border="#FF7F5C">
                    আগে ৫০০ টাকা রেজিস্ট্রেশন ফি পাঠাতে হবে
                  </HighlightChip>{" "}
                  এবং{" "}
                  <HighlightChip color="#FFE5F1" border="#FF7AB8">
                    আপনার পিন নম্বর দিন
                  </HighlightChip>
                  ।
                </div>
              </div>
            </Entrance>
          </div>
        )}

        {phase === "negation" && (
          <Entrance delay={1264}>
            <div
              style={{
                background: theme.colors.surfaceLight,
                borderRadius: 24,
                padding: "42px 48px",
                display: "flex",
                flexDirection: "column",
                gap: 28,
              }}
            >
              <div
                style={{
                  background: theme.colors.surfaceSoft,
                  border: `1px solid ${theme.colors.borderLight}`,
                  borderRadius: 14,
                  padding: "24px 28px",
                  fontFamily: theme.fonts.mono,
                  fontSize: 30,
                  color: theme.colors.inkDark,
                }}
              >
                &ldquo;Never share your OTP with anyone.&rdquo;
              </div>

              <div
                style={{
                  background: "#DCF7F3",
                  border: "2px solid #2DD4BF",
                  borderRadius: 18,
                  padding: "28px 34px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <h3
                    style={{
                      fontFamily: theme.fonts.display,
                      fontSize: 36,
                      fontWeight: 700,
                      color: theme.colors.inkDark,
                      margin: 0,
                    }}
                  >
                    No known red flags (Score 0/100)
                  </h3>
                  <p
                    style={{
                      margin: "10px 0 0",
                      fontFamily: theme.fonts.body,
                      fontSize: 22,
                      color: "#0F574F",
                    }}
                  >
                    Negation-aware rules ignore genuine safety warnings—and never label any message &ldquo;safe&rdquo;.
                  </p>
                </div>
              </div>
            </div>
          </Entrance>
        )}

        {phase === "ai" && (
          <Entrance delay={1594}>
            <div
              style={{
                background: theme.colors.surfaceLight,
                borderRadius: 24,
                padding: "36px 42px",
                display: "flex",
                flexDirection: "column",
                gap: 22,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontFamily: theme.fonts.display,
                    fontSize: 30,
                    fontWeight: 700,
                    color: theme.colors.inkDark,
                  }}
                >
                  Optional AI Summary • Masked &amp; Consent-Only
                </span>
                <span
                  style={{
                    padding: "8px 18px",
                    borderRadius: 999,
                    background: "#FFF8D6",
                    color: "#5C4800",
                    fontFamily: theme.fonts.body,
                    fontSize: 17,
                    fontWeight: 600,
                  }}
                >
                  Nothing sent without consent
                </span>
              </div>

              <div
                style={{
                  background: theme.colors.surfaceSoft,
                  borderRadius: 14,
                  padding: "20px 24px",
                  fontFamily: theme.fonts.mono,
                  fontSize: 21,
                  lineHeight: 1.65,
                  color: theme.colors.inkDark,
                }}
              >
                Mobile Wallet Customer Care: Apnar account ajkei block hoye jabe! Verify korte
                ekhoni{" "}
                <strong style={{ color: "#4262FF" }}>[REDACTED_LINK]</strong> e login korun ebong
                apnar <strong style={{ color: "#4262FF" }}>[REDACTED_CODE]</strong>-digit PIN ar
                OTP pathan. Helpline:{" "}
                <strong style={{ color: "#4262FF" }}>[REDACTED_PHONE]</strong>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 6,
                    background: frame >= 1695 ? "#4262FF" : "#FFFFFF",
                    border: "2px solid #4262FF",
                    color: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 18,
                    fontWeight: 700,
                  }}
                >
                  {frame >= 1695 ? "✓" : ""}
                </div>
                <span
                  style={{
                    fontFamily: theme.fonts.body,
                    fontSize: 20,
                    fontWeight: 500,
                    color: theme.colors.inkDark,
                  }}
                >
                  I checked the masked text above and want to send it to /api/explain
                </span>
              </div>

              {frame >= 1720 && (
                <Entrance delay={1722} distance={16}>
                  <div
                    style={{
                      background: "#F1EFFF",
                      border: "2px solid #4262FF",
                      borderRadius: 16,
                      padding: "18px 24px",
                      fontFamily: theme.fonts.body,
                      fontSize: 20,
                      lineHeight: 1.5,
                      color: theme.colors.inkDark,
                    }}
                  >
                    AI Summary: Combines fake support urgency with a credential trap—verify only
                    inside your official app.
                  </div>
                </Entrance>
              )}
            </div>
          </Entrance>
        )}
      </div>

      <CaptionBar
        lines={[
          {
            startSec: 0,
            endSec: 15.0,
            text: "Your account will be blocked today. Log in at this link and send your PIN and OTP.",
          },
          {
            startSec: 15.0,
            endSec: 30.0,
            text: "Tap a ghost to see the trap: 60 pts for OTP, 35 pts for the link we never open.",
          },
          {
            startSec: 30.0,
            endSec: 42.0,
            text: "Clear next steps follow—and it catches Bangla prize, fee, and PIN scams too.",
          },
          {
            startSec: 42.0,
            endSec: 53.0,
            text: "Genuine warnings like 'Never share your OTP' raise no flag—never called 'safe'.",
          },
          {
            startSec: 53.0,
            endSec: 63.0,
            text: "AI is optional: you review the masked text first, and nothing leaves without consent.",
          },
        ]}
      />
    </SceneShell>
  );
};

const HighlightChip: React.FC<{
  color: string;
  border: string;
  active?: boolean;
  children: React.ReactNode;
}> = ({ color, border, active = false, children }) => (
  <span
    style={{
      display: "inline-block",
      padding: "2px 10px",
      borderRadius: 8,
      background: color,
      border: active ? `3px solid #4262FF` : `1.5px solid ${border}`,
      boxShadow: active ? `0 0 0 4px rgba(66,98,255,0.22)` : undefined,
      margin: "0 2px",
    }}
  >
    {children}
  </span>
);
