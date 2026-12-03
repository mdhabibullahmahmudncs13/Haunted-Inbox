import { collectPatternFindings } from "./helpers";
import type { Finding, NormalizedText } from "../types";

const ADVANCE_PAYMENT_PATTERNS: RegExp[] = [
  // English
  /\b(?:pay|send|transfer|deposit)\s+(?:a\s+)?(?:small\s+)?(?:registration|processing|verification|delivery|customs|clearance|service|booking|security|tax|vat|admin)\s*(?:fee|charge|deposit|amount|cost)\b/gi,
  /\b(?:registration|processing|verification|delivery|customs|clearance|service|admin)\s*(?:fee|charge|tax|vat|deposit)\s+(?:is\s+required|must\s+be\s+paid|first|upfront|before\s+(?:claiming|receiving|delivery|withdrawal))\b/gi,
  /\b(?:send|pay|deposit)\s+(?:tk|bdt|taka|\$|usd)\s*\d+(?:[.,]\d+)?\s*(?:first|upfront|as\s+(?:a\s+)?(?:fee|charge|deposit)|to\s+(?:claim|unlock|receive))\b/gi,
  // Bangla
  /(?:রেজিস্ট্রেশন|প্রসেসিং|ভেরিফিকেশন|ডেলিভারি|কুরিয়ার|সার্ভিস|ক্যাশআউট|ট্যাক্স|ভ্যাট)\s*(?:ফি|চার্জ|খরচ|টাকা)\s*(?:দিতে\s*হবে|পাঠাতে\s*হবে|পাঠান|লাগবে|জমা\s*দিন)/g,
  /(?:আগে|প্রথমে)\s*(?:\d+\s*(?:টাকা|৳)|টাকা|চার্জ|ফি)\s*(?:পাঠান|পাঠাতে\s*হবে|দিতে\s*হবে|দিন)/g,
  /(?:পুরস্কার|টাকা|পার্সেল|লোন)\s*(?:পেতে|তুলতে|নিতে|ক্লেম\s*করতে)\s*(?:\d+\s*(?:টাকা|৳)|ফি|চার্জ|খরচ)\s*(?:পাঠান|দিতে\s*হবে|লাগবে)/g,
  // Banglish
  /\b(?:registration|processing|verification|delivery|courier|service|cashout|tax|vat)\s*(?:fee|charge|khoroch|taka|tk)\s*(?:dite\s*hobe|pathate\s*hobe|pathan|lagbe|din|den)\b/gi,
  /\b(?:age|prothome)\s*(?:\d+\s*(?:tk|taka)|taka|fee|charge)\s*(?:pathan|pathate\s*hobe|dite\s*hobe|din|den)\b/gi,
  /\b(?:claim|tulte|pete|nite)\s*(?:hole|korte)\s*(?:\d+\s*(?:tk|taka)|fee|charge)\s*(?:lagbe|dite\s*hobe|pathan)\b/gi,
];

export function detectAdvancePayment(ctx: NormalizedText): Finding[] {
  return collectPatternFindings(ctx, "advance_payment", ADVANCE_PAYMENT_PATTERNS);
}
