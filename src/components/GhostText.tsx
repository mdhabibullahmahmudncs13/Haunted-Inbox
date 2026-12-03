import { getLocalizedFlagMeta, UI_COPY, type UiLang } from "../data/i18n";
import { buildTextSegments } from "../scanner/ranges";
import type { Finding, FlagType } from "../scanner/types";
import { GhostIcon } from "./GhostIcon";

interface GhostTextProps {
  text: string;
  findings: Finding[];
  selectedFinding: Finding | null;
  lang: UiLang;
  onSelectFinding: (finding: Finding) => void;
}

const STICKY_HIGHLIGHT_STYLE: Record<FlagType, string> = {
  credential_request: "bg-[#ffe5f1] border-[#ff7ab8] text-[#050038]",
  suspicious_link: "bg-[#f1efff] border-[#4262ff] text-[#050038]",
  advance_payment: "bg-[#ffe7df] border-[#ff7f5c] text-[#050038]",
  unexpected_reward: "bg-[#fff6cc] border-[#f2be16] text-[#050038]",
  urgency_threat: "bg-[#fff0e2] border-[#ff7f5c] text-[#050038]",
  impersonation: "bg-[#dcf7f3] border-[#2dd4bf] text-[#050038]",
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
      className="rounded-[16px] border border-[#eeeef4] bg-white p-5 sm:p-6 shadow-mockup"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#ffd02f] text-[#050038]">
            <GhostIcon className="w-4 h-4 animate-ghost-float" />
          </span>
          <h2 id="letter-heading" className="text-[18px] sm:text-[22px] font-medium text-[#050038]">
            {copy.boardHeading}
          </h2>
        </div>

        <span className="inline-flex items-center px-3 py-1 rounded-full text-[13px] font-semibold bg-[#fff8d6] text-[#5c4800]">
          {findings.length} {findings.length === 1 ? copy.ghostSingular : copy.ghostPlural}{" "}
          {copy.foundWord}
        </span>
      </div>

      {/* Rendered strictly as React text nodes inside a Miro-style whiteboard surface */}
      <div className="whiteboard-canvas rounded-[12px] border border-[#e2e0ec] p-4 sm:p-5 font-mono-text text-[16px] leading-[1.8] text-[#050038] whitespace-pre-wrap break-words">
        {segments.map((seg) => {
          const primary = seg.primaryFinding;
          if (!primary) {
            return <span key={`${seg.start}-${seg.end}`}>{seg.text}</span>;
          }

          const isSelected = seg.findings.some((f) => isSameFinding(f, selectedFinding));
          const meta = getLocalizedFlagMeta(primary.type, lang);
          const colorClasses = STICKY_HIGHLIGHT_STYLE[primary.type];

          return (
            <button
              key={`${seg.start}-${seg.end}`}
              type="button"
              onClick={() => onSelectFinding(primary)}
              aria-expanded={isSelected}
              aria-label={`${meta.label}: ${seg.text}`}
              className={`inline align-baseline text-left rounded-[6px] border px-1.5 py-0.5 mx-0.5 transition-all duration-150 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#4262ff] ${colorClasses} ${
                isSelected ? "ring-2 ring-[#4262ff] shadow-card" : ""
              }`}
            >
              <GhostIcon className="inline-block w-3.5 h-3.5 mr-1 -mt-0.5 text-[#050038]" />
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
                className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium border transition-colors duration-150 cursor-pointer ${
                  active
                    ? "bg-[#050038] border-[#050038] text-white"
                    : "bg-white border-[#e2e0ec] text-[#686582] hover:border-[#c7c5d6] hover:text-[#050038]"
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
