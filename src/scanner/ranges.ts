import type { Finding } from "./types";

export interface TextSegment {
  start: number;
  end: number;
  text: string;
  findings: Finding[];
  primaryFinding: Finding | null;
}

/**
 * Partitions `text` into contiguous non-overlapping segments across all finding
 * boundaries so overlapping flags render cleanly without duplicating text.
 */
export function buildTextSegments(text: string, findings: Finding[]): TextSegment[] {
  if (!text) return [];
  if (findings.length === 0) {
    return [{ start: 0, end: text.length, text, findings: [], primaryFinding: null }];
  }

  const boundarySet = new Set<number>([0, text.length]);
  for (const f of findings) {
    const start = Math.max(0, Math.min(text.length, f.start));
    const end = Math.max(0, Math.min(text.length, f.end));
    if (start < end) {
      boundarySet.add(start);
      boundarySet.add(end);
    }
  }

  const boundaries = Array.from(boundarySet).sort((a, b) => a - b);
  const segments: TextSegment[] = [];

  for (let i = 0; i < boundaries.length - 1; i++) {
    const start = boundaries[i];
    const end = boundaries[i + 1];
    if (start >= end) continue;

    const covering = findings
      .filter((f) => f.start <= start && f.end >= end)
      .sort((a, b) => b.points - a.points || a.start - b.start);

    segments.push({
      start,
      end,
      text: text.slice(start, end),
      findings: covering,
      primaryFinding: covering[0] ?? null,
    });
  }

  return segments;
}
