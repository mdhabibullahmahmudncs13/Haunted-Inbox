export type FlagType =
  | "credential_request"
  | "suspicious_link"
  | "advance_payment"
  | "unexpected_reward"
  | "urgency_threat"
  | "impersonation";

export interface Finding {
  type: FlagType;
  start: number; // inclusive UTF-16 index in original text
  end: number; // exclusive UTF-16 index in original text
  points: number;
  explanation: string;
  advice: string;
  matchedText: string;
}

export type RiskLevel = "high" | "medium" | "no_known_flags";

export interface ScanResult {
  findings: Finding[];
  score: number; // 0 to 100
  level: RiskLevel;
}

export interface NormalizedText {
  original: string;
  normalized: string;
  normToOrigStart: number[];
  normToOrigEnd: number[];
}

export type RuleFn = (ctx: NormalizedText) => Finding[];
