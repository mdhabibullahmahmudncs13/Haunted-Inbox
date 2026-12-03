import { useState } from "react";
import { Check, Copy, Download, ShieldAlert } from "lucide-react";
import { UI_COPY, type UiLang } from "../data/i18n";
import { buildShareCardData } from "../scanner/share";
import type { ScanResult } from "../scanner/types";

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

    // White canvas + border matching DESIGN.md
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#e2e0ec";
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

    // Top dark header bar
    ctx.fillStyle = "#050038";
    ctx.fillRect(24, 24, canvas.width - 48, 74);

    // Canary yellow brand square
    ctx.fillStyle = "#ffd02f";
    ctx.fillRect(52, 41, 40, 40);

    ctx.fillStyle = "#ffffff";
    ctx.font = '500 26px "Plus Jakarta Sans", "Noto Sans Bengali", sans-serif';
    ctx.fillText("Haunted Inbox — Warning Card", 110, 69);

    // Risk level pill
    const pillColor =
      result.level === "high"
        ? "#d92d47"
        : result.level === "medium"
          ? "#ffd02f"
          : "#0f574f";
    const pillTextColor = result.level === "medium" ? "#050038" : "#ffffff";

    ctx.fillStyle = pillColor;
    ctx.fillRect(52, 124, 340, 42);
    ctx.fillStyle = pillTextColor;
    ctx.font = '600 18px "Plus Jakarta Sans", "Noto Sans Bengali", sans-serif';
    ctx.fillText(`${card.riskTitle} • ${card.scoreText}`, 70, 151);

    // Flags list
    ctx.fillStyle = "#4c4969";
    ctx.font = '500 18px "Plus Jakarta Sans", "Noto Sans Bengali", sans-serif';
    const flagsSummary =
      card.flagLabels.length > 0
        ? `${copy.shareFlagsLabel}: ${card.flagLabels.join(" • ")}`
        : copy.shareNoFlagsLabel;
    let nextY = drawWrappedText(ctx, flagsSummary, 52, 200, 856, 26, 2);

    // Masked excerpt box
    ctx.fillStyle = "#f5f5f8";
    ctx.fillRect(52, nextY + 12, 856, 128);
    ctx.fillStyle = "#050038";
    ctx.font = '400 18px "JetBrains Mono", "Noto Sans Bengali", monospace';
    drawWrappedText(ctx, `"${card.maskedExcerpt}"`, 72, nextY + 46, 816, 26, 4);

    // Advice footer
    ctx.fillStyle = "#050038";
    ctx.font = '500 18px "Plus Jakarta Sans", "Noto Sans Bengali", sans-serif';
    drawWrappedText(ctx, `${copy.actionPlanBadge}: ${card.topAdvice}`, 52, 420, 856, 26, 3);

    ctx.fillStyle = "#686582";
    ctx.font = '400 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("Phone numbers, codes, and links omitted for safety.", 52, 496);

    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = "haunted-inbox-warning.png";
    link.click();
  }

  return (
    <section
      aria-labelledby="share-card-heading"
      className="rounded-[16px] border border-[#eeeef4] bg-white p-5 sm:p-6 shadow-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-semibold bg-[#ffe7df] text-[#7a271a]">
            <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
            {copy.shareBadge}
          </span>
          <h2 id="share-card-heading" className="text-[18px] sm:text-[22px] font-medium text-[#050038]">
            {copy.shareHeading}
          </h2>
        </div>
      </div>

      <p className="text-[14px] text-[#4c4969] leading-[1.5] mb-4">{copy.shareSub}</p>

      {/* Safe preview card */}
      <div className="rounded-[16px] border border-[#e2e0ec] bg-[#fafafa] p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-[6px] bg-[#ffd02f] text-[#050038] inline-flex items-center justify-center text-[12px] font-semibold">
              HI
            </span>
            <span className="text-[15px] font-medium text-[#050038]">{card.riskTitle}</span>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-semibold bg-[#050038] text-white">
            {card.scoreText}
          </span>
        </div>

        {card.flagLabels.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {card.flagLabels.map((label) => (
              <span
                key={label}
                className="inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-semibold bg-[#fff8d6] text-[#5c4800]"
              >
                {label}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-[13px] text-[#4c4969]">{copy.shareNoFlagsLabel}</p>
        )}

        <div className="rounded-[8px] border border-[#e2e0ec] bg-white px-3.5 py-2.5 font-mono-text text-[13px] text-[#050038] break-words">
          &ldquo;{card.maskedExcerpt}&rdquo;
        </div>

        <p className="text-[13px] text-[#1e1a4d] leading-[1.5]">
          <span className="font-medium text-[#050038]">{copy.actionPlanBadge}: </span>
          {card.topAdvice}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleCopy}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#050038] active:bg-[#1e1a4d] text-white text-[14px] font-medium cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-[#ffd02f]" aria-hidden="true" />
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
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#c7c5d6] bg-transparent text-[#050038] text-[14px] font-medium active:bg-[#f5f5f8] cursor-pointer"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          {copy.shareDownloadBtn}
        </button>
      </div>
    </section>
  );
}
