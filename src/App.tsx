import { useState } from "react";
import { AiExplainPanel } from "./components/AiExplainPanel";
import { GhostIcon } from "./components/GhostIcon";
import { GhostInspector } from "./components/GhostInspector";
import { GhostText } from "./components/GhostText";
import { MessageInput } from "./components/MessageInput";
import { NextSteps } from "./components/NextSteps";
import { RiskBadge } from "./components/RiskBadge";
import { ShareWarningCard } from "./components/ShareWarningCard";
import { UI_COPY, type UiLang } from "./data/i18n";
import { SAMPLE_MESSAGES, type SampleMessage } from "./data/samples";
import { scanMessage } from "./scanner/score";
import type { Finding, FlagType, ScanResult } from "./scanner/types";

export function App() {
  const [lang, setLang] = useState<UiLang>("en");
  const [draftText, setDraftText] = useState<string>(SAMPLE_MESSAGES[0].text);
  const [scannedText, setScannedText] = useState<string>(SAMPLE_MESSAGES[0].text);
  const [activeSampleId, setActiveSampleId] = useState<string | null>(SAMPLE_MESSAGES[0].id);
  const [scanResult, setScanResult] = useState<ScanResult>(() =>
    scanMessage(SAMPLE_MESSAGES[0].text)
  );
  const [selectedFinding, setSelectedFinding] = useState<Finding | null>(
    () => scanResult.findings[0] ?? null
  );
  const [hasScanned, setHasScanned] = useState<boolean>(true);

  const copy = UI_COPY[lang];

  function runScan(nextText: string, sampleId: string | null = null) {
    const result = scanMessage(nextText);
    setScannedText(nextText);
    setActiveSampleId(sampleId);
    setScanResult(result);
    setSelectedFinding(result.findings[0] ?? null);
    setHasScanned(true);
  }

  function handleSelectSample(sample: SampleMessage) {
    setDraftText(sample.text);
    runScan(sample.text, sample.id);
  }

  function handleClear() {
    setDraftText("");
    setScannedText("");
    setActiveSampleId(null);
    setScanResult({ findings: [], score: 0, level: "no_known_flags" });
    setSelectedFinding(null);
    setHasScanned(false);
  }

  function handleSelectFlagType(type: FlagType) {
    const match = scanResult.findings.find((f) => f.type === type);
    if (match) {
      setSelectedFinding(match);
    }
  }

  function scrollToScanner() {
    document.getElementById("scanner-desk")?.scrollIntoView({ behavior: "smooth" });
  }

  const uniqueFlagTypes = Array.from(new Set(scanResult.findings.map((f) => f.type)));

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#050038]">
      {/* Sticky black promo strip above top nav */}
      <div className="bg-[#050038] text-white text-[14px] font-medium px-4 py-2.5 text-center">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-semibold bg-[#ffd02f] text-[#050038] mr-2.5">
          {copy.promoBadge}
        </span>
        <span className="text-white/95">{copy.promoText}</span>
      </div>

      {/* Sticky white top nav */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-[#eeeef4]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-6 min-w-0">
            <a href="#top" className="flex items-center gap-2.5 focus:outline-none shrink-0">
              <span className="w-9 h-9 rounded-[8px] bg-[#ffd02f] text-[#050038] flex items-center justify-center shrink-0">
                <GhostIcon className="w-5 h-5" />
              </span>
              <span className="text-[17px] sm:text-[18px] font-medium tracking-[-0.3px] text-[#050038] truncate">
                {copy.brandName}
              </span>
            </a>

            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-5 text-[14px] font-medium text-[#4c4969]"
            >
              <a href="#scanner-desk" className="hover:text-[#050038]">
                {copy.navScanner}
              </a>
              <a href="#safety-cards" className="hover:text-[#050038]">
                {copy.navHowItWorks}
              </a>
              <a href="#footer-info" className="hover:text-[#050038]">
                {copy.navSafety}
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {/* Two-state pill toggle for English / Bangla interface */}
            <div
              role="group"
              aria-label="Interface language"
              className="inline-flex items-center rounded-full bg-[#f5f5f8] p-1 border border-[#e2e0ec]"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`min-h-[34px] px-3 py-1 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                  lang === "en"
                    ? "bg-[#050038] text-white"
                    : "text-[#686582] hover:text-[#050038]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("bn")}
                aria-pressed={lang === "bn"}
                className={`min-h-[34px] px-3 py-1 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                  lang === "bn"
                    ? "bg-[#050038] text-white"
                    : "text-[#686582] hover:text-[#050038]"
                }`}
              >
                বাংলা
              </button>
            </div>

            <button
              type="button"
              onClick={scrollToScanner}
              className="hidden sm:inline-flex min-h-[40px] px-5 py-2 rounded-full bg-[#050038] active:bg-[#1e1a4d] text-white text-[14px] font-medium cursor-pointer"
            >
              {copy.navCta}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero band on stark white canvas */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-10 pb-8 sm:pt-14 sm:pb-10 text-center">
          <h1 className="text-[36px] sm:text-[48px] lg:text-[60px] font-medium leading-[1.08] tracking-[-1.2px] text-[#050038] max-w-3xl mx-auto">
            {copy.heroTitle}
          </h1>
          <p className="mt-4 text-[16px] sm:text-[18px] font-normal leading-[1.5] text-[#4c4969] max-w-2xl mx-auto">
            {copy.heroSubtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={scrollToScanner}
              className="min-h-[44px] px-6 py-3 rounded-full bg-[#050038] active:bg-[#1e1a4d] text-white text-[14px] font-medium cursor-pointer"
            >
              {copy.heroPrimaryCta}
            </button>
            <button
              type="button"
              onClick={() => handleSelectSample(SAMPLE_MESSAGES[1])}
              className="min-h-[44px] px-6 py-3 rounded-full border border-[#c7c5d6] bg-transparent text-[#050038] text-[14px] font-medium active:bg-[#f5f5f8] cursor-pointer"
            >
              {copy.heroSecondaryCta}
            </button>
          </div>
        </section>

        {/* Interactive workspace */}
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 pb-16 space-y-6">
          <MessageInput
            value={draftText}
            activeSampleId={activeSampleId}
            lang={lang}
            onChange={(next) => {
              setDraftText(next);
              setActiveSampleId(null);
            }}
            onScan={() => runScan(draftText, activeSampleId)}
            onSelectSample={handleSelectSample}
            onClear={handleClear}
          />

          {hasScanned && (
            <div className="space-y-6">
              <RiskBadge result={scanResult} lang={lang} onSelectFlagType={handleSelectFlagType} />

              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
                <div className="lg:col-span-3">
                  <GhostText
                    text={scannedText}
                    findings={scanResult.findings}
                    selectedFinding={selectedFinding}
                    lang={lang}
                    onSelectFinding={setSelectedFinding}
                  />
                </div>

                <div className="lg:col-span-2">
                  <GhostInspector
                    finding={selectedFinding}
                    totalFindings={scanResult.findings.length}
                    lang={lang}
                  />
                </div>
              </div>

              <NextSteps result={scanResult} lang={lang} />

              <ShareWarningCard scannedText={scannedText} result={scanResult} lang={lang} />

              <AiExplainPanel
                scannedText={scannedText}
                flagTypes={uniqueFlagTypes}
                lang={lang}
              />
            </div>
          )}
        </div>
      </main>

      {/* Dark footer region */}
      <footer id="footer-info" className="bg-[#050038] text-white py-12 sm:py-16 px-4 sm:px-8">
        <div className="max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-7 h-7 rounded-[6px] bg-[#ffd02f] text-[#050038] flex items-center justify-center">
                <GhostIcon className="w-4 h-4" />
              </span>
              <span className="text-[16px] font-medium text-white">{copy.brandName}</span>
            </div>
            <p className="text-[14px] text-white/75 leading-[1.5]">{copy.footerTagline}</p>
          </div>

          <div>
            <h3 className="text-[16px] font-medium text-white mb-3">{copy.footerColFlags}</h3>
            <ul className="space-y-1.5 text-[14px] text-white/75">
              <li>OTP / PIN requests (60 pts)</li>
              <li>Suspicious links (35 pts)</li>
              <li>Advance fees (35 pts)</li>
              <li>Rewards, urgency &amp; impersonation</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[16px] font-medium text-white mb-3">{copy.footerColSafety}</h3>
            <ul className="space-y-1.5 text-[14px] text-white/75">
              <li>Never marks a message safe</li>
              <li>Never opens or linkifies URLs</li>
              <li>Zero message storage</li>
              <li>Made-up samples only</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[16px] font-medium text-white mb-3">{copy.footerColProject}</h3>
            <ul className="space-y-1.5 text-[14px] text-white/75">
              <li>Kiroween 2026 Costume Contest</li>
              <li>Vitest + fast-check verified</li>
              <li>MIT Open Source License</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
