import { Zap } from "lucide-react";
import { getLocalizedFlagMeta, UI_COPY, type UiLang } from "../data/i18n";
import type { Finding } from "../scanner/types";
import { GhostIcon } from "./GhostIcon";
import { SpecimenRivets } from "./SpecimenRivets";

interface GhostInspectorProps {
  finding: Finding | null;
  totalFindings: number;
  lang: UiLang;
}

export function GhostInspector({ finding, totalFindings, lang }: GhostInspectorProps) {
  const copy = UI_COPY[lang];

  if (!finding) {
    return (
      <section
        aria-labelledby="inspector-heading"
        className="lab-specimen-card rounded-2xl p-5 sm:p-6"
      >
        <SpecimenRivets />
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#0D0B10] border border-[#2E2A38] text-[#7CFF4E]">
            <Zap className="w-4 h-4" aria-hidden="true" />
          </span>
          <h2 id="inspector-heading" className="font-display text-lg font-semibold text-[#F5F2EB]">
            {copy.inspectorHeading}
          </h2>
        </div>
        <p className="mt-3 text-sm sm:text-base text-[#9A93A6] leading-relaxed">
          {totalFindings > 0 ? copy.inspectorEmptyWithFlags : copy.inspectorEmptyNone}
        </p>
      </section>
    );
  }

  const meta = getLocalizedFlagMeta(finding.type, lang);

  return (
    <section
      aria-labelledby="inspector-heading"
      className="relative rounded-2xl border border-dashed border-[#E25518]/75 bg-[#121016] p-5 sm:p-6 shadow-[0_0_28px_rgba(226,85,24,0.16)]"
    >
      <SpecimenRivets />

      <div className="flex items-center gap-2 mb-3">
        <Zap className="w-4 h-4 text-[#7CFF4E] animate-bio-pulse" aria-hidden="true" />
        <span className="text-[11px] font-semibold uppercase tracking-widest text-[#7CFF4E]">
          {copy.inspectorHeading}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#0D0B10] border border-[#2E2A38] text-[#FF6A26]">
          <GhostIcon className="w-3.5 h-3.5 animate-ghost-float" />
          {meta.ghostTitle}
        </span>

        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#E25518] text-[#F5F2EB]">
          +{finding.points} {copy.ptsSuffix}
        </span>
      </div>

      <h2 id="inspector-heading" className="font-display mt-3 text-xl font-semibold text-[#F5F2EB]">
        {meta.label}
      </h2>

      <div className="mt-3 rounded-xl bg-[#0D0B10] border border-dashed border-[#2E2A38] px-3.5 py-2.5 font-mono-text text-sm text-[#F5F2EB] break-words">
        &ldquo;{finding.matchedText}&rdquo;
      </div>

      <p className="mt-3 text-sm sm:text-base text-[#F5F2EB]/90 leading-relaxed">
        {meta.explanation}
      </p>

      <div className="mt-4 rounded-xl bg-[#0D0B10] border border-[#7CFF4E]/35 p-3.5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7CFF4E] mb-1">
          {copy.inspectorWhatToDo}
        </p>
        <p className="text-sm text-[#F5F2EB] leading-relaxed">{meta.advice}</p>
      </div>
    </section>
  );
}
