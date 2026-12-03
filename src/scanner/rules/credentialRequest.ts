import { collectPatternFindings, type RegexMatch } from "./helpers";
import type { Finding, NormalizedText } from "../types";

const CREDENTIAL_PATTERNS: RegExp[] = [
  // English requests
  /\b(?:send|share|reply|give|enter|confirm|verify|type|provide|submit|tell)(?:\s+\w+){0,4}\s+(?:your\s+)?(?:otp|pin(?:\s+number)?|password|passcode|cvv|(?:verification|security|secret|confirm(?:ation)?)\s+code)\b/gi,
  /\b(?:otp|pin(?:\s+number)?|password|passcode|verification\s+code)\s*(?:is|:|-)?\s*(?:required|needed|mandatory|to\s+(?:verify|confirm|claim|unlock|reactivate))\b/gi,
  /\b(?:reply|send|give)\s+(?:with\s+)?(?:the\s+)?(?:\d{4,6}[\s-]*digit\s+)?(?:otp|pin|code)\b/gi,
  // Bangla requests
  /(?:আপনার\s*)?(?:ওটিপি|পিন(?:\s*নম্বর)?|পাসওয়ার্ড|ভেরিফিকেশন\s*কোড|গোপন\s*কোড|কোড(?:টি)?)(?:\s*টি)?\s*(?:পাঠান|পাঠিয়ে\s*দিন|দিন|দেন|বলুন|লিখুন|জানান|কনফার্ম\s*করুন|শেয়ার\s*করুন|দিতে\s*হবে|লাগবে)/g,
  /(?:পাঠান|দিন|বলুন|জানান|শেয়ার\s*করুন)\s*(?:আপনার\s*)?(?:ওটিপি|পিন(?:\s*নম্বর)?|পাসওয়ার্ড|গোপন\s*কোড|কোড)/g,
  // Banglish requests
  /\b(?:apnar\s+)?(?:otp|pin(?:\s*number)?|password|passcode|secret\s*code|verification\s*code|code)\s*(?:ta|ti)?\s*(?:pathan|pathaw|pathaben|din|den|bolun|bolen|likhun|janan|confirm\s*korun|share\s*korun|dite\s*hobe|lagbe)\b/gi,
  /\b(?:pathan|send\s*korun|share\s*korun|confirm\s*korun|verify\s*korun)\s+(?:apnar\s+|your\s+)?(?:otp|pin|password|code)\b/gi,
];

const NEGATION_CUES: RegExp[] = [
  /\b(?:never|do\s+not|don'?t|won'?t|will\s+not|not\s+ask|never\s+ask|cannot\s+ask|avoid\s+sharing|refrain\s+from|keep\s+(?:it|your\s+\w+)\s+(?:secret|private|safe))\b/i,
  /(?:কখনো|কখনও|কাউকে|কারো\s+সাথে|দেবেন\s*না|দিবেন\s*না|বলবেন\s*না|শেয়ার\s*করবেন\s*না|চাইবে\s*না|চায়\s*না|পাঠাবেন\s*না)/,
  /\b(?:kakhono|kokhono|kauke|karo\s+sathe|diben\s+na|deben\s+na|bolben\s+na|share\s+korben\s+na|chay\s+na|chaibe\s+na|pathaben\s+na)\b/i,
];

const CLAUSE_BOUNDARY_RE = /[.!?\n;।]/;

function extractEnclosingClause(text: string, start: number, end: number): string {
  let left = start;
  while (left > 0 && !CLAUSE_BOUNDARY_RE.test(text[left - 1])) {
    left--;
  }
  let right = end;
  while (right < text.length && !CLAUSE_BOUNDARY_RE.test(text[right])) {
    right++;
  }
  return text.slice(left, right);
}

function isNotNegated(match: RegexMatch, ctx: NormalizedText): boolean {
  const clause = extractEnclosingClause(ctx.normalized, match.start, match.end);
  return !NEGATION_CUES.some((negRe) => negRe.test(clause));
}

export function detectCredentialRequest(ctx: NormalizedText): Finding[] {
  return collectPatternFindings(ctx, "credential_request", CREDENTIAL_PATTERNS, isNotNegated);
}
