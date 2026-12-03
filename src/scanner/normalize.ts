import type { NormalizedText } from "./types";

const ZERO_WIDTH_RE = /[\u200B-\u200D\uFEFF\u00AD]/g;
const COMBINING_MARK_RE = /\p{M}/u;

const BANGLA_DIGIT_OFFSET = 0x09e6; // '০'

function mapBanglaDigitsAndAsciiCase(input: string): string {
  let out = "";
  for (let i = 0; i < input.length; i++) {
    const code = input.charCodeAt(i);
    if (code >= 0x09e6 && code <= 0x09ef) {
      out += String.fromCharCode(48 + (code - BANGLA_DIGIT_OFFSET));
    } else if (code >= 65 && code <= 90) {
      // ASCII A-Z -> a-z (avoids multi-code-unit expansion on non-ASCII letters)
      out += String.fromCharCode(code + 32);
    } else {
      out += input[i];
    }
  }
  return out;
}

/**
 * Normalizes user text for rule matching while preserving exact UTF-16 index
 * bounds back to the original string:
 * - groups base code points with following combining marks
 * - strips zero-width characters
 * - applies Unicode NFC
 * - maps Bangla digits (০-৯) to ASCII (0-9) and lowercases ASCII A-Z
 */
export function normalizeText(original: string): NormalizedText {
  const normChunks: string[] = [];
  const normToOrigStart: number[] = [];
  const normToOrigEnd: number[] = [];

  let i = 0;
  while (i < original.length) {
    const segStart = i;
    const firstCp = original.codePointAt(i);
    if (firstCp === undefined) break;
    i += firstCp > 0xffff ? 2 : 1;

    // Attach following combining marks (and skip zero-width chars inside the cluster)
    while (i < original.length) {
      const nextCp = original.codePointAt(i);
      if (nextCp === undefined) break;
      const nextLen = nextCp > 0xffff ? 2 : 1;
      const nextChar = original.slice(i, i + nextLen);
      if (COMBINING_MARK_RE.test(nextChar)) {
        i += nextLen;
      } else {
        break;
      }
    }

    const segEnd = i;
    const rawSegment = original.slice(segStart, segEnd);
    const cleaned = rawSegment.replace(ZERO_WIDTH_RE, "");
    if (!cleaned) {
      continue;
    }

    const normalizedSegment = mapBanglaDigitsAndAsciiCase(cleaned.normalize("NFC"));
    if (!normalizedSegment) {
      continue;
    }

    normChunks.push(normalizedSegment);
    for (let k = 0; k < normalizedSegment.length; k++) {
      normToOrigStart.push(segStart);
      normToOrigEnd.push(segEnd);
    }
  }

  return {
    original,
    normalized: normChunks.join(""),
    normToOrigStart,
    normToOrigEnd,
  };
}

/**
 * Maps a half-open range [normStart, normEnd) in normalized text back to
 * [start, end) in the original text.
 */
export function mapNormRangeToOrig(
  ctx: NormalizedText,
  normStart: number,
  normEnd: number
): { start: number; end: number } | null {
  if (
    normStart < 0 ||
    normEnd <= normStart ||
    normEnd > ctx.normalized.length ||
    ctx.normToOrigStart.length !== ctx.normalized.length
  ) {
    return null;
  }

  const start = ctx.normToOrigStart[normStart];
  const end = ctx.normToOrigEnd[normEnd - 1];
  if (start === undefined || end === undefined || start < 0 || end <= start || end > ctx.original.length) {
    return null;
  }

  return { start, end };
}
