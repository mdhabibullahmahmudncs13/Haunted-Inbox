import { collectPatternFindings } from "./helpers";
import type { Finding, NormalizedText } from "../types";

const REWARD_PATTERNS: RegExp[] = [
  // English
  /\b(?:congratulations!?\s+(?:you(?:'ve|\s+have)?\s+won|you\s+are\s+(?:a|the)\s+(?:lucky\s+)?winner)|you(?:'ve|\s+have)?\s+won\s+(?:a\s+)?(?:prize|lottery|reward|cashback|bonus|gift|jackpot)|selected\s+for\s+(?:a\s+)?(?:cash\s+)?(?:prize|grant|reward|bonus)|claim\s+your\s+(?:free\s+)?(?:prize|reward|cashback|bonus|gift|lottery))\b/gi,
  /\b(?:won|received)\s+(?:a\s+)?(?:\$|tk\.?|bdt)?\s*\d[\d,]*(?:\s*(?:tk|bdt|taka|usd))?\s+(?:prize|lottery|cashback|bonus|reward|gift)\b/gi,
  // Bangla
  /(?:অভিনন্দন[!।]*\s*(?:আপনি\s*)?(?:লটারি(?:তে)?|পুরস্কার|উপহার|বোনাস|ক্যাশব্যাক)?\s*(?:জিতেছেন|পেয়েছেন|বিজয়ী\s*হয়েছেন)|লটারি(?:তে)?\s*জিতেছেন|পুরস্কার\s*(?:জিতেছেন|পেয়েছেন|ক্লেম\s*করুন)|ক্যাশব্যাক\s*(?:পেয়েছেন|পাবেন)|বোনাস\s*(?:পেয়েছেন|পাবেন|নিন)|\d+\s*(?:লাখ|হাজার)\s*টাকা\s*(?:জিতেছেন|পেয়েছেন|বোনাস))/g,
  // Banglish
  /\b(?:obhinondon|abhinandan)\b.*?\b(?:jitechen|peyechen|winner|bonus|prize|cashback)\b/gi,
  /\b(?:lottery\s*(?:jitechen|win)|prize\s*(?:jitechen|peyechen|paben)|winner\s*hoyechen|cashback\s*(?:peyechen|paben|nin)|bonus\s*(?:peyechen|paben|nin)|gift\s*jitechen|\d+\s*(?:lakh|hajar|tk|taka)\s*(?:jitechen|peyechen|bonus))\b/gi,
];

export function detectUnexpectedReward(ctx: NormalizedText): Finding[] {
  return collectPatternFindings(ctx, "unexpected_reward", REWARD_PATTERNS);
}
