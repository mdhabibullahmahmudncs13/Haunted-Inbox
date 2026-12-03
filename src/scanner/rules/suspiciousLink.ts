import { collectPatternFindings, type RegexMatch } from "./helpers";
import type { Finding, NormalizedText } from "../types";

const LINK_CANDIDATE_PATTERNS: RegExp[] = [
  /https?:\/\/[^\s<>"')\]}]+/gi,
  /\bwww\.[^\s<>"')\]}]+/gi,
  /\b(?:[a-z0-9-]+\.)+(?:[a-z]{2,15})(?:\/[^\s<>"')\]}]*)?/gi,
  /\b(?:\d{1,3}\.){3}\d{1,3}(?::\d+)?(?:\/[^\s<>"')\]}]*)?/g,
];

const SHORTENERS = new Set([
  "bit.ly",
  "tinyurl.com",
  "t.co",
  "cutt.ly",
  "rb.gy",
  "is.gd",
  "goo.gl",
  "shorturl.at",
  "rebrand.ly",
  "ow.ly",
  "tiny.cc",
  "s.id",
  "clck.ru",
  "short.gy",
  "v.gd",
]);

const RISKY_TLDS = new Set([
  "xyz",
  "top",
  "click",
  "tk",
  "ml",
  "ga",
  "cf",
  "gq",
  "buzz",
  "icu",
  "cam",
  "rest",
  "work",
  "support",
  "club",
  "site",
  "online",
  "live",
]);

const OFFICIAL_HOSTS = new Set([
  "bkash.com",
  "www.bkash.com",
  "nagad.com.bd",
  "www.nagad.com.bd",
  "dutchbanglabank.com",
  "www.dutchbanglabank.com",
  "upaybd.com",
  "www.upaybd.com",
  "pathao.com",
  "www.pathao.com",
  "steadfast.com.bd",
  "www.steadfast.com.bd",
  "redx.com.bd",
  "www.redx.com.bd",
  "daraz.com.bd",
  "www.daraz.com.bd",
]);

const IMPERSONATED_OR_BAIT_KEYWORDS = [
  "bkash",
  "nagad",
  "rocket",
  "upay",
  "dbbl",
  "sonali",
  "pathao",
  "steadfast",
  "redx",
  "daraz",
  "verify",
  "claim",
  "bonus",
  "reward",
  "kyc",
  "wallet",
  "secure-login",
  "account-update",
];

function extractHost(rawCandidate: string): string {
  const withoutScheme = rawCandidate.replace(/^https?:\/\//i, "");
  const hostPort = withoutScheme.split(/[/?#]/)[0] ?? "";
  return hostPort.split(":")[0]?.toLowerCase() ?? "";
}

function isValidIpv4(host: string): boolean {
  const parts = host.split(".");
  if (parts.length !== 4) return false;
  return parts.every((p) => {
    if (!/^\d{1,3}$/.test(p)) return false;
    const n = Number(p);
    return n >= 0 && n <= 255;
  });
}

function isSuspiciousLinkCandidate(match: RegexMatch): boolean {
  const raw = match.text.replace(/[.,!?;:]+$/, "");
  const host = extractHost(raw);
  if (!host || !host.includes(".")) return false;

  // Ignore common numeric abbreviations or file extensions like "e.g" or "v1.2"
  if (/^\d+\.\d+$/.test(host)) return false;

  const isIp = isValidIpv4(host);
  if (isIp) return true;

  const tld = host.split(".").pop() ?? "";
  if (!/^[a-z]{2,15}$/.test(tld) && !host.includes("xn--")) {
    return false;
  }

  // Exact official domains over https (or bare) are not flagged
  if (OFFICIAL_HOSTS.has(host) && !/^http:\/\//i.test(raw)) {
    return false;
  }

  if (host.includes("xn--")) return true;
  if (SHORTENERS.has(host)) return true;
  if (RISKY_TLDS.has(tld)) return true;
  if (/^http:\/\//i.test(raw)) return true;

  // Look-alike / brand-bait keyword in a non-official domain
  if (
    !OFFICIAL_HOSTS.has(host) &&
    IMPERSONATED_OR_BAIT_KEYWORDS.some((kw) => host.includes(kw))
  ) {
    return true;
  }

  return false;
}

export function detectSuspiciousLink(ctx: NormalizedText): Finding[] {
  return collectPatternFindings(
    ctx,
    "suspicious_link",
    LINK_CANDIDATE_PATTERNS,
    (match) => isSuspiciousLinkCandidate(match)
  );
}
