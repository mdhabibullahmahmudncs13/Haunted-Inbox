import { FLAG_META } from "./flags";
import type { FlagType } from "../scanner/types";

export type UiLang = "en" | "bn";

export interface LocalizedFlagMeta {
  label: string;
  ghostTitle: string;
  explanation: string;
  advice: string;
}

const BN_FLAG_META: Record<FlagType, LocalizedFlagMeta> = {
  credential_request: {
    label: "ওটিপি / পিন চাওয়া হয়েছে",
    ghostTitle: "পিন-শিকারি ভূত",
    explanation:
      "এখানে আপনার ওটিপি, পিন বা পাসওয়ার্ড পাঠাতে বা লিখতে বলা হয়েছে। কোনো আসল মোবাইল ওয়ালেট, ব্যাংক বা কুরিয়ার কখনো মেসেজ বা কলে গোপন কোড চায় না।",
    advice:
      "কাউকে কখনো ওটিপি, পিন বা পাসওয়ার্ড দেবেন না—অফিশিয়াল পরিচয়ে বললেও নয়। মেসেজটি বন্ধ করে শুধু অফিশিয়াল অ্যাপে গিয়ে ব্যালেন্স বা নোটিফিকেশন দেখুন।",
  },
  suspicious_link: {
    label: "সন্দেহজনক লিংক",
    ghostTitle: "ভুয়া লিংকের ভূত",
    explanation:
      "এটি শর্টেন করা, বানান বদলানো, আইপি-ভিত্তিক বা নকল ওয়েব লিংক হতে পারে। প্রতারকরা ভুয়া পেজ খুলে পিন বা ওটিপি চুরি করে।",
    advice:
      "লিংকটিতে ট্যাপ বা ক্লিক করবেন না। যাচাই করতে চাইলে নিজে অফিশিয়াল অ্যাপ খুলুন অথবা পরিচিত ওয়েব ঠিকানা নিজে টাইপ করে দেখুন।",
  },
  advance_payment: {
    label: "আগে টাকা বা ফি দাবি",
    ghostTitle: "অগ্রিম ফির ভূত",
    explanation:
      "পুরস্কার, চাকরি, লোন বা পার্সেল পাওয়ার আগে রেজিস্ট্রেশন ফি, চার্জ বা ট্যাক্স পাঠাতে বলা হয়েছে। আসল পুরস্কার পেতে কখনো আগে টাকা দিতে হয় না।",
    advice:
      "পুরস্কার, ডেলিভারি বা বোনাস তুলতে কোনো ফি, চার্জ বা অগ্রিম টাকা পাঠাবেন না।",
  },
  unexpected_reward: {
    label: "অপ্রত্যাশিত পুরস্কারের লোভ",
    ghostTitle: "মরীচিকা পুরস্কার",
    explanation:
      "হঠাৎ লটারি, বোনাস, ক্যাশব্যাক বা উপহার জেতার কথা বলে উত্তেজনা তৈরি করা হয়েছে, যাতে যাচাই করার আগেই আপনি তাড়াহুড়ো করেন।",
    advice:
      "অজানা মেসেজের পুরস্কার বা বড় ক্যাশব্যাককে সন্দেহের চোখে দেখুন এবং অফিশিয়াল অ্যাপের ভেতরের নোটিফিকেশন ছাড়া বিশ্বাস করবেন না।",
  },
  urgency_threat: {
    label: "তাড়াহুড়ো বা অ্যাকাউন্ট ব্লকের ভয়",
    ghostTitle: "সময়-চাপের ভূত",
    explanation:
      "আজই অ্যাকাউন্ট বন্ধ বা ব্লক হয়ে যাবে বলে ভয় দেখিয়ে আপনাকে না ভেবেই পদক্ষেপ নিতে বাধ্য করার চেষ্টা করা হয়েছে।",
    advice:
      "ভয় পেয়ে তাড়াহুড়ো করবেন না। কোনো পদক্ষেপ নেওয়ার আগে অফিশিয়াল অ্যাপ বা অফিশিয়াল হেল্পলাইনে যোগাযোগ করে নিশ্চিত হোন।",
  },
  impersonation: {
    label: "ভুয়া প্রতিষ্ঠানের পরিচয় দাবি",
    ghostTitle: "মুখোশধারী ভূত",
    explanation:
      "এখানে পরিচিত মোবাইল ওয়ালেট, ব্যাংক, কুরিয়ার বা সাপোর্ট টিমের নাম ব্যবহার করা হয়েছে। যে কেউ এসএমএস বা চ্যাটে পরিচিত নাম লিখে পাঠাতে পারে।",
    advice:
      "শুধু মেসেজের নাম বা পরিচয় দেখে বিশ্বাস করবেন না। আপনার কার্ড বা অফিশিয়াল অ্যাপে থাকা হেল্পলাইন নম্বরে নিজে কল করুন।",
  },
};

export function getLocalizedFlagMeta(type: FlagType, lang: UiLang): LocalizedFlagMeta {
  if (lang === "bn") {
    return BN_FLAG_META[type];
  }
  const en = FLAG_META[type];
  return {
    label: en.label,
    ghostTitle: en.ghostTitle,
    explanation: en.explanation,
    advice: en.advice,
  };
}

export const UI_COPY = {
  en: {
    promoBadge: "KIROWEEN 2026",
    promoText: "Instant scam red-flag inspection in English, বাংলা & Banglish — 100% in your browser.",
    brandName: "Haunted Inbox",
    navScanner: "Scanner",
    navHowItWorks: "How it works",
    navSafety: "Safety rules",
    noLogin: "No login needed",
    navCta: "Scan a message",
    heroTitle: "Spot the ghosts hiding in suspicious messages",
    heroSubtitle:
      "Paste a wallet alert, prize SMS, or courier link. Haunted Inbox highlights every red flag on the board, explains the trap, and tells you what to do next in under 30 seconds.",
    heroPrimaryCta: "Inspect a message",
    heroSecondaryCta: "Try Bangla sample",
    inputStep: "Step 1",
    inputHeading: "Paste a suspicious message or try a sample",
    inputPrivacy: "Browser-only • Nothing stored",
    samplesLabel:
      "Made-up samples (English, Bangla & Banglish) — tap once to load and reveal ghosts:",
    inputPlaceholder:
      "Paste an SMS, WhatsApp, or Messenger alert in English, বাংলা, or Banglish...",
    charsSuffix: "characters • Links are never opened or made clickable",
    clearBtn: "Clear",
    scanBtn: "Scan for Ghosts",
    riskHighTitle: "High Risk",
    riskHighSub: "Strong scam signals detected. Do not reply, pay, or share codes.",
    riskMedTitle: "Medium Risk",
    riskMedSub: "Suspicious signs found. Verify through an official app before acting.",
    riskNoneTitle: "No known red flags",
    riskNoneSub:
      "Our rules found no known red flags here—never treat any unexpected message as guaranteed safe.",
    scoreLabel: "Score",
    boardHeading: "Inspected Message Board",
    ghostSingular: "ghost",
    ghostPlural: "ghosts",
    foundWord: "found",
    inspectorHeading: "Ghost Explanation",
    inspectorEmptyWithFlags:
      "Tap any sticky highlight on the message board to inspect why it was flagged.",
    inspectorEmptyNone:
      "No ghosts appeared for this message. Still verify unexpected links, phone numbers, or urgent requests before replying.",
    inspectorWhatToDo: "What to do for this flag",
    ptsSuffix: "pts",
    actionPlanBadge: "Action Plan",
    nextStepsHeading: "What to do next",
    stayCautiousTitle: "Stay Cautious",
    defaultSteps: [
      "Even when no red flags match, pause before clicking links or sending money to unfamiliar numbers.",
      "Verify alerts directly inside your official mobile-wallet, bank, or courier app—never from an SMS link.",
      "Never share your OTP, PIN, or password with anyone, including callers claiming to be support.",
    ],
    limitsLabel: "Scanner limits & safety:",
    limitsBody:
      "Haunted Inbox runs transparent browser rules across English, Bangla, and Banglish. It never guarantees a message is safe, never opens submitted links, and stores zero message text.",
    protectsHeading: "Built for fast, safe message triage",
    cards: [
      {
        badge: "Multilingual Rules",
        title: "English, বাংলা & Banglish",
        body: 'Normalizes Bangla digits, Unicode, and hidden zero-width tricks while suppressing legitimate warnings like "never share your OTP".',
      },
      {
        badge: "Zero Execution",
        title: "Unclickable Links Only",
        body: "Suspicious URLs, IP links, and shorteners are inspected strictly as plain text strings so one accidental tap never opens a phishing page.",
      },
      {
        badge: "Private by Design",
        title: "No Login, No Storage",
        body: "Every scan runs locally in under 2 seconds. Nothing you paste is saved to browser storage or sent to a database.",
      },
    ],
    aiBadge: "Optional AI Summary",
    aiHeading: "Get a second-opinion explanation",
    aiPrivacyBadge: "Masked & Consent-Only",
    aiDesc:
      "Nothing is sent automatically. Review the redacted text below before requesting an AI explanation. AI cannot change your risk score or mark any message safe.",
    aiPreviewLabel: "Exact masked text that would be sent",
    aiConsentText: "I checked the masked text above and want to send it to",
    aiBtnIdle: "Explain Masked Message",
    aiBtnLoading: "Asking AI safely...",
    aiSummaryLabel: "AI Plain-Language Summary",
    aiUnavailableFallback:
      "AI explanation is unavailable right now. Your rule-based ghost findings above remain active.",
    aiTimeoutFallback:
      "AI request timed out or could not reach /api/explain. Rule-based results above remain active.",
    shareBadge: "Shareable Warning Card",
    shareHeading: "Warn friends or family safely",
    shareSub:
      "Phone numbers, numeric codes, and web links are automatically removed so you never forward a dangerous link or personal number.",
    shareCopyBtn: "Copy Warning Text",
    shareCopiedBtn: "Copied!",
    shareDownloadBtn: "Download Card PNG",
    shareFlagsLabel: "Detected red flags",
    shareNoFlagsLabel: "No known red flags matched (still verify independently)",
    shareExcerptLabel: "Masked message excerpt",
    footerTagline: "Browser-only red-flag scanner for English, Bangla, and Banglish messages.",
    footerColFlags: "Red Flags",
    footerColSafety: "Safety Rules",
    footerColProject: "Project",
  },
  bn: {
    promoBadge: "কিরোউইন ২০২৬",
    promoText: "ইংরেজি, বাংলা ও বাংলিশ মেসেজের স্ক্যাম চিহ্ন যাচাই করুন—সম্পূর্ণ আপনার ব্রাউজারেই।",
    brandName: "হন্টেড ইনবক্স",
    navScanner: "স্ক্যানার",
    navHowItWorks: "কীভাবে কাজ করে",
    navSafety: "নিরাপত্তা নিয়ম",
    noLogin: "লগইন লাগবে না",
    navCta: "মেসেজ স্ক্যান করুন",
    heroTitle: "সন্দেহজনক মেসেজের লুকানো ভূতগুলো খুঁজে বের করুন",
    heroSubtitle:
      "ওয়ালেট অ্যালার্ট, পুরস্কারের এসএমএস বা কুরিয়ার লিংক পেস্ট করুন। হন্টেড ইনবক্স প্রতিটি ঝুঁকিপূর্ণ অংশ চিহ্নিত করে সহজ ভাষায় বুঝিয়ে দেয় এবং পরবর্তী করণীয় জানায়।",
    heroPrimaryCta: "মেসেজ পরীক্ষা করুন",
    heroSecondaryCta: "বাংলা নমুনা দেখুন",
    inputStep: "ধাপ ১",
    inputHeading: "সন্দেহজনক মেসেজ পেস্ট করুন বা নমুনা বেছে নিন",
    inputPrivacy: "শুধু ব্রাউজারে চলে • সংরক্ষণ হয় না",
    samplesLabel: "বানানো নমুনা (ইংরেজি, বাংলা ও বাংলিশ) — এক ট্যাপেই লোড ও স্ক্যান হবে:",
    inputPlaceholder: "ইংরেজি, বাংলা বা বাংলিশে পাওয়া এসএমএস, হোয়াটসঅ্যাপ বা মেসেঞ্জার বার্তা এখানে পেস্ট করুন...",
    charsSuffix: "অক্ষর • কোনো লিংক কখনো খোলা বা ক্লিকেবল করা হয় না",
    clearBtn: "মুছুন",
    scanBtn: "ভূত খুঁজুন",
    riskHighTitle: "উচ্চ ঝুঁকি",
    riskHighSub: "শক্তিশালী স্ক্যাম লক্ষণ পাওয়া গেছে। উত্তর দেবেন না, টাকা বা কোড পাঠাবেন না।",
    riskMedTitle: "মাঝারি ঝুঁকি",
    riskMedSub: "সন্দেহজনক লক্ষণ রয়েছে। কোনো পদক্ষেপ নেওয়ার আগে অফিশিয়াল অ্যাপে যাচাই করুন।",
    riskNoneTitle: "কোনো পরিচিত রেড ফ্ল্যাগ নেই",
    riskNoneSub:
      "আমাদের নিয়মে পরিচিত কোনো রেড ফ্ল্যাগ ধরা পড়েনি—তবে অপ্রত্যাশিত কোনো মেসেজকে কখনোই শতভাগ নিরাপদ ধরে নেবেন না।",
    scoreLabel: "স্কোর",
    boardHeading: "পরীক্ষিত মেসেজ বোর্ড",
    ghostSingular: "টি ভূত",
    ghostPlural: "টি ভূত",
    foundWord: "পাওয়া গেছে",
    inspectorHeading: "ভূতের ব্যাখ্যা",
    inspectorEmptyWithFlags:
      "কেন ফ্ল্যাগ করা হয়েছে তা জানতে মেসেজ বোর্ডের যেকোনো হাইলাইটে ট্যাপ করুন।",
    inspectorEmptyNone:
      "এই মেসেজে কোনো ভূত পাওয়া যায়নি। তবুও অজানা লিংক, নম্বর বা জরুরি অনুরোধ যাচাই করে নিন।",
    inspectorWhatToDo: "এই লক্ষণের জন্য করণীয়",
    ptsSuffix: "পয়েন্ট",
    actionPlanBadge: "করণীয়",
    nextStepsHeading: "এখন কী করবেন",
    stayCautiousTitle: "সতর্ক থাকুন",
    defaultSteps: [
      "কোনো রেড ফ্ল্যাগ না মিললেও অজানা লিংকে ক্লিক বা অপরিচিত নম্বরে টাকা পাঠানোর আগে থামুন।",
      "এসএমএসের লিংকের বদলে সরাসরি অফিশিয়াল মোবাইল ওয়ালেট, ব্যাংক বা কুরিয়ার অ্যাপে গিয়ে যাচাই করুন।",
      "সাপোর্ট পরিচয় দিলেও কখনো কাউকে ওটিপি, পিন বা পাসওয়ার্ড দেবেন না।",
    ],
    limitsLabel: "স্ক্যানারের সীমাবদ্ধতা ও নিরাপত্তা:",
    limitsBody:
      "হন্টেড ইনবক্স ইংরেজি, বাংলা ও বাংলিশে ব্রাউজার-ভিত্তিক নিয়ম ব্যবহার করে। এটি কখনো কোনো মেসেজকে নিরাপদ ঘোষণা করে না, লিংক খোলে না এবং কোনো টেক্সট সংরক্ষণ করে না।",
    protectsHeading: "দ্রুত ও নিরাপদ যাচাইয়ের জন্য তৈরি",
    cards: [
      {
        badge: "বহুভাষিক নিয়ম",
        title: "ইংরেজি, বাংলা ও বাংলিশ",
        body: 'বাংলা সংখ্যা, ইউনিকোড এবং লুকানো জিরো-উইডথ অক্ষর স্বাভাবিক করে—পাশাপাশি "কখনো ওটিপি দেবেন না"-এর মতো সতর্কবার্তা বাদ দেয়।',
      },
      {
        badge: "জিরো এক্সিকিউশন",
        title: "লিংক কখনো ক্লিকেবল নয়",
        body: "সন্দেহজনক ইউআরএল, আইপি লিংক ও শর্টনার শুধু সাধারণ টেক্সট হিসেবে পরীক্ষা করা হয়, যাতে ভুল ট্যাপেও ফিশিং পেজ না খোলে।",
      },
      {
        badge: "গোপনীয়তা সুরক্ষিত",
        title: "লগইন নেই, সংরক্ষণ নেই",
        body: "প্রতিটি স্ক্যান ২ সেকেন্ডের কম সময়ে আপনার ব্রাউজারেই চলে। পেস্ট করা কোনো তথ্য সার্ভারে বা স্টোরেজে রাখা হয় না।",
      },
    ],
    aiBadge: "ঐচ্ছিক এআই সারাংশ",
    aiHeading: "এআই থেকে বাড়তি ব্যাখ্যা নিন",
    aiPrivacyBadge: "মাস্ক করা ও সম্মতি-সাপেক্ষ",
    aiDesc:
      "স্বয়ংক্রিয়ভাবে কিছুই পাঠানো হয় না। পাঠানোর আগে নিচের মাস্ক করা টেক্সট দেখে নিন। এআই আপনার ঝুঁকি স্কোর বদলাতে বা কোনো মেসেজকে নিরাপদ বলতে পারে না।",
    aiPreviewLabel: "যে মাস্ক করা টেক্সট পাঠানো হবে",
    aiConsentText: "আমি উপরের মাস্ক করা টেক্সট দেখেছি এবং পাঠাতে সম্মত আছি:",
    aiBtnIdle: "মাস্ক করা মেসেজ ব্যাখ্যা করুন",
    aiBtnLoading: "নিরাপদভাবে এআই-কে জিজ্ঞাসা করা হচ্ছে...",
    aiSummaryLabel: "এআই সহজ ভাষার সারাংশ",
    aiUnavailableFallback:
      "এই মুহূর্তে এআই ব্যাখ্যা পাওয়া যাচ্ছে না। উপরের রুল-ভিত্তিক ফলাফল ও করণীয় সক্রিয় রয়েছে।",
    aiTimeoutFallback:
      "এআই অনুরোধে সময় বেশি লেগেছে বা /api/explain-এ পৌঁছানো যায়নি। উপরের রুল-ভিত্তিক ফলাফল সক্রিয় রয়েছে।",
    shareBadge: "শেয়ারযোগ্য সতর্কতা কার্ড",
    shareHeading: "পরিবার ও বন্ধুদের নিরাপদভাবে সতর্ক করুন",
    shareSub:
      "ফোন নম্বর, গোপন সংখ্যা ও ওয়েব লিংক স্বয়ংক্রিয়ভাবে বাদ দেওয়া হয়, যাতে বিপজ্জনক লিংক বা ব্যক্তিগত নম্বর ছড়িয়ে না পড়ে।",
    shareCopyBtn: "সতর্কতা টেক্সট কপি করুন",
    shareCopiedBtn: "কপি হয়েছে!",
    shareDownloadBtn: "কার্ড PNG ডাউনলোড",
    shareFlagsLabel: "শনাক্ত হওয়া রেড ফ্ল্যাগ",
    shareNoFlagsLabel: "কোনো পরিচিত রেড ফ্ল্যাগ মেলেনি (তবুও নিজে যাচাই করুন)",
    shareExcerptLabel: "মাস্ক করা মেসেজের অংশ",
    footerTagline: "ইংরেজি, বাংলা ও বাংলিশ মেসেজের ব্রাউজার-ভিত্তিক স্ক্যাম যাচাই ডেস্ক।",
    footerColFlags: "রেড ফ্ল্যাগ",
    footerColSafety: "নিরাপত্তা নিয়ম",
    footerColProject: "প্রকল্প",
  },
} as const;
