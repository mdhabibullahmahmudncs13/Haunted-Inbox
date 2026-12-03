# Haunted Inbox — Design

## Data Model (`src/scanner/types.ts`)
- `FlagType`: `"credential_request" | "suspicious_link" | "advance_payment" | "unexpected_reward" | "urgency_threat" | "impersonation"`
- `Finding`: `{ type, start, end, points, explanation, advice, matchedText }`
- `RiskLevel`: `"high" | "medium" | "no_known_flags"`
- `ScanResult`: `{ findings: Finding[]; score: number; level: RiskLevel }`

## Scan Pipeline
1. **Normalize (`src/scanner/normalize.ts`):**
   - Walk original string by UTF-16 code units/grapheme-safe segments, normalize via Unicode NFC, lowercase Latin ASCII, convert Bangla digits (`০-৯`) to ASCII (`0-9`), and omit zero-width characters (`\u200B-\u200D`, `\uFEFF`).
   - Track `normToOrigStart[]` and `normToOrigEnd[]` arrays so any `[normStart, normEnd)` match maps directly to valid `[origStart, origEnd)` code-unit indices in the original text.
2. **Match (`src/scanner/rules/*.ts`):**
   - Each rule runs pure regex/token checks against normalized text (and raw text where case/punycode matters), applying context/negation guards (e.g., `"never share"`, `"কাউকে দেবেন না"`).
3. **Score (`src/scanner/score.ts`):**
   - Deduplicate by `FlagType` for scoring, sum weights, clamp to `[0, 100]`, derive `RiskLevel`.
4. **Mask (`src/scanner/mask.ts`):**
   - Redact phone numbers, OTP/PIN-like codes, and URLs for safe sharing or future P1 AI calls.

## UI Architecture (`src/components/`)
- `MessageInput`: Paste textarea, sample chips, scan/clear controls.
- `RiskBadge`: Risk level pill, score bar (`0–100`), triggered flag summary.
- `GhostText`: Interval-merged plain-text renderer with clickable spectral ghost spans (zero HTML injection, zero clickable links).
- `GhostInspector`: Active ghost card detailing flag meaning, score weight, and specific warning.
- `NextSteps`: Consolidated action checklist tailored to active flags.
