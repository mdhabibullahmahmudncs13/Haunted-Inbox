---
inclusion: always
---

# Haunted Inbox — Theme & Accessibility Steering

1. **Follow `docs/DESIGN.md` Visual System:**
   - Stark white canvas (`#ffffff`) with deep indigo-black ink (`#050038`) as primary CTA and text.
   - Reserve canary yellow (`#ffd02f`) strictly for the brand wordmark, top promo banner badge, and yellow-tag chips—never as primary CTA or large background surfaces.
   - Use pill buttons (`rounded-full`), pastel sticky-note/feature cards (`28px` radius), whiteboard inspection mockups (`16px` radius + subtle `rgba(5, 0, 56, 0.08)` shadow), and the `400 / 500 / 600` font-weight scale (never `700`).
2. **Multilingual Script Clarity:** Include `"Noto Sans"` and `"Noto Sans Bengali"` in body/input font stacks and keep inspected message text at `>= 16px` so English, Bangla, and Banglish characters remain sharp.
3. **No Color-Only Status:** Always combine color with plain-text risk labels (`High Risk`, `Medium Risk`, `No known red flags`), icons, and numeric scores (`0–100`).
4. **Reduced Motion Support:** Wrap all ghost animations so `@media (prefers-reduced-motion: reduce)` disables continuous motion cleanly.
5. **360 px Mobile-First:** Full paste -> scan -> ghost reveal -> next-steps flow must work at `360px` viewport width with zero horizontal overflow and `>= 44px` tap targets.
6. **Safe DOM Rendering:** Always render user-supplied text as React text nodes, never via `dangerouslySetInnerHTML`.
