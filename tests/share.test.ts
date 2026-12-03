import { describe, expect, it } from "vitest";
import { getLocalizedFlagMeta } from "../src/data/i18n";
import { SAMPLE_MESSAGES } from "../src/data/samples";
import { scanMessage } from "../src/scanner/score";
import { buildShareCardData, sanitizeExcerptForShare } from "../src/scanner/share";
import type { FlagType } from "../src/scanner/types";

describe("shareable warning card & localization", () => {
  it("omits phone numbers, links, and numeric codes from shareable output", () => {
    const sample = SAMPLE_MESSAGES[0].text;
    const result = scanMessage(sample);
    const card = buildShareCardData(sample, result, "en");

    expect(card.maskedExcerpt).not.toContain("01700000000");
    expect(card.maskedExcerpt).not.toContain("https://wallet-kyc-example.xyz");
    expect(card.shareText).not.toContain("01700000000");
    expect(card.shareText).not.toContain("https://wallet-kyc-example.xyz");
    expect(card.shareText).toContain("[link omitted]");
    expect(card.shareText).toContain("[phone omitted]");
    expect(card.riskTitle).toBe("High Risk");
  });

  it("supports Bangla warning cards and never labels score 0 as safe", () => {
    const cleanText = "Reminder: Never share your OTP with anyone.";
    const result = scanMessage(cleanText);

    const enCard = buildShareCardData(cleanText, result, "en");
    expect(enCard.riskTitle).toBe("No known red flags");
    expect(enCard.riskTitle.toLowerCase()).not.toContain("safe");

    const bnCard = buildShareCardData(cleanText, result, "bn");
    expect(bnCard.riskTitle).toBe("কোনো পরিচিত রেড ফ্ল্যাগ নেই");
    expect(bnCard.riskTitle).not.toContain("নিরাপদ");
  });

  it("strips 4-8 digit codes in sanitizeExcerptForShare", () => {
    const excerpt = sanitizeExcerptForShare("Code 482910 sent from 01800000000 via bit.ly/test");
    expect(excerpt).not.toContain("482910");
    expect(excerpt).not.toContain("01800000000");
    expect(excerpt).not.toContain("bit.ly/test");
  });

  it("provides complete EN and BN metadata for all 6 flag types", () => {
    const types: FlagType[] = [
      "credential_request",
      "suspicious_link",
      "advance_payment",
      "unexpected_reward",
      "urgency_threat",
      "impersonation",
    ];
    for (const type of types) {
      const en = getLocalizedFlagMeta(type, "en");
      const bn = getLocalizedFlagMeta(type, "bn");
      expect(en.label.length).toBeGreaterThan(0);
      expect(en.explanation.length).toBeGreaterThan(0);
      expect(en.advice.length).toBeGreaterThan(0);
      expect(bn.label.length).toBeGreaterThan(0);
      expect(bn.explanation.length).toBeGreaterThan(0);
      expect(bn.advice.length).toBeGreaterThan(0);
    }
  });
});
