import { getLocalizedFlagMeta, UI_COPY, type UiLang } from "../data/i18n";
import { maskMessage } from "./mask";
import type { FlagType, ScanResult } from "./types";

export interface ShareCardData {
  riskTitle: string;
  scoreText: string;
  flagLabels: string[];
  maskedExcerpt: string;
  topAdvice: string;
  shareText: string;
}

/**
 * Strips phone numbers, numeric codes, and links completely for safe sharing.
 */
export function sanitizeExcerptForShare(rawText: string, maxChars = 220): string {
  const masked = maskMessage(rawText)
    .replace(/\[REDACTED_PHONE\]/g, "[phone omitted]")
    .replace(/\[REDACTED_LINK\]/g, "[link omitted]")
    .replace(/\[REDACTED_CODE\]/g, "[code omitted]")
    .replace(/\s+/g, " ")
    .trim();

  if (masked.length <= maxChars) return masked;
  return `${masked.slice(0, maxChars - 1).trimEnd()}…`;
}

export function buildShareCardData(
  scannedText: string,
  result: ScanResult,
  lang: UiLang
): ShareCardData {
  const copy = UI_COPY[lang];
  const riskTitle =
    result.level === "high"
      ? copy.riskHighTitle
      : result.level === "medium"
        ? copy.riskMedTitle
        : copy.riskNoneTitle;
  const scoreText = `${copy.scoreLabel} ${result.score}/100`;

  const uniqueTypes: FlagType[] = Array.from(new Set(result.findings.map((f) => f.type)));
  const flagLabels = uniqueTypes.map((type) => getLocalizedFlagMeta(type, lang).label);
  const maskedExcerpt = sanitizeExcerptForShare(scannedText);

  const topAdvice =
    uniqueTypes.length > 0
      ? getLocalizedFlagMeta(uniqueTypes[0], lang).advice
      : copy.defaultSteps[0];

  const lines = [
    `[Haunted Inbox Warning Card]`,
    `${riskTitle} (${scoreText})`,
    flagLabels.length > 0
      ? `${copy.shareFlagsLabel}: ${flagLabels.join(", ")}`
      : copy.shareNoFlagsLabel,
    `${copy.shareExcerptLabel}: "${maskedExcerpt}"`,
    `${copy.actionPlanBadge}: ${topAdvice}`,
  ];

  return {
    riskTitle,
    scoreText,
    flagLabels,
    maskedExcerpt,
    topAdvice,
    shareText: lines.join("\n"),
  };
}
