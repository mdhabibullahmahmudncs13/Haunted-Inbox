import { CheckCircle2, Info } from "lucide-react";
import { getLocalizedFlagMeta, UI_COPY, type UiLang } from "../data/i18n";
import type { FlagType, ScanResult } from "../scanner/types";

interface NextStepsProps {
  result: ScanResult;
  lang: UiLang;
}

export function NextSteps({ result, lang }: NextStepsProps) {
  const copy = UI_COPY[lang];
  const uniqueTypes: FlagType[] = Array.from(new Set(result.findings.map((f) => f.type)));
  const steps =
    uniqueTypes.length > 0
      ? uniqueTypes.map((type) => {
          const meta = getLocalizedFlagMeta(type, lang);
          return {
            key: type,
            title: meta.label,
            text: meta.advice,
          };
        })
      : copy.defaultSteps.map((text, idx) => ({
          key: `default-${idx}`,
          title: copy.stayCautiousTitle,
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
            {copy.actionPlanBadge}
          </span>
          <h2 id="next-steps-heading" className="text-[18px] sm:text-[22px] font-medium text-[#050038]">
            {copy.nextStepsHeading}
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
            <span className="font-medium text-[#050038]">{copy.limitsLabel} </span>
            {copy.limitsBody}
          </p>
        </div>
      </section>

      {/* Pastel feature cards echoing Miro's sticky-note palette */}
      <section id="safety-cards" aria-labelledby="how-it-protects-heading">
        <h2
          id="how-it-protects-heading"
          className="text-[22px] sm:text-[28px] font-medium text-[#050038] mb-4"
        >
          {copy.protectsHeading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <article className="rounded-[28px] bg-[#ffd02f] text-[#050038] p-6 sm:p-8">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[13px] font-semibold bg-[#fff8d6] text-[#5c4800]">
              {copy.cards[0].badge}
            </span>
            <h3 className="mt-4 text-[22px] font-medium leading-[1.3]">{copy.cards[0].title}</h3>
            <p className="mt-2 text-[14px] leading-[1.5] text-[#1e1a4d]">{copy.cards[0].body}</p>
          </article>

          <article className="rounded-[28px] bg-[#ffe7df] text-[#050038] p-6 sm:p-8">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[13px] font-semibold bg-white text-[#7a271a]">
              {copy.cards[1].badge}
            </span>
            <h3 className="mt-4 text-[22px] font-medium leading-[1.3]">{copy.cards[1].title}</h3>
            <p className="mt-2 text-[14px] leading-[1.5] text-[#1e1a4d]">{copy.cards[1].body}</p>
          </article>

          <article className="rounded-[28px] bg-[#dcf7f3] text-[#050038] p-6 sm:p-8">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[13px] font-semibold bg-white text-[#0f574f]">
              {copy.cards[2].badge}
            </span>
            <h3 className="mt-4 text-[22px] font-medium leading-[1.3]">{copy.cards[2].title}</h3>
            <p className="mt-2 text-[14px] leading-[1.5] text-[#1e1a4d]">{copy.cards[2].body}</p>
          </article>
        </div>
      </section>
    </div>
  );
}
