import { useEffect, useState } from "react";
import { AlertCircle, Lock, Sparkles } from "lucide-react";
import { UI_COPY, type UiLang } from "../data/i18n";
import { maskMessage } from "../scanner/mask";
import type { FlagType } from "../scanner/types";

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

  // Reset AI explanation whenever a new message is scanned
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
      className="rounded-[16px] border border-[#eeeef4] bg-white p-5 sm:p-6 shadow-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-semibold bg-[#f1efff] text-[#4262ff]">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            {copy.aiBadge}
          </span>
          <h2 id="ai-explain-heading" className="text-[18px] sm:text-[22px] font-medium text-[#050038]">
            {copy.aiHeading}
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[13px] font-semibold bg-[#fff8d6] text-[#5c4800]">
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          {copy.aiPrivacyBadge}
        </span>
      </div>

      <p className="text-[14px] text-[#4c4969] leading-[1.5]">{copy.aiDesc}</p>

      <div className="mt-3.5 rounded-[12px] border border-[#e2e0ec] bg-[#f5f5f8] p-3.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[#686582] mb-1.5">
          {copy.aiPreviewLabel}
        </p>
        <p className="font-mono-text text-[13px] leading-[1.6] text-[#050038] whitespace-pre-wrap break-words">
          {maskedPreview}
        </p>
      </div>

      <label className="mt-4 flex items-start gap-2.5 text-[14px] text-[#050038] cursor-pointer select-none">
        <input
          type="checkbox"
          checked={consented}
          onChange={(e) => setConsented(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-[#c7c5d6] accent-[#4262ff]"
        />
        <span>
          {copy.aiConsentText}{" "}
          <code className="font-mono-text text-[13px]">/api/explain</code>
        </span>
      </label>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleRequestExplanation}
          disabled={!consented || !maskedPreview.trim() || status === "loading"}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#4262ff] active:bg-[#314ce0] text-white text-[14px] font-medium disabled:bg-[#e2e0ec] disabled:text-[#a6a3b8] disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          {status === "loading" ? copy.aiBtnLoading : copy.aiBtnIdle}
        </button>
      </div>

      {status === "success" && explanation && (
        <div
          aria-live="polite"
          className="mt-4 rounded-[12px] border-2 border-[#4262ff] bg-[#f1efff] p-4"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.5px] text-[#4262ff] mb-1.5">
            {copy.aiSummaryLabel}
          </p>
          <p className="text-[14px] sm:text-[16px] text-[#050038] leading-[1.5] whitespace-pre-wrap">
            {explanation}
          </p>
        </div>
      )}

      {status === "error" && errorMsg && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-[12px] border border-[#f2be16] bg-[#fff8d6] p-3.5 text-[14px] text-[#5c4800]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}
    </section>
  );
}
