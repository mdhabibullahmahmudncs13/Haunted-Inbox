import { useState } from "react";
import { Check, Copy, Download, ShieldAlert } from "lucide-react";
import { UI_COPY, type UiLang } from "../data/i18n";
import { buildShareCardData } from "../scanner/share";
import type { ScanResult } from "../scanner/types";
import { SpecimenRivets } from "./SpecimenRivets";

interface ShareWarningCardProps {
  scannedText: string;
  result: ScanResult;
  lang: UiLang;
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  startY: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number
): number {
  const words = text.split(/\s+/);
  let line = "";
  let y = startY;
  let lineCount = 0;

  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = word;
      y += lineHeight;
      lineCount++;
      if (lineCount >= maxLines - 1) break;
    } else {
      line = testLine;
    }
  }

  if (line && lineCount < maxLines) {
    ctx.fillText(line, x, y);
    y += lineHeight;
  }
  return y;
}

export function ShareWarningCard({ scannedText, result, lang }: ShareWarningCardProps) {
  const [copied, setCopied] = useState(false);
  const copy = UI_COPY[lang];
  const card = buildShareCardData(scannedText, result, lang);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(card.shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function handleDownloadPng() {
    const canvas = document.createElement("canvas");
    canvas.width = 960;
    canvas.height = 540;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Obsidian + Frankenstein Lab PNG card
    ctx.fillStyle = "#08070A";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#121016";
    ctx.fillRect(24, 24, canvas.width - 48, canvas.height - 48);

    ctx.strokeStyle = "#E25518";
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 6]);
    ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);
    ctx.setLineDash([]);

    ctx.fillStyle = "#E25518";
    ctx.fillRect(52, 48, 36, 36);

    ctx.fillStyle = "#F5F2EB";
    ctx.font = '600 26px "Space Grotesk", "Noto Sans Bengali", sans-serif';
    ctx.fillText("Haunted-Inbox — Quarantine Warning Card", 104, 75);

    const pillColor =
      result.level === "high"
        ? "#E25518"
        : result.level === "medium"
          ? "#D97706"
          : "#166534";

    ctx.fillStyle = pillColor;
    ctx.fillRect(52, 114, 380, 42);
    ctx.fillStyle = "#F5F2EB";
    ctx.font = '600 18px "Inter", "Noto Sans Bengali", sans-serif';
    ctx.fillText(`${card.riskTitle} • ${card.scoreText}`, 70, 141);

    ctx.fillStyle = "#9A93A6";
    ctx.font = '500 18px "Inter", "Noto Sans Bengali", sans-serif';
    const flagsSummary =
      card.flagLabels.length > 0
        ? `${copy.shareFlagsLabel}: ${card.flagLabels.join(" • ")}`
        : copy.shareNoFlagsLabel;
    const nextY = drawWrappedText(ctx, flagsSummary, 52, 194, 856, 26, 2);

    ctx.fillStyle = "#0D0B10";
    ctx.fillRect(52, nextY + 12, 856, 128);
    ctx.strokeStyle = "#2E2A38";
    ctx.lineWidth = 2;
    ctx.strokeRect(52, nextY + 12, 856, 128);

    ctx.fillStyle = "#F5F2EB";
    ctx.font = '400 18px "JetBrains Mono", "Noto Sans Bengali", monospace';
    drawWrappedText(ctx, `"${card.maskedExcerpt}"`, 72, nextY + 46, 816, 26, 4);

    ctx.fillStyle = "#7CFF4E";
    ctx.font = '500 18px "Inter", "Noto Sans Bengali", sans-serif';
    drawWrappedText(ctx, `${copy.actionPlanBadge}: ${card.topAdvice}`, 52, 418, 856, 26, 3);

    ctx.fillStyle = "#9A93A6";
    ctx.font = '400 14px "Inter", sans-serif';
    ctx.fillText("Phone numbers, codes, and links omitted for safety.", 52, 496);

    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = "haunted-inbox-warning.png";
    link.click();
  }

  return (
    <section
      id="crypt-archive"
      aria-labelledby="share-card-heading"
      className="lab-specimen-card rounded-2xl p-5 sm:p-6"
    >
      <SpecimenRivets />

      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-[#E25518]/15 border border-[#E25518]/45 text-[#FF6A26]">
            <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
            {copy.shareBadge}
          </span>
          <h2 id="share-card-heading" className="font-display text-lg sm:text-xl font-semibold text-[#F5F2EB]">
            {copy.shareHeading}
          </h2>
        </div>
      </div>

      <p className="text-sm text-[#9A93A6] leading-relaxed mb-4">{copy.shareSub}</p>

      <div className="rounded-xl border border-dashed border-[#2E2A38] bg-[#0D0B10] p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-[#E25518] text-[#F5F2EB] inline-flex items-center justify-center text-xs font-semibold">
              HI
            </span>
            <span className="text-sm font-semibold text-[#F5F2EB]">{card.riskTitle}</span>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#121016] border border-[#2E2A38] text-[#7CFF4E]">
            {card.scoreText}
          </span>
        </div>

        {card.flagLabels.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {card.flagLabels.map((label) => (
              <span
                key={label}
                className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-[#121016] border border-[#E25518]/40 text-[#FF6A26]"
              >
                {label}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-xs text-[#9A93A6]">{copy.shareNoFlagsLabel}</p>
        )}

        <div className="rounded-lg border border-[#2E2A38] bg-[#08070A] px-3.5 py-2.5 font-mono-text text-xs sm:text-sm text-[#F5F2EB] break-words">
          &ldquo;{card.maskedExcerpt}&rdquo;
        </div>

        <p className="text-xs sm:text-sm text-[#9A93A6] leading-relaxed">
          <span className="font-medium text-[#7CFF4E]">{copy.actionPlanBadge}: </span>
          {card.topAdvice}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleCopy}
          className="pumpkin-cta min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-[#7CFF4E]" aria-hidden="true" />
              {copy.shareCopiedBtn}
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" aria-hidden="true" />
              {copy.shareCopyBtn}
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleDownloadPng}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#E25518] bg-transparent text-[#F5F2EB] text-sm font-medium hover:bg-[#E25518]/15 cursor-pointer transition-colors"
        >
          <Download className="w-4 h-4 text-[#FF6A26]" aria-hidden="true" />
          {copy.shareDownloadBtn}
        </button>
      </div>
    </section>
  );
}
