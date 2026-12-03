import { FLAG_META } from "../data/flags";
import { normalizeText } from "./normalize";
import { detectAdvancePayment } from "./rules/advancePayment";
import { detectCredentialRequest } from "./rules/credentialRequest";
import { detectImpersonation } from "./rules/impersonation";
import { detectSuspiciousLink } from "./rules/suspiciousLink";
import { detectUnexpectedReward } from "./rules/unexpectedReward";
import { detectUrgencyThreat } from "./rules/urgencyThreat";
import type { Finding, FlagType, RiskLevel, RuleFn, ScanResult } from "./types";

const RULES: RuleFn[] = [
  detectCredentialRequest,
  detectSuspiciousLink,
  detectAdvancePayment,
  detectUnexpectedReward,
  detectUrgencyThreat,
  detectImpersonation,
];

export function computeScoreAndLevel(findings: Finding[]): {
  score: number;
  level: RiskLevel;
} {
  const seenTypes = new Set<FlagType>();
  let total = 0;

  for (const finding of findings) {
    if (!seenTypes.has(finding.type)) {
      seenTypes.add(finding.type);
      total += FLAG_META[finding.type].points;
    }
  }

  const score = Math.min(100, Math.max(0, total));
  let level: RiskLevel = "no_known_flags";
  if (score >= 60) {
    level = "high";
  } else if (score >= 1) {
    level = "medium";
  }

  return { score, level };
}

export function scanMessage(text: string): ScanResult {
  if (!text) {
    return { findings: [], score: 0, level: "no_known_flags" };
  }

  const ctx = normalizeText(text);
  const allFindings: Finding[] = [];

  for (const rule of RULES) {
    allFindings.push(...rule(ctx));
  }

  allFindings.sort((a, b) => a.start - b.start || b.points - a.points || a.end - b.end);

  const { score, level } = computeScoreAndLevel(allFindings);
  return { findings: allFindings, score, level };
}
