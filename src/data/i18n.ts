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
    brandName: "Haunted-Inbox",
    navInbox: "Inbox",
    navCrypt: "Crypt / Archive",
    navLabRules: "Lab Rules",
    navExorcise: "Exorcise Spam",
    noLogin: "No login needed",
    navCta: "Enter Lab",
    heroTitle: "Reanimate & Exorcise Every Suspicious Message",
    heroSubtitle:
      "Inspect English, Bangla, and Banglish scam alerts inside Frankenstein's triage lab. Unmask hidden ghosts in seconds with zero message storage.",
    heroPrimaryCta: "Summon Inbox",
    heroSecondaryCta: "Try Bangla Specimen",
    inputStep: "Specimen Tray",
    inputHeading: "Paste a suspicious message or reanimate a sample",
    inputPrivacy: "Browser-only • Nothing stored",
    samplesLabel:
      "Made-up lab specimens (English, Bangla & Banglish) — tap once to summon & scan:",
    inputPlaceholder:
      "Paste an SMS, WhatsApp, or Messenger alert in English, বাংলা, or Banglish...",
    charsSuffix: "characters • Links are never opened or made clickable",
    clearBtn: "Incinerate",
    scanBtn: "Reanimate & Scan",
    riskHighTitle: "High Risk",
    riskHighTag: "Cursed",
    riskHighSub: "Strong scam signals detected. Do not reply, pay, or share codes.",
    riskMedTitle: "Medium Risk",
    riskMedTag: "Zombified",
    riskMedSub: "Suspicious signs found. Verify through an official app before acting.",
    riskNoneTitle: "No known red flags",
    riskNoneTag: "Unflagged",
    riskNoneSub:
      "Our rules found no known red flags here—never treat any unexpected message as guaranteed safe.",
    exorciseBtn: "Exorcise",
    scoreLabel: "Voltage",
    boardHeading: "Specimen Reading Pane",
    ghostSingular: "ghost",
    ghostPlural: "ghosts",
    foundWord: "detected",
    inspectorHeading: "Frankenstein's Stitch-Engine",
    inspectorEmptyWithFlags:
      "Tap any glowing suture span on the specimen pane to stitch together why it was flagged.",
    inspectorEmptyNone:
      "No ghosts surfaced on this specimen. Still verify unexpected links, numbers, or urgent requests independently.",
    inspectorWhatToDo: "Lab Countermeasure",
    ptsSuffix: "pts",
    actionPlanBadge: "Exorcise Protocol",
    nextStepsHeading: "What to do next",
    stayCautiousTitle: "Stay Vigilant",
    defaultSteps: [
      "Even when no red flags match, pause before clicking links or sending money to unfamiliar numbers.",
      "Verify alerts directly inside your official mobile-wallet, bank, or courier app—never from an SMS link.",
      "Never share your OTP, PIN, or password with anyone, including callers claiming to be support.",
    ],
    limitsLabel: "Lab limits & safety:",
    limitsBody:
      "Haunted-Inbox runs transparent browser rules across English, Bangla, and Banglish. It never guarantees a message is safe, never opens submitted links, and stores zero message text.",
    protectsHeading: "Laboratory Safeguards",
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
    aiBadge: "Stitch-Engine AI",
    aiHeading: "Fragmented Context & AI Summary",
    aiPrivacyBadge: "Masked & Consent-Only",
    aiDesc:
      "Nothing leaves the lab automatically. Review the stitched masked specimen below before firing /api/explain. AI cannot change your score or mark any message safe.",
    aiPreviewLabel: "Masked specimen ready for transmission",
    aiConsentText: "I inspected the masked specimen above and consent to send it to",
    aiBtnIdle: "Spark AI Stitch-Engine",
    aiBtnLoading: "Channeling lightning...",
    aiSummaryLabel: "Stitched AI Triage Summary",
    aiUnavailableFallback:
      "AI Stitch-Engine is offline right now. Your rule-based ghost findings above remain active.",
    aiTimeoutFallback:
      "AI request timed out or could not reach /api/explain. Rule-based results above remain active.",
    shareBadge: "Crypt Quarantine Card",
    shareHeading: "Warn friends or family safely",
    shareSub:
      "Phone numbers, numeric codes, and web links are automatically stripped so you never forward a dangerous link or personal number.",
    shareCopyBtn: "Copy Warning Text",
    shareCopiedBtn: "Copied!",
    shareDownloadBtn: "Download Card PNG",
    shareFlagsLabel: "Detected red flags",
    shareNoFlagsLabel: "No known red flags matched (still verify independently)",
    shareExcerptLabel: "Masked specimen excerpt",
    footerTagline: "Halloween × Frankenstein scam inspection lab for English, Bangla, and Banglish.",
    footerColFlags: "Cursed Signals",
    footerColSafety: "Lab Rules",
    footerColProject: "Kiroween 2026",
  },
  bn: {
    promoBadge: "কিরোউইন ২০২৬",
    promoText: "ইংরেজি, বাংলা ও বাংলিশ মেসেজের স্ক্যাম চিহ্ন যাচাই করুন—সম্পূর্ণ আপনার ব্রাউজারেই।",
    brandName: "হন্টেড-ইনবক্স",
    navInbox: "ইনবক্স",
    navCrypt: "আর্কাইভ",
    navLabRules: "ল্যাব নিয়ম",
    navExorcise: "স্প্যাম দমন",
    noLogin: "লগইন লাগবে না",
    navCta: "ল্যাবে প্রবেশ",
    heroTitle: "সন্দেহজনক মেসেজের লুকানো ভূতগুলো খুঁজে বের করুন",
    heroSubtitle:
      "ফ্র্যাংকেনস্টাইন ট্রায়াজ ল্যাবে ইংরেজি, বাংলা ও বাংলিশ স্ক্যাম মেসেজ পরীক্ষা করুন—কোনো তথ্য সংরক্ষণ ছাড়াই।",
    heroPrimaryCta: "ইনবক্স চালু করুন",
    heroSecondaryCta: "বাংলা নমুনা দেখুন",
    inputStep: "নমুনা ট্রে",
    inputHeading: "সন্দেহজনক মেসেজ পেস্ট করুন বা নমুনা বেছে নিন",
    inputPrivacy: "শুধু ব্রাউজারে চলে • সংরক্ষণ হয় না",
    samplesLabel: "বানানো নমুনা (ইংরেজি, বাংলা ও বাংলিশ) — এক ট্যাপেই লোড ও স্ক্যান হবে:",
    inputPlaceholder:
      "ইংরেজি, বাংলা বা বাংলিশে পাওয়া এসএমএস, হোয়াটসঅ্যাপ বা মেসেঞ্জার বার্তা এখানে পেস্ট করুন...",
    charsSuffix: "অক্ষর • কোনো লিংক কখনো খোলা বা ক্লিকেবল করা হয় না",
    clearBtn: "পুড়িয়ে ফেলুন",
    scanBtn: "ভূত খুঁজুন",
    riskHighTitle: "উচ্চ ঝুঁকি",
    riskHighTag: "অভিশপ্ত",
    riskHighSub: "শক্তিশালী স্ক্যাম লক্ষণ পাওয়া গেছে। উত্তর দেবেন না, টাকা বা কোড পাঠাবেন না।",
    riskMedTitle: "মাঝারি ঝুঁকি",
    riskMedTag: "সন্দেহজনক",
    riskMedSub: "সন্দেহজনক লক্ষণ রয়েছে। কোনো পদক্ষেপ নেওয়ার আগে অফিশিয়াল অ্যাপে যাচাই করুন।",
    riskNoneTitle: "কোনো পরিচিত রেড ফ্ল্যাগ নেই",
    riskNoneTag: "অচিহ্নিত",
    riskNoneSub:
      "আমাদের নিয়মে পরিচিত কোনো রেড ফ্ল্যাগ ধরা পড়েনি—তবে অপ্রত্যাশিত কোনো মেসেজকে কখনোই শতভাগ নিরাপদ ধরে নেবেন না।",
    exorciseBtn: "নিরাপদ পদক্ষেপ",
    scoreLabel: "ভোল্টেজ",
    boardHeading: "নমুনা পাঠ প্যানেল",
    ghostSingular: "টি ভূত",
    ghostPlural: "টি ভূত",
    foundWord: "শনাক্ত",
    inspectorHeading: "ফ্র্যাংকেনস্টাইনের স্টিচ-ইঞ্জিন",
    inspectorEmptyWithFlags:
      "কেন ফ্ল্যাগ করা হয়েছে তা জানতে নমুনা প্যানেলের যেকোনো হাইলাইটে ট্যাপ করুন।",
    inspectorEmptyNone:
      "এই নমুনায় কোনো ভূত পাওয়া যায়নি। তবুও অজানা লিংক, নম্বর বা জরুরি অনুরোধ যাচাই করে নিন।",
    inspectorWhatToDo: "ল্যাব প্রতিকার",
    ptsSuffix: "পয়েন্ট",
    actionPlanBadge: "প্রতিকার প্রোটোকল",
    nextStepsHeading: "এখন কী করবেন",
    stayCautiousTitle: "সতর্ক থাকুন",
    defaultSteps: [
      "কোনো রেড ফ্ল্যাগ না মিললেও অজানা লিংকে ক্লিক বা অপরিচিত নম্বরে টাকা পাঠানোর আগে থামুন।",
      "এসএমএসের লিংকের বদলে সরাসরি অফিশিয়াল মোবাইল ওয়ালেট, ব্যাংক বা কুরিয়ার অ্যাপে গিয়ে যাচাই করুন।",
      "সাপোর্ট পরিচয় দিলেও কখনো কাউকে ওটিপি, পিন বা পাসওয়ার্ড দেবেন না।",
    ],
    limitsLabel: "ল্যাবের সীমাবদ্ধতা ও নিরাপত্তা:",
    limitsBody:
      "হন্টেড-ইনবক্স ইংরেজি, বাংলা ও বাংলিশে ব্রাউজার-ভিত্তিক নিয়ম ব্যবহার করে। এটি কখনো কোনো মেসেজকে নিরাপদ ঘোষণা করে না, লিংক খোলে না এবং কোনো টেক্সট সংরক্ষণ করে না।",
    protectsHeading: "ল্যাবরেটরি সুরক্ষা ব্যবস্থা",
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
    aiBadge: "স্টিচ-ইঞ্জিন এআই",
    aiHeading: "এআই সারাংশ ও প্রসঙ্গ সংযোজন",
    aiPrivacyBadge: "মাস্ক করা ও সম্মতি-সাপেক্ষ",
    aiDesc:
      "স্বয়ংক্রিয়ভাবে কিছুই পাঠানো হয় না। পাঠানোর আগে নিচের মাস্ক করা টেক্সট দেখে নিন। এআই আপনার ঝুঁকি স্কোর বদলাতে বা কোনো মেসেজকে নিরাপদ বলতে পারে না।",
    aiPreviewLabel: "যে মাস্ক করা টেক্সট পাঠানো হবে",
    aiConsentText: "আমি উপরের মাস্ক করা টেক্সট দেখেছি এবং পাঠাতে সম্মত আছি:",
    aiBtnIdle: "স্টিচ-ইঞ্জিন এআই চালু করুন",
    aiBtnLoading: "বিদ্যুৎ প্রবাহ চলছে...",
    aiSummaryLabel: "এআই ট্রায়াজ সারাংশ",
    aiUnavailableFallback:
      "এই মুহূর্তে এআই স্টিচ-ইঞ্জিন পাওয়া যাচ্ছে না। উপরের রুল-ভিত্তিক ফলাফল ও করণীয় সক্রিয় রয়েছে।",
    aiTimeoutFallback:
      "এআই অনুরোধে সময় বেশি লেগেছে বা /api/explain-এ পৌঁছানো যায়নি। উপরের রুল-ভিত্তিক ফলাফল সক্রিয় রয়েছে।",
    shareBadge: "সতর্কতা কার্ড",
    shareHeading: "পরিবার ও বন্ধুদের নিরাপদভাবে সতর্ক করুন",
    shareSub:
      "ফোন নম্বর, গোপন সংখ্যা ও ওয়েব লিংক স্বয়ংক্রিয়ভাবে বাদ দেওয়া হয়, যাতে বিপজ্জনক লিংক বা ব্যক্তিগত নম্বর ছড়িয়ে না পড়ে।",
    shareCopyBtn: "সতর্কতা টেক্সট কপি করুন",
    shareCopiedBtn: "কপি হয়েছে!",
    shareDownloadBtn: "কার্ড PNG ডাউনলোড",
    shareFlagsLabel: "শনাক্ত হওয়া রেড ফ্ল্যাগ",
    shareNoFlagsLabel: "কোনো পরিচিত রেড ফ্ল্যাগ মেলেনি (তবুও নিজে যাচাই করুন)",
    shareExcerptLabel: "মাস্ক করা মেসেজের অংশ",
    footerTagline: "ইংরেজি, বাংলা ও বাংলিশ মেসেজের হ্যালোইন × ফ্র্যাংকেনস্টাইন স্ক্যাম যাচাই ল্যাব।",
    footerColFlags: "অভিশপ্ত লক্ষণ",
    footerColSafety: "ল্যাব নিয়ম",
    footerColProject: "কিরোউইন ২০২৬",
  },
} as const;
