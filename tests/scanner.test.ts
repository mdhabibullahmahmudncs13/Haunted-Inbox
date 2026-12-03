import { describe, expect, it } from "vitest";
import { SAMPLE_MESSAGES } from "../src/data/samples";
import { maskMessage } from "../src/scanner/mask";
import { normalizeText } from "../src/scanner/normalize";
import { buildTextSegments } from "../src/scanner/ranges";
import { scanMessage } from "../src/scanner/score";

describe("normalizeText", () => {
  it("maps Bangla digits, ASCII uppercase, and zero-width chars back to original indices", () => {
    const original = "০১২৩ O\u200BTP";
    const norm = normalizeText(original);
    expect(norm.normalized).toBe("0123 otp");

    // "otp" starts at norm index 5..8 -> original "O\u200BTP" (indices 5..9)
    const start = norm.normToOrigStart[5];
    const end = norm.normToOrigEnd[7];
    expect(original.slice(start, end)).toBe("O\u200BTP");
  });
});

describe("scanMessage — built-in made-up samples", () => {
  it("flags all 3 made-up scam samples as high risk", () => {
    for (const sample of SAMPLE_MESSAGES) {
      const result = scanMessage(sample.text);
      expect(result.level).toBe("high");
      expect(result.score).toBeGreaterThanOrEqual(60);
      expect(result.findings.length).toBeGreaterThan(0);
      for (const f of result.findings) {
        expect(f.start).toBeGreaterThanOrEqual(0);
        expect(f.end).toBeLessThanOrEqual(sample.text.length);
        expect(f.start).toBeLessThan(f.end);
        expect(sample.text.slice(f.start, f.end)).toBe(f.matchedText);
      }
    }
  });

  it("detects expected flags on Banglish wallet sample", () => {
    const result = scanMessage(SAMPLE_MESSAGES[0].text);
    const types = new Set(result.findings.map((f) => f.type));
    expect(types.has("impersonation")).toBe(true);
    expect(types.has("urgency_threat")).toBe(true);
    expect(types.has("suspicious_link")).toBe(true);
    expect(types.has("credential_request")).toBe(true);
    expect(result.score).toBe(100); // 15 + 20 + 35 + 60 = 130 capped at 100
  });

  it("detects expected flags on Bangla prize sample", () => {
    const result = scanMessage(SAMPLE_MESSAGES[1].text);
    const types = new Set(result.findings.map((f) => f.type));
    expect(types.has("impersonation")).toBe(true);
    expect(types.has("unexpected_reward")).toBe(true);
    expect(types.has("advance_payment")).toBe(true);
    expect(types.has("credential_request")).toBe(true);
  });

  it("detects expected flags on English courier sample", () => {
    const result = scanMessage(SAMPLE_MESSAGES[2].text);
    const types = new Set(result.findings.map((f) => f.type));
    expect(types.has("impersonation")).toBe(true);
    expect(types.has("advance_payment")).toBe(true);
    expect(types.has("urgency_threat")).toBe(true);
    expect(types.has("suspicious_link")).toBe(true);
  });
});

describe("scanMessage — negation & legitimate messages", () => {
  it("does NOT trigger credential_request on English safety warnings", () => {
    const msgs = [
      "Reminder: Never share your OTP or PIN with anyone.",
      "Do not give your password or verification code to callers.",
      "Our staff will never ask for your PIN.",
    ];
    for (const msg of msgs) {
      const result = scanMessage(msg);
      expect(result.findings.some((f) => f.type === "credential_request")).toBe(false);
      expect(result.level).toBe("no_known_flags");
      expect(result.score).toBe(0);
    }
  });

  it("does NOT trigger credential_request on Bangla and Banglish safety warnings", () => {
    const msgs = [
      "সতর্কতা: কাউকে আপনার ওটিপি বা পিন দেবেন না। আমাদের কর্মীরা কখনো আপনার পিন চাইবে না।",
      "Sotorkota: Kakhono apnar OTP ba PIN kauke diben na.",
    ];
    for (const msg of msgs) {
      const result = scanMessage(msg);
      expect(result.findings.some((f) => f.type === "credential_request")).toBe(false);
      expect(result.score).toBe(0);
    }
  });

  it("still flags credential_request if a scam asks for OTP in one sentence and adds a fake warning in another", () => {
    const tricky =
      "Reply with your OTP to unlock your account. Note: never share your OTP with strangers.";
    const result = scanMessage(tricky);
    expect(result.findings.some((f) => f.type === "credential_request")).toBe(true);
    expect(result.level).toBe("high");
  });

  it("does not flag official HTTPS wallet URLs or benign receipts", () => {
    const benign =
      "You received Tk 500 from Tariq. Check your transaction history inside the official app or visit https://www.bkash.com for help.";
    const result = scanMessage(benign);
    expect(result.score).toBe(0);
    expect(result.level).toBe("no_known_flags");
  });

  it("detects obfuscated zero-width OTP requests and punycode/IP links", () => {
    const obfuscated = "Please send your O\u200BTP via http://192.168.1.50/verify or xn--bkas-12a.com";
    const result = scanMessage(obfuscated);
    const types = new Set(result.findings.map((f) => f.type));
    expect(types.has("credential_request")).toBe(true);
    expect(types.has("suspicious_link")).toBe(true);
    expect(result.level).toBe("high");
  });
});

describe("maskMessage & buildTextSegments", () => {
  it("masks links, phone numbers, and 4-8 digit codes", () => {
    const masked = maskMessage(
      "Call 01700000000 or visit https://example.xyz with OTP 482910"
    );
    expect(masked).not.toContain("01700000000");
    expect(masked).not.toContain("https://example.xyz");
    expect(masked).not.toContain("482910");
    expect(masked).toContain("[REDACTED_LINK]");
    expect(masked).toContain("[REDACTED_PHONE]");
    expect(masked).toContain("[REDACTED_CODE]");
  });

  it("reconstructs exact original text across overlapping segments", () => {
    const text = SAMPLE_MESSAGES[0].text;
    const result = scanMessage(text);
    const segments = buildTextSegments(text, result.findings);
    expect(segments.map((s) => s.text).join("")).toBe(text);
  });
});
