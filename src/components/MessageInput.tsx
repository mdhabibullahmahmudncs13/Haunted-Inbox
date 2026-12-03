import { Flame, Lock, Zap } from "lucide-react";
import { UI_COPY, type UiLang } from "../data/i18n";
import { SAMPLE_MESSAGES, type SampleMessage } from "../data/samples";
import { SpecimenRivets } from "./SpecimenRivets";

interface MessageInputProps {
  value: string;
  activeSampleId: string | null;
  lang: UiLang;
  onChange: (next: string) => void;
  onScan: () => void;
  onSelectSample: (sample: SampleMessage) => void;
  onClear: () => void;
}

export function MessageInput({
  value,
  activeSampleId,
  lang,
  onChange,
  onScan,
  onSelectSample,
  onClear,
}: MessageInputProps) {
  const copy = UI_COPY[lang];

  return (
    <section
      id="scanner-desk"
      aria-labelledby="input-heading"
      className="lab-specimen-card rounded-2xl p-5 sm:p-7"
    >
      <SpecimenRivets />

      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-semibold uppercase tracking-wider bg-[#E25518]/15 border border-[#E25518]/50 text-[#FF6A26]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7CFF4E] animate-bio-pulse" />
            {copy.inputStep}
          </span>
          <h2 id="input-heading" className="font-display text-lg sm:text-xl font-semibold text-[#F5F2EB]">
            {copy.inputHeading}
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs text-[#9A93A6]">
          <Lock className="w-3.5 h-3.5 text-[#7CFF4E]" aria-hidden="true" />
          {copy.inputPrivacy}
        </span>
      </div>

      {/* Stitched Specimen Inbox Rows */}
      <div className="mb-4">
        <p className="text-xs text-[#9A93A6] mb-2.5">{copy.samplesLabel}</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {SAMPLE_MESSAGES.map((sample) => {
            const isActive = activeSampleId === sample.id;
            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => onSelectSample(sample)}
                className={`min-h-[52px] relative rounded-xl px-4 py-2.5 text-left border transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#1A1622] border-[#E25518] shadow-[0_0_20px_rgba(226,85,24,0.22)]"
                    : "bg-[#0D0B10] border-dashed border-[#2E2A38] hover:border-[#E25518]/65"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-[#F5F2EB] truncate">
                    {sample.label}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      isActive
                        ? "bg-[#7CFF4E] animate-bio-pulse"
                        : "bg-[#E25518] animate-candle-flicker"
                    }`}
                  />
                </div>
                <span className="block text-[11px] text-[#9A93A6] mt-0.5">
                  {sample.language} Specimen
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <label htmlFor="message-textarea" className="sr-only">
        {copy.inputHeading}
      </label>
      <textarea
        id="message-textarea"
        rows={5}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={copy.inputPlaceholder}
        className="w-full rounded-xl border border-dashed border-[#2E2A38] bg-[#0D0B10] px-4 py-3 text-base leading-relaxed text-[#F5F2EB] placeholder:text-[#9A93A6]/60 focus:outline-none focus:border-solid focus:border-[#E25518] focus:shadow-[0_0_18px_rgba(226,85,24,0.25)] resize-y"
      />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-[#9A93A6]">
          {value.length} {copy.charsSuffix}
        </span>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={onClear}
            disabled={!value}
            className="min-h-[44px] flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#2E2A38] bg-[#0D0B10] text-sm font-medium text-[#F5F2EB] hover:border-[#E25518] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <Flame className="w-4 h-4 text-[#E25518]" aria-hidden="true" />
            {copy.clearBtn}
          </button>

          <button
            type="button"
            onClick={onScan}
            disabled={!value.trim()}
            className="pumpkin-cta min-h-[44px] flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <Zap className="w-4 h-4 text-[#7CFF4E]" aria-hidden="true" />
            {copy.scanBtn}
          </button>
        </div>
      </div>
    </section>
  );
}
