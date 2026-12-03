import { AlertTriangle, Eye, ShieldAlert } from "lucide-react";
import { FLAG_META } from "../data/flags";
import type { FlagType, ScanResult } from "../scanner/types";

interface RiskBadgeProps {
  result: ScanResult;
  onSelectFlagType?: (type: FlagType) => void;
}

export function RiskBadge({ result, onSelectFlagType }: RiskBadgeProps) {
  const uniqueTypes = Array.from(new Set(result.findings.map((f) => f.type)));

  const config =
    result.level === "high"
      ? {
          title: "High Risk",
          subtitle: "Strong scam signals detected. Do not reply, pay, or share codes.",
          cardClass: "bg-[#fef1f2] border-[#d92d47]",
          pillClass: "bg-[#d92d47] text-white",
          iconWrap: "bg-white border-[#d92d47]/40 text-[#d92d47]",
          barColor: "bg-[#d92d47]",
          Icon: ShieldAlert,
        }
      : result.level === "medium"
        ? {
            title: "Medium Risk",
            subtitle: "Suspicious signs found. Verify through an official app before acting.",
            cardClass: "bg-[#fff8d6] border-[#f2be16]",
            pillClass: "bg-[#ffd02f] text-[#050038]",
            iconWrap: "bg-white border-[#f2be16] text-[#5c4800]",
            barColor: "bg-[#f2be16]",
            Icon: AlertTriangle,
          }
        : {
            title: "No known red flags",
            subtitle:
              "Our rules found no known red flags here—never treat any unexpected message as guaranteed safe.",
            cardClass: "bg-[#dcf7f3] border-[#2dd4bf]",
            pillClass: "bg-[#0f574f] text-white",
            iconWrap: "bg-white border-[#2dd4bf] text-[#0f574f]",
            barColor: "bg-[#109457]",
            Icon: Eye,
          };

  const { Icon } = config;

  return (
    <section
      aria-live="polite"
      className={`rounded-[16px] border p-5 sm:p-6 ${config.cardClass}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3.5">
          <div className={`p-2.5 rounded-full border shrink-0 ${config.iconWrap}`}>
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-[20px] sm:text-[22px] font-medium text-[#050038]">
                {config.title}
              </h2>
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-[13px] font-semibold ${config.pillClass}`}
              >
                Score {result.score}/100
              </span>
            </div>
            <p className="mt-1 text-[14px] sm:text-[16px] text-[#1e1a4d] leading-[1.5]">
              {config.subtitle}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 h-2 w-full rounded-full bg-white/85 overflow-hidden border border-[#e2e0ec]">
        <div
          className={`h-full rounded-full ${config.barColor} transition-all duration-200`}
          style={{ width: `${Math.max(result.score, result.score === 0 ? 0 : 6)}%` }}
        />
      </div>

      {uniqueTypes.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Detected red flag summary">
          {uniqueTypes.map((type) => {
            const meta = FLAG_META[type];
            return (
              <button
                key={type}
                type="button"
                onClick={() => onSelectFlagType?.(type)}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium bg-white border border-[#c7c5d6] text-[#050038] active:bg-[#f5f5f8] cursor-pointer"
              >
                <span>{meta.label}</span>
                <span className="font-semibold text-[#4262ff]">+{meta.points}</span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
