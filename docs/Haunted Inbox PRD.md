# Haunted Inbox PRD

Dec 3, 2026 · @hsbib

## Overview

Haunted Inbox is a web app that reveals the red flags in a suspicious message as "ghosts", explains each one and says what to do next. It targets the Kiroween 2026 Costume Contest category, due Dec 5, 4:00 AM Bangladesh time.

**Problem:** Fake mobile-wallet alerts, OTP requests, prize offers and job scams look convincing, and many people can't tell which part is suspicious.

**Users:**

- Bangladeshi mobile-wallet users who receive messages in English, Bangla or Banglish
- Online sellers who handle messages from unknown buyers
- Students and relatives checking a message before replying

## Goals and core flow

The goal is for a first-time user to understand why a message is risky within 30 seconds.

- Deliver a result in under 2 seconds using rules alone
- Work without login
- Ship a live URL, public repo and demo video under 3 minutes

**Not in this version:** inbox or SMS access, browser extension, opening submitted links, user accounts, storing messages.

**Core flow:**

1. The user pastes a message or picks a sample.
2. The app scans it in the browser.
3. Ghosts appear over the suspicious parts.
4. The user taps a ghost to read the explanation.
5. The app shows a risk level and next steps.

## Features

P0 features must ship; P1 features are added only after the P0 set is deployed.

| Priority | Feature | Done when |
| --- | --- | --- |
| P0 | Paste box and 3 made-up samples | One tap loads a sample and scans it |
| P0 | Rule-based scanner | It returns each flag with its position in the text |
| P0 | Ghost highlights | Each flag is highlighted and opens a plain explanation |
| P0 | Risk level | Shows High, Medium or No known red flags, with reasons |
| P0 | Next-step panel | Advice matches the flags found |
| P0 | Mobile layout | The full flow works at 360 px width |
| P1 | AI explanation | If it fails or times out, rule results still show |
| P1 | Bangla interface toggle | Labels and explanations switch language |
| P1 | Shareable warning card | The card omits phone numbers and links |

## Detection, scoring and safety

A transparent point score decides the risk level; these weights are a starting proposal to tune against test messages.

| Red flag | Examples in English, Bangla and Banglish | Points |
| --- | --- | --- |
| Asks for OTP, PIN or password | Request to send or confirm a code | 60 |
| Suspicious link | Look-alike domain, IP address, shortener, punycode | 35 |
| Advance payment | Fee to claim a prize or job | 35 |
| Unexpected reward | Lottery, cashback, gift | 20 |
| Urgency or threat | Account will be blocked today | 20 |
| Impersonation | Claims to be a wallet, bank or courier | 15 |

A score of 60 or more is High, 1–59 is Medium, and 0 is "No known red flags". Scores cap at 100, and each flag type counts once. A warning such as "never share your OTP" must not trigger the OTP flag.

**Safety rules:**

- Never call a message safe.
- Never open or fetch a submitted link.
- Store no message text.
- Mask phone numbers and codes before any AI call, and tell the user before sending.
- Use only made-up samples, never real case material.

## Design and technical approach

The design is a dark haunted mailroom where one strong ghost reveal does the work and text stays easy to read. Risk is shown in words as well as color, and animation respects the reduced-motion setting.

| Part | Proposed choice |
| --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| Scanner | Pure TypeScript functions running in the browser |
| AI (P1) | One serverless function that keeps the API key private |
| Tests | Vitest, with fast-check for property-based tests |
| Hosting | Vercel or Netlify |

Each finding carries a type, start and end position, points, explanation and advice.

## Kiro usage plan

Kiro use is both a pass/fail gate and part of the score, so keep evidence of each item for the write-up.

| Kiro feature | Use in this project |
| --- | --- |
| Spec | Requirements, design and tasks for the scanner and reveal flow |
| Steering | Safety rules, tone, theme and code style |
| Hook | Run tests when scanner files are saved |
| Property-based tests | Scanner never crashes; positions stay inside the text; score stays 0–100 |

## Timeline, risks and submission

Submit by Friday midnight to keep a 4-hour buffer. Times are Bangladesh time.

| By | Milestone |
| --- | --- |
| Fri 1:00 AM | Devpost registration, repo, spec and steering |
| Fri 6:00 AM | Paste, flags and score working |
| Fri 3:00 PM | Ghost UI, next steps, tests |
| Fri 6:00 PM | Deployed; add P1 only if P0 is stable |
| Fri 9:00 PM | Demo video and Kiro write-up |
| Sat 12:00 AM | Submitted |

| Risk | Response |
| --- | --- |
| Behind at 6:00 AM | Drop all P1 features and extra animation |
| False alarms or misses | Test scam and legitimate samples; state the limits in the app |
| AI unavailable | Show rule-based results |

**Submission checklist:**

- [ ] Public GitHub repo with source, assets and setup instructions
- [ ] Open source license visible in the About section
- [ ] `/.kiro` at the root and not gitignored
- [ ] Live URL free for judges through Jan 29, 2027
- [ ] Text description of features
- [ ] Public YouTube demo under 3 minutes, no unlicensed music or trademarks
- [ ] Write-up on Kiro use
- [ ] All materials in English
- [ ] Disclosure of any pre-existing code
- [ ] Student prize details: LinkedIn, student email, year, degree and school