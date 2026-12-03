import { useEffect, useState } from "react";
import { AlertCircle, Lock, Zap } from "lucide-react";
import { UI_COPY, type UiLang } from "../data/i18n";
import { maskMessage } from "../scanner/mask";
import type { FlagType } from "../scanner/types";
import { ElectricSparkSpinner, SpecimenRivets } from "./SpecimenRivets";

interface AiExplainPanelProps {
  scannedText: string;
  flagTypes: FlagType[];
  lang: UiLang;
}

const MAX_PREVIEW_CHARS = 1500;

export function AiExplainPanel({ scannedText, flagTypes, lang }: AiExplainPanelProps) {
  const copy = UI_COPY[lang];
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [explanation, setExplanation] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [consented, setConsented] = useState<boolean>(false);

  const maskedPreview = maskMessage(scannedText).slice(0, MAX_PREVIEW_CHARS);

  useEffect(() => {
    setStatus("idle");
    setExplanation("");
    setErrorMsg("");
    setConsented(false);
  }, [scannedText]);

  async function handleRequestExplanation() {
    if (!maskedPreview.trim() || !consented || status === "loading") return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const response = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(9000),
        body: JSON.stringify({
          maskedText: maskedPreview,
          flagTypes,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        explanation?: string;
        error?: string;
      };

      if (!response.ok || !data.explanation) {
        setStatus("error");
        setErrorMsg(data.error || copy.aiUnavailableFallback);
        return;
      }

      setExplanation(data.explanation);
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg(copy.aiTimeoutFallback);
    }
  }

  return (
    <section
      aria-labelledby="ai-explain-heading"
      className="lab-specimen-card rounded-2xl p-5 sm:p-6"
    >
      <SpecimenRivets />

      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#7CFF4E]/15 border border-[#7CFF4E]/45 text-[#7CFF4E]">
            <Zap className="w-3.5 h-3.5" aria-hidden="true" />
            {copy.aiBadge}
          </span>
          <h2 id="ai-explain-heading" className="font-display text-lg sm:text-xl font-semibold text-[#F5F2EB]">
            {copy.aiHeading}
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#0D0B10] border border-[#2E2A38] text-[#9A93A6]">
          <Lock className="w-3.5 h-3.5 text-[#7CFF4E]" aria-hidden="true" />
          {copy.aiPrivacyBadge}
        </span>
      </div>

      <p className="text-sm text-[#9A93A6] leading-relaxed">{copy.aiDesc}</p>

      <div className="mt-3.5 rounded-xl border border-dashed border-[#2E2A38] bg-[#0D0B10] p-3.5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A93A6] mb-1.5">
          {copy.aiPreviewLabel}
        </p>
        <p className="font-mono-text text-xs sm:text-sm leading-relaxed text-[#F5F2EB] whitespace-pre-wrap break-words">
          {maskedPreview}
        </p>
      </div>

      <label className="mt-4 flex items-start gap-2.5 text-sm text-[#F5F2EB] cursor-pointer select-none">
        <input
          type="checkbox"
          checked={consented}
          onChange={(e) => setConsented(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-[#2E2A38] accent-[#7CFF4E]"
        />
        <span>
          {copy.aiConsentText}{" "}
          <code className="font-mono-text text-xs text-[#7CFF4E]">/api/explain</code>
        </span>
      </label>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleRequestExplanation}
          disabled={!consented || !maskedPreview.trim() || status === "loading"}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full border border-[#7CFF4E] bg-[#7CFF4E]/15 text-[#7CFF4E] text-sm font-semibold hover:bg-[#7CFF4E]/25 hover:shadow-[0_0_20px_rgba(124,255,78,0.28)] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
        >
          {status === "loading" ? (
            <>
              <ElectricSparkSpinner />
              <span>{copy.aiBtnLoading}</span>
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" aria-hidden="true" />
              <span>{copy.aiBtnIdle}</span>
            </>
          )}
        </button>
      </div>

      {status === "success" && explanation && (
        <div
          aria-live="polite"
          className="mt-4 rounded-xl border border-[#7CFF4E]/60 bg-[#0D0B10] p-4 shadow-[0_0_20px_rgba(124,255,78,0.14)]"
        >
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7CFF4E] mb-1.5">
            {copy.aiSummaryLabel}
          </p>
          <p className="text-sm sm:text-base text-[#F5F2EB] leading-relaxed whitespace-pre-wrap">
            {explanation}
          </p>
        </div>
      )}

      {status === "error" && errorMsg && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#E25518]/60 bg-[#0D0B10] p-3.5 text-sm text-[#FF6A26]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}
    </section>
  );
}
