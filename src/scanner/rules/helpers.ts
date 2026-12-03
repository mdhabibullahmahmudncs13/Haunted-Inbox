import { FLAG_META } from "../../data/flags";
import { mapNormRangeToOrig } from "../normalize";
import type { Finding, FlagType, NormalizedText } from "../types";

export interface RegexMatch {
  start: number;
  end: number;
  text: string;
}

export function findRegexMatches(pattern: RegExp, input: string): RegexMatch[] {
  const flags = pattern.flags.includes("g") ? pattern.flags : `${pattern.flags}g`;
  const re = new RegExp(pattern.source, flags);
  const matches: RegexMatch[] = [];

  let match: RegExpExecArray | null;
  while ((match = re.exec(input)) !== null) {
    if (match[0].length === 0) {
      re.lastIndex += 1;
      continue;
    }
    matches.push({
      start: match.index,
      end: match.index + match[0].length,
      text: match[0],
    });
  }
  return matches;
}

export function buildFindingFromNormRange(
  ctx: NormalizedText,
  type: FlagType,
  normStart: number,
  normEnd: number
): Finding | null {
  const mapped = mapNormRangeToOrig(ctx, normStart, normEnd);
  if (!mapped) return null;

  const meta = FLAG_META[type];
  return {
    type,
    start: mapped.start,
    end: mapped.end,
    points: meta.points,
    explanation: meta.explanation,
    advice: meta.advice,
    matchedText: ctx.original.slice(mapped.start, mapped.end),
  };
}

export function collectPatternFindings(
  ctx: NormalizedText,
  type: FlagType,
  patterns: RegExp[],
  filter?: (match: RegexMatch, ctx: NormalizedText) => boolean
): Finding[] {
  const findings: Finding[] = [];
  for (const pattern of patterns) {
    for (const match of findRegexMatches(pattern, ctx.normalized)) {
      if (filter && !filter(match, ctx)) {
        continue;
      }
      const finding = buildFindingFromNormRange(ctx, type, match.start, match.end);
      if (finding) {
        findings.push(finding);
      }
    }
  }
  return dedupeOverlappingSameType(findings, ctx.original);
}

export function dedupeOverlappingSameType(
  findings: Finding[],
  originalText: string
): Finding[] {
  if (findings.length <= 1) return findings;
  const sorted = [...findings].sort((a, b) => a.start - b.start || b.end - a.end);
  const kept: Finding[] = [];

  for (const item of sorted) {
    const prev = kept[kept.length - 1];
    if (prev && item.type === prev.type && item.start < prev.end) {
      if (item.end > prev.end) {
        prev.end = item.end;
        prev.matchedText = originalText.slice(prev.start, prev.end);
      }
      continue;
    }
    kept.push({ ...item });
  }

  return kept;
}
