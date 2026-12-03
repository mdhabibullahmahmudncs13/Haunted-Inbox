# Haunted Inbox

**Reveal the scam red flags hiding in suspicious messages as interactive "ghosts", explain each trap in plain language, and show what to do next.**

Built for **Kiroween 2026 (Costume Contest)**.

## What It Does

Fake mobile-wallet alerts, OTP traps, lottery prizes, and urgent courier messages often look convincing at a glance. Haunted Inbox runs 100% in your browser—with no login, backend storage, or link fetching—and reveals suspicious spans across **English, Bangla (বাংলা), and Banglish**:

- **One-tap made-up samples & paste box:** Load a Banglish wallet alert, Bangla prize scam, or English courier scam immediately, or paste any message.
- **Multilingual rule scanner (`src/scanner/`):** Normalizes Unicode (NFC), maps Bangla digits (`০-৯`), and strips zero-width obfuscation while mapping exact character positions back to the original message.
- **Ghost highlights & plain explanations:** Tap or keyboard-navigate any highlighted ghost span on the message board to see why it was flagged and how many risk points it adds.
- **Transparent scoring:** Counts each flag category once (capped at 100) across 6 rules:
  - `credential_request` (60 pts) — asks for OTP, PIN, or password (with per-clause negation guards so warnings like *"Never share your OTP"* do not trigger)
  - `suspicious_link` (35 pts) — shorteners, raw IP URLs, punycode (`xn--`), risky TLDs, and look-alike domains
  - `advance_payment` (35 pts) — upfront fee, tax, or charge demands
  - `unexpected_reward` (20 pts) — lottery, cashback, bonus, or gift bait
  - `urgency_threat` (20 pts) — account block/suspension threats or tight deadlines
  - `impersonation` (15 pts) — unverified mobile-wallet, bank, courier, or support claims
- **Risk thresholds:** `60–100` → **High Risk**, `1–59` → **Medium Risk**, `0` → **No known red flags**.
- **Tailored next steps:** Deduplicated action checklist matched to the detected flags.
- **Bangla UI toggle (`EN | বাংলা`):** Switches all interface labels, ghost explanations, risk levels, and next-step advice between English and Bangla.
- **Shareable warning card (`ShareWarningCard`):** Copies a sanitized warning summary or downloads a PNG card while automatically omitting phone numbers, codes, and links.
- **Optional AI explanation (`api/explain.ts`):** Consent-gated second-opinion summary via **OpenRouter** (or Gemini / OpenAI fallback) over masked text (`[REDACTED_LINK]`, `[REDACTED_PHONE]`, `[REDACTED_CODE]`). If unconfigured, rate-limited, or offline, rule-based ghosts and next steps remain unaffected.

## Safety & Privacy Boundaries

- **Never calls a message "safe":** A `0`-point scan reports **"No known red flags"** with an explicit reminder of rule limits.
- **Never opens or linkifies submitted URLs:** Links are parsed strictly as strings and rendered as plain text.
- **Stores nothing:** Pasted messages stay in browser memory only (`Cache-Control: no-store` on `/api/explain`).
- **Consent-gated AI with server-side re-masking:** Nothing leaves the browser unless you inspect the masked preview and opt in; AI cannot alter your rule score or risk level.
- **Made-up samples only:** All built-in examples and tests use synthetic text and dummy numbers (`01700000000`).

## Project Structure

```text
haunted-inbox/
├── .kiro/                   # Kiro specs, steering rules, and test hook
├── api/
│   └── explain.ts           # P1 serverless AI endpoint (OpenRouter / Gemini / OpenAI)
├── docs/                    # PRD, Architecture, and DESIGN.md
├── src/
│   ├── components/          # MessageInput, RiskBadge, GhostText, GhostInspector, NextSteps, ShareWarningCard, AiExplainPanel
│   ├── data/                # Flag metadata, EN/BN i18n dictionary, and made-up samples
│   ├── scanner/             # Normalizer, 6 rule modules, scorer, masker, share sanitizer, segment builder
│   ├── App.tsx
│   └── main.tsx
├── tests/                   # Unit, API, negation, and fast-check property tests
├── .env.example
├── LICENSE
└── README.md
```

## Local Setup

```bash
npm install
npm test        # Vitest unit, API, negation, and fast-check property tests
npm run dev     # Start local Vite dev server (frontend + rule scanner)
npm run build   # Type-check and build production bundle
```

### Optional AI Setup (OpenRouter / Vercel)

1. Copy `.env.example` to `.env.local` (gitignored) for local testing, or add the variables in your Vercel project settings:
   - `OPENROUTER_API_KEY` (required for OpenRouter)
   - `OPENROUTER_MODEL` (optional, defaults to `openai/gpt-4o-mini`; e.g., `google/gemini-2.0-flash-001`)
   - `OPENROUTER_SITE_URL` (optional `HTTP-Referer` sent to OpenRouter)
   - Alternatives if `OPENROUTER_API_KEY` is unset: `GEMINI_API_KEY` or `OPENAI_API_KEY` (+ optional `AI_BASE_URL` / `AI_MODEL`).
2. Never prefix API keys with `VITE_` so secrets stay server-side.
3. To test `/api/explain` locally alongside the frontend, run `npx vercel dev` instead of `npm run dev` (when running `npm run dev` alone, the AI panel falls back cleanly without breaking the rule scanner).

## Kiro Usage

This repository includes `/.kiro/` at the root:
- `.kiro/steering/` — safety/privacy boundaries, UI design system & accessibility rules, and pure-TS scanner architecture rules.
- `.kiro/specs/haunted-inbox/` — requirements, technical design, and task checklist.
- `.kiro/hooks/` — automated `npm test` trigger on scanner or test edits.
- `tests/scanner.prop.test.ts` — `fast-check` property-based tests verifying crash-freedom, UTF-16 index bounds, and score range `[0, 100]` across arbitrary Unicode inputs.

## License

MIT License — see [LICENSE](./LICENSE).
