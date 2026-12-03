# Haunted Inbox — Requirements

## Problem
Fake mobile-wallet alerts, OTP requests, prize offers, and urgent courier/job scams targeting Bangladeshi and global users in English, Bangla, and Banglish often look convincing at a glance. Users need to spot *which specific parts* of a message are suspicious and what to do next within 30 seconds.

## P0 Requirements (Must Ship)
1. **Message Input & Made-Up Samples**
   - Users can paste any suspicious message or load 1 of 3 made-up sample messages (Banglish wallet OTP/impersonation, Bangla unexpected reward/advance fee, English urgent courier/suspicious link) with one tap, immediately scanning it.
2. **Rule-Based Multilingual Scanner**
   - Runs locally in the browser in under 2 seconds with no login or backend.
   - Detects 6 red-flag categories across English, Bangla, and Banglish:
     - `credential_request` (60 pts) — asks for OTP, PIN, or password (must NOT trigger on warnings like `"never share your OTP"`).
     - `suspicious_link` (35 pts) — look-alike domains, raw IP URLs, shorteners, punycode (`xn--`), risky patterns.
     - `advance_payment` (35 pts) — fee/charge/tax required to unlock a prize, job, or parcel.
     - `unexpected_reward` (20 pts) — lottery, cashback, gift, or unexpected bonus claims.
     - `urgency_threat` (20 pts) — account block/suspension threats or immediate deadline pressure.
     - `impersonation` (15 pts) — claims to be a mobile wallet, bank, courier, or support team.
   - Each finding includes `type`, `start`, `end`, `points`, `explanation`, and `advice`.
3. **Transparent Scoring & Risk Levels**
   - Each `FlagType` counts once toward the total score; score caps at `100`.
   - `60–100` → `high` (`High Risk`), `1–59` → `medium` (`Medium Risk`), `0` → `no_known_flags` (`No known red flags` — never "Safe").
4. **Ghost Highlights & Plain Explanations**
   - Merges overlapping findings and highlights flagged spans in the inspected message with interactive ghost badges.
   - Tapping/clicking/keyboard-activating a ghost opens a plain-language explanation and tailored advice.
5. **Next-Step Panel & Mobile Layout**
   - Displays deduplicated next steps matched to the detected flags.
   - Full workflow operates cleanly at `360px` width and respects `prefers-reduced-motion`.

## P1 Requirements (Post-P0 Only)
- Bangla UI toggle for labels, explanations, and advice.
- Optional consent-gated AI explanation via `POST /api/explain` on masked text (`maskMessage`), falling back cleanly to rule-based results on failure/timeout.
- Shareable warning card omitting phone numbers, codes, and links.
