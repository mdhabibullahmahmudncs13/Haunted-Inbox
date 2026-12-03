import { useState } from "react";
import { AiExplainPanel } from "./components/AiExplainPanel";
import { GhostInspector } from "./components/GhostInspector";
import { GhostText } from "./components/GhostText";
import { MessageInput } from "./components/MessageInput";
import { NextSteps } from "./components/NextSteps";
import { RiskBadge } from "./components/RiskBadge";
import { ShareWarningCard } from "./components/ShareWarningCard";
import { SpookyEmblem } from "./components/SpecimenRivets";
import { ThreeBackdrop } from "./components/ThreeBackdrop";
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

  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  const uniqueFlagTypes = Array.from(new Set(scanResult.findings.map((f) => f.type)));

  return (
    <div className="min-h-screen flex flex-col bg-[#08070A] text-[#F5F2EB]">
      {/* Minimalist Top Navbar matching reference layout + 1px divider */}
      <header className="sticky top-0 z-30 bg-[#08070A]/90 backdrop-blur-md border-b border-[#2E2A38]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-2.5 focus:outline-none shrink-0">
            <SpookyEmblem className="w-8 h-8" />
            <span className="font-gothic text-base sm:text-lg font-bold tracking-wide text-[#F5F2EB]">
              {copy.brandName}
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#9A93A6]"
          >
            <a href="#scanner-desk" className="hover:text-[#F5F2EB] transition-colors">
              {copy.navInbox}
            </a>
            <a href="#crypt-archive" className="hover:text-[#F5F2EB] transition-colors">
              {copy.navCrypt}
            </a>
            <a href="#safety-cards" className="hover:text-[#F5F2EB] transition-colors">
              {copy.navLabRules}
            </a>
            <a href="#exorcise-section" className="hover:text-[#F5F2EB] transition-colors">
              {copy.navExorcise}
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <div
              role="group"
              aria-label="Interface language"
              className="inline-flex items-center rounded-full bg-[#121016] p-1 border border-[#2E2A38]"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`min-h-[32px] px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  lang === "en"
                    ? "bg-[#E25518] text-[#F5F2EB]"
                    : "text-[#9A93A6] hover:text-[#F5F2EB]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("bn")}
                aria-pressed={lang === "bn"}
                className={`min-h-[32px] px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  lang === "bn"
                    ? "bg-[#E25518] text-[#F5F2EB]"
                    : "text-[#9A93A6] hover:text-[#F5F2EB]"
                }`}
              >
                বাংলা
              </button>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection("scanner-desk")}
              className="hidden sm:inline-flex min-h-[38px] items-center px-5 py-1.5 rounded-full border border-[#E25518] bg-transparent text-[#F5F2EB] text-sm font-medium hover:bg-[#E25518]/15 hover:shadow-[0_0_18px_rgba(226,85,24,0.35)] transition-all cursor-pointer"
            >
              {copy.navCta}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Full-bleed Gothic Graveyard × Frankenstein Lab Hero with procedural Three.js scene */}
        <section className="relative min-h-[470px] sm:min-h-[540px] flex flex-col justify-between overflow-hidden border-b border-[#2E2A38]">
          <ThreeBackdrop />
          <div aria-hidden="true" className="hero-ember-fog absolute inset-0" />

          <div className="relative z-10 max-w-[1240px] w-full mx-auto px-4 sm:px-8 pt-12 pb-10 sm:pt-16 sm:pb-12 flex-1 flex flex-col justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#121016]/85 border border-[#2E2A38] text-xs font-medium text-[#9A93A6] mb-5">
                <span className="w-2 h-2 rounded-full bg-[#7CFF4E] animate-bio-pulse" />
                <span>{copy.promoBadge} • {copy.noLogin}</span>
              </div>

              <h1 className="font-gothic text-3xl sm:text-5xl lg:text-[54px] font-bold leading-[1.12] tracking-wide text-[#F5F2EB] drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
                {copy.heroTitle}
              </h1>

              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#9A93A6] max-w-xl">
                {copy.heroSubtitle}
              </p>
            </div>

            {/* Lower-third centered burnt-orange CTA */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("scanner-desk")}
                className="pumpkin-cta min-h-[48px] px-8 py-3 rounded-full text-base font-semibold tracking-wide cursor-pointer shadow-[0_0_24px_rgba(226,85,24,0.35)]"
              >
                {copy.heroPrimaryCta}
              </button>
              <button
                type="button"
                onClick={() => {
                  handleSelectSample(SAMPLE_MESSAGES[1]);
                  scrollToSection("scanner-desk");
                }}
                className="min-h-[48px] px-6 py-3 rounded-full border border-[#E25518]/80 bg-[#08070A]/70 text-[#F5F2EB] text-sm font-medium hover:bg-[#E25518]/15 cursor-pointer transition-colors"
              >
                {copy.heroSecondaryCta}
              </button>
            </div>
          </div>
        </section>

        {/* Interactive Frankenstein Triage Workspace */}
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-10 space-y-6">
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
              <RiskBadge
                result={scanResult}
                lang={lang}
                onSelectFlagType={handleSelectFlagType}
                onExorcise={() => scrollToSection("exorcise-section")}
              />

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

      <footer className="border-t border-dashed border-[#2E2A38] bg-[#08070A] py-10 px-4 sm:px-8">
        <div className="max-w-[1240px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <SpookyEmblem className="w-6 h-6" />
              <span className="font-gothic text-sm font-bold text-[#F5F2EB]">
                {copy.brandName}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#9A93A6] leading-relaxed">
              {copy.footerTagline}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#F5F2EB] mb-2.5">{copy.footerColFlags}</h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#9A93A6]">
              <li>OTP / PIN requests (60 pts)</li>
              <li>Suspicious links (35 pts)</li>
              <li>Advance fees (35 pts)</li>
              <li>Rewards, urgency &amp; impersonation</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#F5F2EB] mb-2.5">{copy.footerColSafety}</h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#9A93A6]">
              <li>Never marks a message safe</li>
              <li>Never opens or linkifies URLs</li>
              <li>Zero message storage</li>
              <li>Made-up samples only</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#F5F2EB] mb-2.5">{copy.footerColProject}</h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#9A93A6]">
              <li>Costume Contest Entry</li>
              <li>Procedural Three.js Diorama</li>
              <li>MIT Open Source License</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
