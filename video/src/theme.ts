import { Easing } from "remotion";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadNotoSansBengali } from "@remotion/google-fonts/NotoSansBengali";

const spaceGrotesk = loadSpaceGrotesk("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});
const inter = loadInter("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});
const jetbrainsMono = loadJetBrainsMono("normal", {
  weights: ["400", "500"],
  subsets: ["latin"],
});
const notoBengali = loadNotoSansBengali("normal", {
  weights: ["400", "500", "600"],
  subsets: ["bengali"],
});

export const theme = {
  colors: {
    bg: "#090A10",
    bgAlt: "#121523",
    surface: "#171C2E",
    surfaceLight: "#FFFFFF",
    surfaceSoft: "#F5F5F8",
    inkDark: "#050038",
    inkSlate: "#4C4969",
    borderSubtle: "rgba(255, 255, 255, 0.10)",
    borderLight: "#E2E0EC",
    primary: "#7C3AED", // Hero color — max one glowing element per frame
    accent: "#22D3EE", // Secondary spectral cyan accent
    canary: "#FFD02F", // Haunted Inbox / Miro brand wordmark badge
    danger: "#FB7185",
    dangerBg: "rgba(251, 113, 133, 0.16)",
    warning: "#FBBF24",
    warningBg: "rgba(251, 191, 36, 0.16)",
    neutralSafe: "#2DD4BF",
    neutralSafeBg: "rgba(45, 212, 191, 0.14)",
    text: "#F4F4F5",
    textDim: "#A1A1AA",
    glow: "rgba(124, 58, 237, 0.42)",
    accentGlow: "rgba(34, 211, 238, 0.35)",
  },
  fonts: {
    display: `${spaceGrotesk.fontFamily}, ${notoBengali.fontFamily}, sans-serif`,
    body: `${inter.fontFamily}, ${notoBengali.fontFamily}, sans-serif`,
    mono: `${jetbrainsMono.fontFamily}, ${notoBengali.fontFamily}, monospace`,
  },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1),
    inOut: Easing.bezier(0.83, 0, 0.17, 1),
    in: Easing.bezier(0.7, 0, 0.84, 0),
  },
  spring: {
    snappy: { damping: 14, stiffness: 160, mass: 0.6 },
    smooth: { damping: 20, stiffness: 90, mass: 1 },
    bouncy: { damping: 11, stiffness: 170, mass: 0.7 },
  },
} as const;
