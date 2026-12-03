import type { FlagType } from "../scanner/types";

export interface FlagMeta {
  type: FlagType;
  points: number;
  label: string;
  ghostTitle: string;
  explanation: string;
  advice: string;
}

export const FLAG_META: Record<FlagType, FlagMeta> = {
  credential_request: {
    type: "credential_request",
    points: 60,
    label: "OTP / PIN Request",
    ghostTitle: "The PIN-Snatcher Ghost",
    explanation:
      "This part asks you to share, reply with, or enter an OTP, PIN, or password. Real mobile wallets, banks, and couriers never ask for your secret code by message or call.",
    advice:
      "Never share your OTP, PIN, or password with anyone—even if they sound official. Close the message and check your balance only inside the official app.",
  },
  suspicious_link: {
    type: "suspicious_link",
    points: 35,
    label: "Suspicious Link",
    ghostTitle: "The Phantom Link",
    explanation:
      "This looks like a shortened, misspelled, IP-based, or look-alike web link. Scammers use fake pages to steal wallet PINs or install harmful apps.",
    advice:
      "Do not tap or open the link. If you want to verify an alert, open the official app yourself or type the verified website address manually.",
  },
  advance_payment: {
    type: "advance_payment",
    points: 35,
    label: "Advance Payment Demand",
    ghostTitle: "The Tollbooth Spectre",
    explanation:
      "This asks you to pay a fee, tax, charge, or deposit upfront to unlock a prize, job, loan, or parcel. Legitimate rewards never require sending money first.",
    advice:
      "Do not send any money, 'processing fee', or mobile-wallet cash-in to claim a prize, job, or delivery.",
  },
  unexpected_reward: {
    type: "unexpected_reward",
    points: 20,
    label: "Unexpected Reward",
    ghostTitle: "The Mirage Prize",
    explanation:
      "This promises an unexpected lottery win, bonus, cashback, or gift. Attackers use excitement to make you act quickly before checking the sender.",
    advice:
      "Treat surprise prizes and big cashbacks as bait unless you can confirm them inside an official app notification you already trust.",
  },
  urgency_threat: {
    type: "urgency_threat",
    points: 20,
    label: "Urgency or Threat",
    ghostTitle: "The Clock-Tick Phantom",
    explanation:
      "This creates panic by threatening an immediate account block, suspension, or missed deadline today. Pressure tactics try to stop you from verifying.",
    advice:
      "Pause and ignore the countdown. Verify your account status directly through the official app or official helpline before doing anything.",
  },
  impersonation: {
    type: "impersonation",
    points: 15,
    label: "Impersonation Claim",
    ghostTitle: "The Masking Spirit",
    explanation:
      "This claims to come from a known mobile wallet, bank, courier, or support desk. Anyone can type a trusted brand name into an SMS or chat message.",
    advice:
      "Never trust a sender name or claim on its own. Contact the organization using the helpline printed inside your official app or card.",
  },
};
