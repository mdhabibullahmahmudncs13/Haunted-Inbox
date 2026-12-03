---
inclusion: always
---

# Haunted Inbox — Safety & Privacy Steering

These rules are non-negotiable across all scanner logic, UI components, data samples, and optional API handlers:

1. **Never Call Any Message "Safe":** Even when `score === 0`, display `"No known red flags"` alongside an explicit note that unfamiliar or new scams may not be caught by rules.
2. **Never Open, Fetch, or Linkify Submitted URLs:** Parse links strictly as strings. Never render `<a href=...>` for user-submitted URLs, never prefetch, and never expand shorteners.
3. **Zero Message Storage:** Do not persist pasted message text to `localStorage`, `sessionStorage`, IndexedDB, cookies, analytics, or server logs.
4. **Mask Before Any External/AI Call or Sharing (P1):** Mask phone numbers, OTP/PIN codes, and long numeric identifiers via `maskMessage()` and show the masked text for explicit user consent before sending anything off-device.
5. **Made-Up Samples Only:** All built-in demo messages and test fixtures must be synthetic/fictional. Never include real victim messages, real phone numbers, or active malicious links.
