# Haunted Inbox

**Reveal the scam red flags hiding in suspicious messages as interactive "ghosts", explain each trap in plain language, and show what to do next.**

Built for **Kiroween 2026 (Costume Contest)**.

## What It Does

Fake mobile-wallet alerts, OTP traps, lottery prizes, and urgent courier messages often look convincing at a glance. Haunted Inbox runs 100% in your browser—with no login, backend storage, or link fetching—and reveals suspicious spans across **English, Bangla (বাংলা), and Banglish**:

- **One-tap made-up samples & paste box:** Load a Banglish wallet alert, Bangla prize scam, or English courier scam immediately, or paste any message.
- **Multilingual rule scanner (`src/scanner/`):** Normalizes Unicode (NFC), maps Bangla digits (`০-৯`), and strips zero-width obfuscation while mapping exact character positions back to the original message.
- **Ghost highlights & plain explanations:** Tap or keyboard-navigate any glowing ghost span to see why it was flagged and how many risk points it adds.
- **Transparent scoring:** Counts each flag category once (capped at 100) across 6 rules:
  - `credential_request` (60 pts) — asks for OTP, PIN, or password (with negation guards so warnings like *"Never share your OTP"* do not trigger)
  - `suspicious_link` (35 pts) — shorteners, raw IP URLs, punycode (`xn--`), risky TLDs, and look-alike domains
  - `advance_payment` (35 pts) — upfront fee, tax, or charge demands
  - `unexpected_reward` (20 pts) — lottery, cashback, bonus, or gift bait
  - `urgency_threat` (20 pts) — account block/suspension threats or tight deadlines
  - `impersonation` (15 pts) — unverified mobile-wallet, bank, courier, or support claims
- **Tailored next steps:** Deduplicated action checklist matched to the detected flags.

## Safety & Privacy Boundaries

- **Never calls a message "safe":** A `0`-point scan reports **"No known red flags"** with an explicit reminder of rule limits.
- **Never opens or linkifies submitted URLs:** Links are parsed strictly as strings and rendered as plain text.
- **Stores nothing:** Pasted messages stay in browser memory only.
- **Made-up samples only:** All built-in examples and tests use synthetic text and dummy numbers (`01700000000`).

## Local Setup

```bash
npm install
npm test        # Vitest unit + fast-check property-based tests
npm run dev     # Start local Vite dev server
npm run build   # Type-check and build production bundle
```

## Kiro Usage

This repository includes `/.kiro/` at the root:
- `.kiro/steering/` — safety/privacy rules, dark haunted mailroom theme & accessibility rules, and pure-TS scanner architecture rules.
- `.kiro/specs/haunted-inbox/` — requirements, technical design, and task breakdown.
- `.kiro/hooks/` — automated `npm test` trigger on scanner or test edits.
- `tests/scanner.prop.test.ts` — `fast-check` property-based tests verifying crash-freedom, index bounds, and score range `[0, 100]` across arbitrary Unicode inputs.

## License

MIT License — see [LICENSE](./LICENSE).
