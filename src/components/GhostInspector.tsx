import { FLAG_META } from "../data/flags";
import type { Finding } from "../scanner/types";
import { GhostIcon } from "./GhostIcon";

interface GhostInspectorProps {
  finding: Finding | null;
  totalFindings: number;
}

export function GhostInspector({ finding, totalFindings }: GhostInspectorProps) {
  if (!finding) {
    return (
      <section
        aria-labelledby="inspector-heading"
        className="rounded-[16px] border border-[#e2e0ec] bg-white p-5 sm:p-6 shadow-card"
      >
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#f5f5f8] text-[#050038]">
            <GhostIcon className="w-4 h-4" />
          </span>
          <h2 id="inspector-heading" className="text-[18px] font-medium text-[#050038]">
            Ghost Explanation
          </h2>
        </div>
        <p className="mt-3 text-[14px] sm:text-[16px] text-[#4c4969] leading-[1.5]">
          {totalFindings > 0
            ? "Tap any sticky highlight on the message board to inspect why it was flagged."
            : "No ghosts appeared for this message. Still verify unexpected links, phone numbers, or urgent requests before replying."}
        </p>
      </section>
    );
  }

  const meta = FLAG_META[finding.type];

  return (
    <section
      aria-labelledby="inspector-heading"
      className="rounded-[16px] border-2 border-[#4262ff] bg-[#f1efff] p-5 sm:p-6 shadow-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[13px] font-semibold bg-white text-[#4262ff]">
          <GhostIcon className="w-3.5 h-3.5 animate-ghost-float" />
          {meta.ghostTitle}
        </span>

        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[13px] font-semibold bg-[#ffd02f] text-[#050038]">
          +{finding.points} pts
        </span>
      </div>

      <h2 id="inspector-heading" className="mt-3 text-[22px] font-medium text-[#050038]">
        {meta.label}
      </h2>

      <div className="mt-3 rounded-[8px] bg-white border border-[#c7c5d6] px-3.5 py-2.5 font-mono-text text-[14px] text-[#050038] break-words">
        &ldquo;{finding.matchedText}&rdquo;
      </div>

      <p className="mt-3 text-[14px] sm:text-[16px] text-[#1e1a4d] leading-[1.5]">
        {finding.explanation}
      </p>

      <div className="mt-4 rounded-[12px] bg-white border border-[#e2e0ec] p-3.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[#4262ff] mb-1">
          What to do for this flag
        </p>
        <p className="text-[14px] text-[#050038] leading-[1.5]">{finding.advice}</p>
      </div>
    </section>
  );
}
