import { AlertTriangle, Eye, Flame, Skull } from "lucide-react";
import { FLAG_META } from "../data/flags";
import { getLocalizedFlagMeta, UI_COPY, type UiLang } from "../data/i18n";
import type { FlagType, ScanResult } from "../scanner/types";
import { SpecimenRivets } from "./SpecimenRivets";

interface RiskBadgeProps {
  result: ScanResult;
  lang: UiLang;
  onSelectFlagType?: (type: FlagType) => void;
  onExorcise?: () => void;
}

export function RiskBadge({ result, lang, onSelectFlagType, onExorcise }: RiskBadgeProps) {
  const copy = UI_COPY[lang];
  const uniqueTypes = Array.from(new Set(result.findings.map((f) => f.type)));

  const config =
    result.level === "high"
      ? {
          title: copy.riskHighTitle,
          triageTag: copy.riskHighTag,
          subtitle: copy.riskHighSub,
          cardBorder: "border-[#E25518]/75 shadow-[0_0_28px_rgba(226,85,24,0.22)]",
          pillClass: "bg-[#E25518] text-[#F5F2EB]",
          tagClass: "bg-[#E25518]/20 text-[#FF6A26] border-[#E25518]/60 animate-candle-flicker",
          barColor: "bg-gradient-to-r from-[#E25518] to-[#FF6A26]",
          Icon: Skull,
        }
      : result.level === "medium"
        ? {
            title: copy.riskMedTitle,
            triageTag: copy.riskMedTag,
            subtitle: copy.riskMedSub,
            cardBorder: "border-amber-400/60",
            pillClass: "bg-amber-500 text-[#08070A]",
            tagClass: "bg-amber-500/15 text-amber-300 border-amber-400/50",
            barColor: "bg-amber-400",
            Icon: AlertTriangle,
          }
        : {
            title: copy.riskNoneTitle,
            triageTag: copy.riskNoneTag,
            subtitle: copy.riskNoneSub,
            cardBorder: "border-[#7CFF4E]/45",
            pillClass: "bg-[#7CFF4E]/20 text-[#7CFF4E] border border-[#7CFF4E]/50",
            tagClass: "bg-[#7CFF4E]/15 text-[#7CFF4E] border-[#7CFF4E]/40",
            barColor: "bg-[#7CFF4E]",
            Icon: Eye,
          };

  const { Icon } = config;

  return (
    <section
      aria-live="polite"
      className={`relative rounded-2xl border bg-[#121016] p-5 sm:p-6 ${config.cardBorder}`}
    >
      <SpecimenRivets />

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-xl bg-[#0D0B10] border border-dashed border-[#2E2A38] text-[#FF6A26] shrink-0">
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#F5F2EB]">
                {config.title}
              </h2>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border uppercase tracking-wider ${config.tagClass}`}
              >
                {config.triageTag}
              </span>
              <span
                className={`inline-flex items-center px-3 py-0.5 rounded-full text-xs font-semibold ${config.pillClass}`}
              >
                {copy.scoreLabel} {result.score}/100
              </span>
            </div>
            <p className="mt-1.5 text-sm sm:text-base text-[#9A93A6] leading-relaxed">
              {config.subtitle}
            </p>
          </div>
        </div>

        {uniqueTypes.length > 0 && onExorcise && (
          <button
            type="button"
            onClick={onExorcise}
            className="pumpkin-cta min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold cursor-pointer shrink-0"
          >
            <Flame className="w-4 h-4" aria-hidden="true" />
            {copy.exorciseBtn}
          </button>
        )}
      </div>

      <div className="mt-4 h-2 w-full rounded-full bg-[#08070A] overflow-hidden border border-[#2E2A38]">
        <div
          className={`h-full rounded-full ${config.barColor} transition-all duration-200`}
          style={{ width: `${Math.max(result.score, result.score === 0 ? 0 : 6)}%` }}
        />
      </div>

      {uniqueTypes.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Detected red flag summary">
          {uniqueTypes.map((type) => {
            const meta = getLocalizedFlagMeta(type, lang);
            return (
              <button
                key={type}
                type="button"
                onClick={() => onSelectFlagType?.(type)}
                className="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-medium bg-[#0D0B10] border border-dashed border-[#2E2A38] text-[#F5F2EB] hover:border-[#E25518] cursor-pointer transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#7CFF4E]" />
                <span>{meta.label}</span>
                <span className="font-semibold text-[#FF6A26]">+{FLAG_META[type].points}</span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
