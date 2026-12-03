import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { buildTextSegments } from "../src/scanner/ranges";
import { scanMessage } from "../src/scanner/score";

describe("scanMessage — property-based invariants", () => {
  it("never throws on arbitrary Unicode strings and keeps scores & indices within bounds", () => {
    fc.assert(
      fc.property(fc.fullUnicodeString(), (text) => {
        const result = scanMessage(text);

        expect(Number.isInteger(result.score)).toBe(true);
        expect(result.score).toBeGreaterThanOrEqual(0);
        expect(result.score).toBeLessThanOrEqual(100);

        if (result.score === 0) {
          expect(result.level).toBe("no_known_flags");
        } else if (result.score < 60) {
          expect(result.level).toBe("medium");
        } else {
          expect(result.level).toBe("high");
        }

        for (const finding of result.findings) {
          expect(finding.start).toBeGreaterThanOrEqual(0);
          expect(finding.end).toBeLessThanOrEqual(text.length);
          expect(finding.start).toBeLessThan(finding.end);
          expect(text.slice(finding.start, finding.end)).toBe(finding.matchedText);
        }

        const segments = buildTextSegments(text, result.findings);
        expect(segments.map((s) => s.text).join("")).toBe(text);
      }),
      { numRuns: 300 }
    );
  });

  it("preserves invariants when scam phrases are combined with random Bangla/zero-width noise", () => {
    const fragmentArb = fc.constantFrom(
      "never share your OTP",
      "share your OTP now",
      "bKash Customer Care",
      "http://bit.ly/fake-demo",
      "আগে ৫০০ টাকা রেজিস্ট্রেশন ফি পাঠাতে হবে",
      "অ্যাকাউন্ট আজই ব্লক হয়ে যাবে",
      "lottery jitechen",
      "\u200B",
      "\uFEFF",
      "👻",
      "ো"
    );

    fc.assert(
      fc.property(fc.array(fragmentArb, { minLength: 1, maxLength: 10 }), (parts) => {
        const text = parts.join(" ");
        const result = scanMessage(text);

        expect(result.score).toBeGreaterThanOrEqual(0);
        expect(result.score).toBeLessThanOrEqual(100);

        for (const finding of result.findings) {
          expect(finding.start).toBeGreaterThanOrEqual(0);
          expect(finding.end).toBeLessThanOrEqual(text.length);
          expect(finding.start).toBeLessThan(finding.end);
          expect(text.slice(finding.start, finding.end)).toBe(finding.matchedText);
        }
      }),
      { numRuns: 200 }
    );
  });
});
