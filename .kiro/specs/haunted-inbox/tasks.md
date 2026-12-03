# Haunted Inbox — Implementation Tasks

- [x] Initialize Vite + React + TypeScript + Tailwind + Vitest + fast-check
- [x] Author `.kiro/steering`, `.kiro/specs`, and `.kiro/hooks`
- [x] Implement scanner types, normalizer with index mapping, and scorer
- [x] Implement 6 multilingual rules (`credential_request` with negation guard, `suspicious_link`, `advance_payment`, `unexpected_reward`, `urgency_threat`, `impersonation`)
- [x] Implement `maskMessage` and made-up sample dataset
- [x] Write unit tests, negation tests, and `fast-check` property-based tests
- [x] Build Dark Haunted Mailroom UI (`MessageInput`, `RiskBadge`, `GhostText`, `GhostInspector`, `NextSteps`)
- [x] Verify tests and production build
- [x] Add consent-gated P1 AI explanation endpoint (`api/explain.ts`) and UI panel (`AiExplainPanel`)
- [x] Add P1 Bangla UI toggle (`EN / বাংলা`) and shareable warning card (`ShareWarningCard`) omitting phones/links
- [ ] Verify 360 px mobile layout & reduced motion in browser
- [ ] Deploy to Vercel and complete Kiroween submission assets (demo video, Devpost write-up)
