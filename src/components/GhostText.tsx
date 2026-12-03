import { getLocalizedFlagMeta, UI_COPY, type UiLang } from "../data/i18n";
import { buildTextSegments } from "../scanner/ranges";
import type { Finding, FlagType } from "../scanner/types";
import { GhostIcon } from "./GhostIcon";
import { SpecimenRivets } from "./SpecimenRivets";

interface GhostTextProps {
  text: string;
  findings: Finding[];
  selectedFinding: Finding | null;
  lang: UiLang;
  onSelectFinding: (finding: Finding) => void;
}

const SPECIMEN_HIGHLIGHT_STYLE: Record<FlagType, string> = {
  credential_request: "bg-[#E25518]/20 border-[#E25518] text-[#F5F2EB]",
  suspicious_link: "bg-[#7CFF4E]/15 border-[#7CFF4E]/80 text-[#F5F2EB]",
  advance_payment: "bg-amber-500/20 border-amber-400/80 text-[#F5F2EB]",
  unexpected_reward: "bg-orange-400/20 border-orange-300/75 text-[#F5F2EB]",
  urgency_threat: "bg-rose-500/20 border-rose-400/75 text-[#F5F2EB]",
  impersonation: "bg-purple-500/20 border-purple-400/75 text-[#F5F2EB]",
};

function isSameFinding(a: Finding | null, b: Finding | null): boolean {
  if (!a || !b) return false;
  return a.type === b.type && a.start === b.start && a.end === b.end;
}

export function GhostText({
  text,
  findings,
  selectedFinding,
  lang,
  onSelectFinding,
}: GhostTextProps) {
  const copy = UI_COPY[lang];
  const segments = buildTextSegments(text, findings);

  return (
    <section
      aria-labelledby="letter-heading"
      className="lab-specimen-card rounded-2xl p-5 sm:p-6"
    >
      <SpecimenRivets />

      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#E25518]/15 border border-[#E25518]/50 text-[#FF6A26]">
            <GhostIcon className="w-4 h-4 animate-ghost-float" />
          </span>
          <h2 id="letter-heading" className="font-display text-lg sm:text-xl font-semibold text-[#F5F2EB]">
            {copy.boardHeading}
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#0D0B10] border border-dashed border-[#2E2A38] text-[#7CFF4E]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#7CFF4E] animate-bio-pulse" />
          {findings.length} {findings.length === 1 ? copy.ghostSingular : copy.ghostPlural}{" "}
          {copy.foundWord}
        </span>
      </div>

      {/* Rendered strictly as React text nodes — never HTML, never clickable links */}
      <div className="rounded-xl border border-dashed border-[#2E2A38] bg-[#0D0B10] p-4 sm:p-5 font-mono-text text-base leading-8 text-[#F5F2EB] whitespace-pre-wrap break-words">
        {segments.map((seg) => {
          const primary = seg.primaryFinding;
          if (!primary) {
            return <span key={`${seg.start}-${seg.end}`}>{seg.text}</span>;
          }

          const isSelected = seg.findings.some((f) => isSameFinding(f, selectedFinding));
          const meta = getLocalizedFlagMeta(primary.type, lang);
          const colorClasses = SPECIMEN_HIGHLIGHT_STYLE[primary.type];

          return (
            <button
              key={`${seg.start}-${seg.end}`}
              type="button"
              onClick={() => onSelectFinding(primary)}
              aria-expanded={isSelected}
              aria-label={`${meta.label}: ${seg.text}`}
              className={`inline align-baseline text-left rounded-md border px-1.5 py-0.5 mx-0.5 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#7CFF4E] ${colorClasses} ${
                isSelected ? "ring-2 ring-[#7CFF4E] shadow-[0_0_16px_rgba(124,255,78,0.28)]" : ""
              }`}
            >
              <GhostIcon className="inline-block w-3.5 h-3.5 mr-1 -mt-0.5 text-[#7CFF4E]" />
              <span>{seg.text}</span>
            </button>
          );
        })}
      </div>

      {findings.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Quick ghost list">
          {findings.map((finding, idx) => {
            const active = isSameFinding(finding, selectedFinding);
            const meta = getLocalizedFlagMeta(finding.type, lang);
            return (
              <button
                key={`${finding.type}-${finding.start}-${finding.end}-${idx}`}
                type="button"
                onClick={() => onSelectFinding(finding)}
                className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#E25518] border-[#FF6A26] text-[#F5F2EB] shadow-[0_0_14px_rgba(226,85,24,0.35)]"
                    : "bg-[#0D0B10] border-dashed border-[#2E2A38] text-[#9A93A6] hover:border-[#E25518] hover:text-[#F5F2EB]"
                }`}
              >
                <GhostIcon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate max-w-[200px]">
                  {meta.label}: &ldquo;{finding.matchedText}&rdquo;
                </span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
