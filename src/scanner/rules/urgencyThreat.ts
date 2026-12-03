import { collectPatternFindings } from "./helpers";
import type { Finding, NormalizedText } from "../types";

const URGENCY_PATTERNS: RegExp[] = [
  // English
  /\b(?:account|wallet|sim|card|profile)\s+(?:will\s+be|is\s+about\s+to\s+be|has\s+been)\s+(?:blocked|suspended|locked|closed|deactivated|frozen|terminated)\b/gi,
  /\b(?:act\s+now|urgent\s+action\s+required|immediate(?:ly)?\s+(?:verify|confirm|update|action)|within\s+\d+\s*(?:minutes?|mins?|hours?|hrs?)|expires?\s+(?:today|tonight|in\s+\d+)|final\s+(?:warning|notice)|last\s+chance|legal\s+action\s+will\s+be\s+taken)\b/gi,
  // Bangla
  /(?:অ্যাকাউন্ট|একাউন্ট|ওয়ালেট|সিম|কার্ড)\s*(?:আজই|এখনই|শীঘ্রই)?\s*(?:ব্লক|বন্ধ|স্থগিত|সাসপেন্ড|বাতিল)\s*(?:হয়ে\s*যাবে|করা\s*হবে|হতে\s*যাচ্ছে)/g,
  /(?:আজকের\s*মধ্যে|এখনই|তাৎক্ষণিক|শেষ\s*সতর্কতা|শেষ\s*সুযোগ|আইনগত\s*ব্যবস্থা|\d+\s*(?:ঘণ্টা|ঘন্টা|মিনিট)(?:ের)?\s*মধ্যে)/g,
  // Banglish
  /\b(?:account|wallet|sim|card)\s*(?:ajkei|ekhoni)?\s*(?:block|bandho|bondho|suspend|close|off)\s*(?:hoye\s*jabe|kora\s*hobe)\b/gi,
  /\b(?:ajker\s*moddhe|ekhoni|shesh\s*sotorkota|last\s*warning|\d+\s*(?:ghonta|minute|minit)(?:er)?\s*moddhe)\b/gi,
];

export function detectUrgencyThreat(ctx: NormalizedText): Finding[] {
  return collectPatternFindings(ctx, "urgency_threat", URGENCY_PATTERNS);
}
