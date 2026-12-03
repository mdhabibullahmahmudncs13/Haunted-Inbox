export interface SampleMessage {
  id: string;
  label: string;
  language: string;
  text: string;
}

/**
 * Strictly made-up synthetic samples for testing and demo use.
 * Contains no real victim data, real brand trademarks, real phone numbers, or live malicious domains.
 */
export const SAMPLE_MESSAGES: SampleMessage[] = [
  {
    id: "banglish-wallet",
    label: "Banglish Wallet Alert",
    language: "Banglish",
    text: "Mobile Wallet Customer Care: Apnar account ajkei block hoye jabe! Verify korte ekhoni https://wallet-kyc-example.xyz e login korun ebong apnar 4-digit PIN ar OTP pathan. Helpline: 01700000000",
  },
  {
    id: "bangla-prize",
    label: "Bangla Prize Offer",
    language: "Bangla",
    text: "অভিনন্দন! Mobile Wallet Head Office থেকে আপনি ২ লাখ টাকা লটারি জিতেছেন। পুরস্কার পেতে হলে আগে ৫০০ টাকা রেজিস্ট্রেশন ফি পাঠাতে হবে এবং আপনার পিন নম্বর দিন।",
  },
  {
    id: "english-courier",
    label: "Urgent Courier Link",
    language: "English",
    text: "Courier Customer Care: Your parcel is on hold. Pay a small delivery fee upfront within 2 hours or legal action will be taken. Confirm at http://bit.ly/3example-track",
  },
];
