# Haunted Inbox Architecture

Haunted Inbox is a client-side web app. The rule-based scanner runs in the browser, so the core flow works without a backend, login or database. An AI explanation is an optional (P1) add-on.

This describes the planned design. Update it as the code changes.

## System overview

```mermaid
flowchart LR
    U[User] --> UI[React UI]
    subgraph Browser
        UI --> N[Normalizer]
        N --> S[Rule scanner]
        S --> R[Risk scorer]
        R --> V[Ghost reveal and next steps]
        S --> M[Masker]
    end
    M -. "P1: masked text, after user consent" .-> F[Serverless function]
    F -.-> AI[AI model API]
    AI -.-> F
    F -. explanation .-> V
```

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React, TypeScript, Vite, Tailwind CSS |
| Scanner | Pure TypeScript functions |
| AI (P1) | One serverless function |
| Tests | Vitest, fast-check |
| Hosting | Vercel or Netlify |

## Folder structure

```text
haunted-inbox/
├── .kiro/
│   ├── specs/
│   ├── steering/
│   └── hooks/
├── api/
│   └── explain.ts          # P1
├── src/
│   ├── components/         # MessageInput, GhostText, RiskBadge, NextSteps
│   ├── scanner/
│   │   ├── normalize.ts
│   │   ├── rules/          # one file per red flag
│   │   ├── score.ts
│   │   ├── mask.ts
│   │   └── types.ts
│   ├── data/               # made-up samples, explanations, advice
│   ├── App.tsx
│   └── main.tsx
├── tests/
├── LICENSE
└── README.md
```

## Data model

```ts
export type FlagType =
  | "credential_request"
  | "suspicious_link"
  | "advance_payment"
  | "unexpected_reward"
  | "urgency_threat"
  | "impersonation";

export interface Finding {
  type: FlagType;
  start: number;       // inclusive index in the original text
  end: number;         // exclusive index
  points: number;
  explanation: string;
  advice: string;
}

export type RiskLevel = "high" | "medium" | "no_known_flags";

export interface ScanResult {
  findings: Finding[];
  score: number;       // 0 to 100
  level: RiskLevel;
}
```

## Scan pipeline

1. **Normalize:** lowercase Latin text, apply Unicode NFC, map Bangla digits and strip zero-width characters. Keep an index map back to the original text.
2. **Match:** each rule is a pure function that returns findings. Rules cover English, Bangla and Banglish.
3. **Score:** count each flag type once, add the points and cap at 100.
4. **Render:** merge overlapping ranges, then draw highlights and ghosts. Insert user text as text, never as HTML.

| Flag type | Points |
| --- | --- |
| credential_request | 60 |
| suspicious_link | 35 |
| advance_payment | 35 |
| unexpected_reward | 20 |
| urgency_threat | 20 |
| impersonation | 15 |

| Score | Level |
| --- | --- |
| 60 to 100 | high |
| 1 to 59 | medium |
| 0 | no_known_flags |

## AI explanation (P1)

`POST /api/explain`

```json
{ "maskedText": "...", "flagTypes": ["credential_request"] }
```

```json
{ "explanation": "..." }
```

- The browser masks phone numbers and codes, and sends only after the user agrees.
- The API key stays in a server environment variable.
- The function limits input length and request rate, and does not log message text.
- The message is treated as untrusted data. Instructions inside it are not followed.
- The AI cannot change the score or risk level.
- On error or timeout, the UI shows the rule results only.

## Safety and privacy

- Submitted links are parsed as strings and never opened, fetched or made clickable.
- Message text is not stored.
- The app never calls a message safe.
- Samples are made up.

## Testing

| Test | Checks |
| --- | --- |
| Unit | Each rule, with scam and legitimate samples |
| Negation | "Never share your OTP" does not raise a credential flag |
| Property | Scanner never throws on any string |
| Property | `0 <= start < end <= text.length` for every finding |
| Property | Score stays between 0 and 100 |
| Manual | Full flow at 360 px width and with reduced motion |

## Deployment

1. Push to the public GitHub repo.
2. Import the repo into Vercel or Netlify. The `api/` layout above follows Vercel; Netlify needs its own functions folder.
3. Add the AI key as an environment variable, only if P1 ships.
4. Test the live URL in a private window.