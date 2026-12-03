import { collectPatternFindings } from "./helpers";
import type { Finding, NormalizedText } from "../types";

const BRAND =
  "(?:bkash|বিকাশ|nagad|নগদ|rocket|রকেট|upay|উপায়|dbbl|dutch[\\s-]?bangla|sonali\\s+bank|islami\\s+bank|brac\\s+bank|city\\s+bank|pathao|পাঠাও|steadfast|redx|sundarban\\s+courier|grameenphone|গ্রামীণফোন|robi|রবি|banglalink|বাংলালিংক|daraz|দারাজ)";

const ROLE =
  "(?:(?:courier\\s+)?(?:customer\\s*care|support(?:\\s*team)?|helpline|head\\s*office|office|officer|agent|team|security\\s*team|verification\\s*desk|official(?:\\s*notice)?|notice|alert|service)|courier|কাস্টমার\\s*কেয়ার|হেল্পলাইন|অফিস|অফিসার|এজেন্ট|টিম|অফিশিয়াল|কর্তৃপক্ষ|সাপোর্ট|নোটিশ)";

const IMPERSONATION_PATTERNS: RegExp[] = [
  new RegExp(`${BRAND}\\s+(?:${ROLE})`, "giu"),
  new RegExp(`(?:from|this\\s+is)\\s+${BRAND}`, "giu"),
  new RegExp(`${BRAND}\\s+(?:থেকে|অফিস\\s*থেকে|কর্তৃপক্ষ)`, "giu"),
  /\b(?:mobile\s+wallet|courier|bank|tax\s+department|customs)\s+(?:head\s*office|customer\s*care|official\s*helpline|security\s*desk)\b/gi,
];

export function detectImpersonation(ctx: NormalizedText): Finding[] {
  return collectPatternFindings(ctx, "impersonation", IMPERSONATION_PATTERNS);
}
