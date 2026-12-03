import { CheckCircle2, Info } from "lucide-react";
import { FLAG_META } from "../data/flags";
import type { FlagType, ScanResult } from "../scanner/types";

interface NextStepsProps {
  result: ScanResult;
}

const DEFAULT_STEPS = [
  "Even when no red flags match, pause before clicking links or sending money to unfamiliar numbers.",
  "Verify alerts directly inside your official mobile-wallet, bank, or courier app—never from an SMS link.",
  "Never share your OTP, PIN, or password with anyone, including callers claiming to be support.",
];

export function NextSteps({ result }: NextStepsProps) {
  const uniqueTypes: FlagType[] = Array.from(new Set(result.findings.map((f) => f.type)));
  const steps =
    uniqueTypes.length > 0
      ? uniqueTypes.map((type) => ({
          key: type,
          title: FLAG_META[type].label,
          text: FLAG_META[type].advice,
        }))
      : DEFAULT_STEPS.map((text, idx) => ({
          key: `default-${idx}`,
          title: "Stay Cautious",
          text,
        }));

  return (
    <div className="space-y-8">
      <section
        aria-labelledby="next-steps-heading"
        className="rounded-[16px] border border-[#eeeef4] bg-white p-5 sm:p-6 shadow-card"
      >
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[13px] font-semibold bg-[#109457] text-white">
            Action Plan
          </span>
          <h2 id="next-steps-heading" className="text-[18px] sm:text-[22px] font-medium text-[#050038]">
            What to do next
          </h2>
        </div>

        <ul className="space-y-2.5">
          {steps.map((step) => (
            <li
              key={step.key}
              className="flex items-start gap-3 rounded-[12px] border border-[#eeeef4] bg-[#fafafa] p-3.5"
            >
              <CheckCircle2 className="w-4 h-4 text-[#109457] shrink-0 mt-1" aria-hidden="true" />
              <div className="text-[14px] sm:text-[16px] text-[#4c4969] leading-[1.5]">
                <span className="font-medium text-[#050038]">{step.title}: </span>
                {step.text}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-start gap-2.5 rounded-[12px] border border-[#eeeef4] bg-[#f5f5f8] p-3.5 text-[13px] text-[#4c4969] leading-[1.4]">
          <Info className="w-4 h-4 text-[#050038] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <span className="font-medium text-[#050038]">Scanner limits &amp; safety:</span> Haunted
            Inbox runs transparent browser rules across English, Bangla, and Banglish. It never
            guarantees a message is safe, never opens submitted links, and stores zero message text.
          </p>
        </div>
      </section>

      {/* Pastel feature cards echoing Miro's sticky-note palette */}
      <section id="safety-cards" aria-labelledby="how-it-protects-heading">
        <h2
          id="how-it-protects-heading"
          className="text-[22px] sm:text-[28px] font-medium text-[#050038] mb-4"
        >
          Built for fast, safe message triage
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <article className="rounded-[28px] bg-[#ffd02f] text-[#050038] p-6 sm:p-8">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[13px] font-semibold bg-[#fff8d6] text-[#5c4800]">
              Multilingual Rules
            </span>
            <h3 className="mt-4 text-[22px] font-medium leading-[1.3]">
              English, বাংলা &amp; Banglish
            </h3>
            <p className="mt-2 text-[14px] leading-[1.5] text-[#1e1a4d]">
              Normalizes Bangla digits, Unicode, and hidden zero-width tricks while suppressing
              legitimate warnings like &ldquo;never share your OTP&rdquo;.
            </p>
          </article>

          <article className="rounded-[28px] bg-[#ffe7df] text-[#050038] p-6 sm:p-8">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[13px] font-semibold bg-white text-[#7a271a]">
              Zero Execution
            </span>
            <h3 className="mt-4 text-[22px] font-medium leading-[1.3]">
              Unclickable Links Only
            </h3>
            <p className="mt-2 text-[14px] leading-[1.5] text-[#1e1a4d]">
              Suspicious URLs, IP links, and shorteners are inspected strictly as plain text strings
              so one accidental tap never opens a phishing page.
            </p>
          </article>

          <article className="rounded-[28px] bg-[#dcf7f3] text-[#050038] p-6 sm:p-8">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[13px] font-semibold bg-white text-[#0f574f]">
              Private by Design
            </span>
            <h3 className="mt-4 text-[22px] font-medium leading-[1.3]">
              No Login, No Storage
            </h3>
            <p className="mt-2 text-[14px] leading-[1.5] text-[#1e1a4d]">
              Every scan runs locally in under 2 seconds. Nothing you paste is saved to browser
              storage or sent to a database.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
