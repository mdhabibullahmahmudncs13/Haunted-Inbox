import { Eraser, Lock, ScanSearch } from "lucide-react";
import { SAMPLE_MESSAGES, type SampleMessage } from "../data/samples";

interface MessageInputProps {
  value: string;
  activeSampleId: string | null;
  onChange: (next: string) => void;
  onScan: () => void;
  onSelectSample: (sample: SampleMessage) => void;
  onClear: () => void;
}

export function MessageInput({
  value,
  activeSampleId,
  onChange,
  onScan,
  onSelectSample,
  onClear,
}: MessageInputProps) {
  return (
    <section
      id="scanner-desk"
      aria-labelledby="input-heading"
      className="rounded-[16px] border border-[#eeeef4] bg-white p-5 sm:p-6 shadow-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[13px] font-semibold bg-[#fff8d6] text-[#5c4800]">
            Step 1
          </span>
          <h2 id="input-heading" className="text-[18px] sm:text-[22px] font-medium text-[#050038]">
            Paste a suspicious message or try a sample
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 text-[13px] font-normal text-[#686582]">
          <Lock className="w-3.5 h-3.5 text-[#4262ff]" aria-hidden="true" />
          Browser-only • Nothing stored
        </span>
      </div>

      <div className="mb-4">
        <p className="text-[13px] text-[#4c4969] mb-2.5">
          Made-up samples (English, Bangla &amp; Banglish) — tap once to load and reveal ghosts:
        </p>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_MESSAGES.map((sample) => {
            const isActive = activeSampleId === sample.id;
            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => onSelectSample(sample)}
                className={`min-h-[44px] px-4 py-2 rounded-full text-[14px] font-medium border transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? "bg-[#050038] border-[#050038] text-white"
                    : "bg-white border-[#e2e0ec] text-[#686582] hover:border-[#c7c5d6] hover:text-[#050038]"
                }`}
              >
                <span>{sample.label}</span>
                <span
                  className={`ml-1.5 text-[12px] font-normal ${
                    isActive ? "text-white/75" : "text-[#89869e]"
                  }`}
                >
                  ({sample.language})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <label htmlFor="message-textarea" className="sr-only">
        Suspicious message text
      </label>
      <textarea
        id="message-textarea"
        rows={5}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste an SMS, WhatsApp, or Messenger alert in English, বাংলা, or Banglish..."
        className="w-full rounded-[8px] border border-[#c7c5d6] bg-white px-4 py-3 text-[16px] leading-[1.5] text-[#050038] placeholder:text-[#a6a3b8] focus:outline-none focus:border-2 focus:border-[#4262ff] resize-y"
      />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-[13px] text-[#686582]">
          {value.length} characters • Links are never opened or made clickable
        </span>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={onClear}
            disabled={!value}
            className="min-h-[44px] flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#c7c5d6] bg-transparent text-[14px] font-medium text-[#050038] active:bg-[#f5f5f8] disabled:opacity-45 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
          >
            <Eraser className="w-4 h-4" aria-hidden="true" />
            Clear
          </button>

          <button
            type="button"
            onClick={onScan}
            disabled={!value.trim()}
            className="min-h-[44px] flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#050038] active:bg-[#1e1a4d] text-[14px] font-medium text-white disabled:bg-[#e2e0ec] disabled:text-[#a6a3b8] disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
          >
            <ScanSearch className="w-4 h-4" aria-hidden="true" />
            Scan for Ghosts
          </button>
        </div>
      </div>
    </section>
  );
}
