---
inclusion: always
---

# Haunted Inbox — Theme & Accessibility Steering

1. **Halloween × Frankenstein Laboratory Aesthetic:**
   - Pitch obsidian canvas (`#08070A`), elevated stitched specimen plates (`#121016` with `1px dashed #2E2A38` suture borders and corner bolt rivets), Bone White primary text (`#F5F2EB`), and Graveyard Mist metadata (`#9A93A6`).
   - Primary Jack-o'-Lantern CTA (`#E25518`, hover `#FF6A26` with warm amber glow); bio-electric Frankenstein lime (`#7CFF4E` / `#39FF14`) reserved for status pulses, AI Stitch-Engine sparks, and reanimated indicators.
   - Gothic serif display (`Cinzel Decorative`) paired with legible sans-serif (`Space Grotesk`, `Inter`, `Noto Sans Bengali`) and `JetBrains Mono`.
2. **Procedural Three.js Diorama:** Hero backdrop renders a procedural Three.js graveyard & Tesla-coil diorama (`createGraveyardDioramaModel`) with zero external texture packs and automatic static-frame pause under `prefers-reduced-motion: reduce`.
3. **No Color-Only Status:** Always combine color with plain-text risk labels (`High Risk`, `Medium Risk`, `No known red flags`), icons, and numeric scores (`0–100`).
4. **360 px Mobile-First:** Full paste -> scan -> ghost reveal -> next-steps flow must work at `360px` viewport width with zero horizontal overflow and `>= 44px` tap targets.
5. **Safe DOM Rendering:** Always render user-supplied text as React text nodes, never via `dangerouslySetInnerHTML`.
