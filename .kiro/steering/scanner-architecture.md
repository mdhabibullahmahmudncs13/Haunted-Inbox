---
inclusion: fileMatch
fileMatchPattern: "src/scanner/**"
---

# Haunted Inbox — Scanner Architecture Steering

1. **Pure Browser-Side TypeScript:** Scanner modules under `src/scanner/` must have zero DOM, network, or storage side effects so they run identically in browser and Vitest/Node.
2. **Exact Index Mapping:** `normalizeText()` applies Unicode NFC, lowercases Latin characters, maps Bangla digits (`০-৯`) to ASCII (`0-9`), and strips zero-width characters (`\u200B-\u200D`, `\uFEFF`), maintaining a `normToOrig` map so every `Finding` returns exact `[start, end)` indices in the original text (`0 <= start < end <= text.length`).
3. **Negation Awareness:** Credential detection must suppress educational warnings (e.g., `"never share your OTP"`, `"PIN কাউকে দেবেন না"`).
4. **Unique Flag Scoring:** Count each `FlagType` at most once when computing the total score (`0–100` capped).
5. **Property-Based Invariants:** All scanner changes must preserve `fast-check` properties: never throws on arbitrary Unicode strings, indices stay within bounds, and score stays in `[0, 100]`.
