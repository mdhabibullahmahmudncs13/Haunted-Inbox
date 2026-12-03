import { CheckCircle2, Info } from "lucide-react";
import { getLocalizedFlagMeta, UI_COPY, type UiLang } from "../data/i18n";
import type { FlagType, ScanResult } from "../scanner/types";
import { SpecimenRivets } from "./SpecimenRivets";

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
    <div id="exorcise-section" className="space-y-8">
      <section
        aria-labelledby="next-steps-heading"
        className="lab-specimen-card rounded-2xl p-5 sm:p-6"
      >
        <SpecimenRivets />

        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#7CFF4E]/15 border border-[#7CFF4E]/45 text-[#7CFF4E]">
            {copy.actionPlanBadge}
          </span>
          <h2 id="next-steps-heading" className="font-display text-lg sm:text-xl font-semibold text-[#F5F2EB]">
            {copy.nextStepsHeading}
          </h2>
        </div>

        <ul className="space-y-2.5">
          {steps.map((step) => (
            <li
              key={step.key}
              className="flex items-start gap-3 rounded-xl border border-dashed border-[#2E2A38] bg-[#0D0B10] p-3.5"
            >
              <CheckCircle2 className="w-4 h-4 text-[#7CFF4E] shrink-0 mt-1" aria-hidden="true" />
              <div className="text-sm sm:text-base text-[#9A93A6] leading-relaxed">
                <span className="font-medium text-[#F5F2EB]">{step.title}: </span>
                {step.text}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#2E2A38] bg-[#08070A] p-3.5 text-xs text-[#9A93A6] leading-relaxed">
          <Info className="w-4 h-4 text-[#FF6A26] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <span className="font-medium text-[#F5F2EB]">{copy.limitsLabel} </span>
            {copy.limitsBody}
          </p>
        </div>
      </section>

      {/* Stitched Laboratory Safeguard Cards */}
      <section id="safety-cards" aria-labelledby="how-it-protects-heading">
        <h2
          id="how-it-protects-heading"
          className="font-display text-xl sm:text-2xl font-semibold text-[#F5F2EB] mb-4"
        >
          {copy.protectsHeading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {copy.cards.map((card, idx) => (
            <article key={card.badge} className="lab-specimen-card rounded-2xl p-6">
              <SpecimenRivets />
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${
                  idx === 1
                    ? "bg-[#7CFF4E]/15 border-[#7CFF4E]/45 text-[#7CFF4E]"
                    : "bg-[#E25518]/15 border-[#E25518]/45 text-[#FF6A26]"
                }`}
              >
                {card.badge}
              </span>
              <h3 className="font-display mt-4 text-lg font-semibold text-[#F5F2EB]">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9A93A6]">{card.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
