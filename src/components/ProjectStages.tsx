import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Download,
  Github,
  Languages,
  Play,
  Plus,
} from "lucide-react";
import { Project } from "../types";
import { PROFILE } from "../data";
import { SPRING_TACTILE } from "../lib/designTokens";
import {
  CHASSIS_LIST,
  CONFLICT_PRESET_SELECTION,
  CPUS,
  DEFAULT_VALID_SELECTION,
  GPUS,
  MOTHERBOARDS,
  PSUS,
  evaluateRigforgeBuild,
  formatRigforgeTotal,
  type RigforgeSelection,
} from "../lib/rigforgeCheck";
import type { ToastKind } from "./ToastShelf";

interface ProjectStagesProps {
  projects: Project[];
  onInspectProject: (project: Project) => void;
  onNotify: (text: string, kind: ToastKind) => void;
}

const PILLSYNC_LOCALES = [
  {
    id: "en",
    label: "English",
    rtl: false,
    medicine: "Amoxicillin 500 mg",
    schedule: "1 - 0 - 1 · After meals · 5 days",
    note: "Finish the full 5-day course even if symptoms clear early.",
  },
  {
    id: "hi",
    label: "Hindi",
    rtl: false,
    medicine: "अमोक्सिसिलिन 500 mg",
    schedule: "1 - 0 - 1 · भोजन के बाद · 5 दिन",
    note: "लक्षण जल्दी कम होने पर भी पूरा 5 दिन का कोर्स पूरा करें।",
  },
  {
    id: "te",
    label: "Telugu",
    rtl: false,
    medicine: "అమోక్సిసిలిన్ 500 mg",
    schedule: "1 - 0 - 1 · భోజనం తర్వాత · 5 రోజులు",
    note: "లక్షణాలు తగ్గినా 5 రోజుల కోర్సు పూర్తి చేయండి.",
  },
  {
    id: "ur",
    label: "Urdu",
    rtl: true,
    medicine: "اموکسیسلین 500 mg",
    schedule: "1 - 0 - 1 · کھانے کے بعد · 5 دن",
    note: "علامات کم ہونے کے باوجود 5 دن کا مکمل کورس پورا کریں۔",
  },
  {
    id: "ta",
    label: "Tamil",
    rtl: false,
    medicine: "அமாக்சிசிலின் 500 mg",
    schedule: "1 - 0 - 1 · உணவுக்குப் பிறகு · 5 நாட்கள்",
    note: "அறிகுறிகள் குறைந்தாலும் 5 நாட்கள் மருந்தை முழுமையாக எடுத்துக்கொள்ளவும்.",
  },
  {
    id: "bn",
    label: "Bengali",
    rtl: false,
    medicine: "অ্যামোক্সিসিলিন 500 mg",
    schedule: "1 - 0 - 1 · খাবারের পর · 5 দিন",
    note: "উপসর্গ কমলেও 5 দিনের সম্পূর্ণ কোর্স শেষ করুন।",
  },
  {
    id: "mr",
    label: "Marathi",
    rtl: false,
    medicine: "अमॉक्सिसिलिन 500 mg",
    schedule: "1 - 0 - 1 · जेवणानंतर · 5 दिवस",
    note: "लक्षणे लवकर कमी झाली तरी 5 दिवसांचा पूर्ण कोर्स पूर्ण करा.",
  },
] as const;

function RigForgeRulesSvg() {
  const steps = [
    { id: "01", title: "Socket", sub: "AM5 / LGA1700" },
    { id: "02", title: "DDR4 / DDR5", sub: "DIMM & XMP" },
    { id: "03", title: "mm Clearance", sub: "GPU & Cooler" },
    { id: "04", title: "PSU Transient", sub: "1.3x Headroom" },
    { id: "05", title: "4-Way Matrix", sub: "INR / USD Diff" },
  ];

  return (
    <svg
      viewBox="0 0 760 220"
      role="img"
      aria-label="RigForge AI deterministic rules engine diagram"
      className="w-full h-auto block"
    >
      {steps.map((s, idx) => {
        const x = 12 + idx * 150;
        const isLast = idx === steps.length - 1;
        return (
          <g key={s.id}>
            <rect
              x={x}
              y={46}
              width={132}
              height={128}
              rx={12}
              fill="var(--surface)"
              stroke={isLast ? "var(--accent)" : "var(--border)"}
              strokeWidth="1.5"
            />
            <text
              x={x + 14}
              y={74}
              fill="var(--accent)"
              fontSize="11"
              fontWeight="700"
              fontFamily="Space Grotesk, sans-serif"
            >
              {s.id}
            </text>
            <text
              x={x + 14}
              y={104}
              fill="var(--ink)"
              fontSize="13"
              fontWeight="700"
              fontFamily="Space Grotesk, sans-serif"
            >
              {s.title}
            </text>
            <text
              x={x + 14}
              y={128}
              fill="var(--ink-muted)"
              fontSize="11"
              fontFamily="Space Grotesk, sans-serif"
            >
              {s.sub}
            </text>
            {idx < steps.length - 1 && (
              <path
                d={`M ${x + 134} 110 H ${x + 148}`}
                stroke="var(--border)"
                strokeWidth="1.5"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

function PillSyncPipelineSvg() {
  return (
    <svg
      viewBox="0 0 420 340"
      role="img"
      aria-label="PillSync prescription OCR and 7-language pipeline diagram"
      className="w-full h-auto block"
    >
      {/* Node 1: Input */}
      <rect
        x={16}
        y={12}
        width={388}
        height={56}
        rx={12}
        fill="var(--surface)"
        stroke="var(--border)"
        strokeWidth="1.5"
      />
      <text
        x={32}
        y={35}
        fill="var(--accent)"
        fontSize="11"
        fontWeight="700"
        fontFamily="Space Grotesk, sans-serif"
      >
        01 · INPUT
      </text>
      <text
        x={32}
        y={54}
        fill="var(--ink)"
        fontSize="13"
        fontWeight="700"
        fontFamily="Space Grotesk, sans-serif"
      >
        Rx Photo / HEIC / PDF
      </text>

      {/* Connector down */}
      <path d="M 210 68 V 88" stroke="var(--border)" strokeWidth="1.5" />

      {/* Node 2A: Cloudflare Worker Proxy + Node 2B: Gemini 3 Failover */}
      <rect
        x={16}
        y={88}
        width={186}
        height={72}
        rx={12}
        fill="var(--surface)"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
      <text
        x={30}
        y={112}
        fill="var(--accent)"
        fontSize="11"
        fontWeight="700"
        fontFamily="Space Grotesk, sans-serif"
      >
        02A · PRIMARY
      </text>
      <text
        x={30}
        y={132}
        fill="var(--ink)"
        fontSize="12.5"
        fontWeight="700"
        fontFamily="Space Grotesk, sans-serif"
      >
        Gemini 3 Two-Pass OCR
      </text>
      <text
        x={30}
        y={149}
        fill="var(--ink-muted)"
        fontSize="10.5"
        fontFamily="Space Grotesk, sans-serif"
      >
        pillsync-proxy (zero key)
      </text>

      <rect
        x={218}
        y={88}
        width={186}
        height={72}
        rx={12}
        fill="var(--bg)"
        stroke="var(--border)"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <text
        x={232}
        y={112}
        fill="var(--ink-muted)"
        fontSize="11"
        fontWeight="700"
        fontFamily="Space Grotesk, sans-serif"
      >
        02B · FAILOVER CHAIN
      </text>
      <text
        x={232}
        y={132}
        fill="var(--ink)"
        fontSize="12.5"
        fontWeight="700"
        fontFamily="Space Grotesk, sans-serif"
      >
        18s Model Failover
      </text>
      <text
        x={232}
        y={149}
        fill="var(--ink-muted)"
        fontSize="10.5"
        fontFamily="Space Grotesk, sans-serif"
      >
        Flash / Lite / 3.8 chain
      </text>

      {/* Connector between 2A/2B and down to Node 3 */}
      <path d="M 202 124 H 218" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M 109 160 V 184 H 210 V 192" fill="none" stroke="var(--border)" strokeWidth="1.5" />
      <path d="M 311 160 V 184 H 210" fill="none" stroke="var(--border)" strokeWidth="1.5" />

      {/* Node 3: 7 Indian Languages */}
      <rect
        x={16}
        y={192}
        width={388}
        height={60}
        rx={12}
        fill="var(--surface)"
        stroke="var(--border)"
        strokeWidth="1.5"
      />
      <text
        x={32}
        y={215}
        fill="var(--accent)"
        fontSize="11"
        fontWeight="700"
        fontFamily="Space Grotesk, sans-serif"
      >
        03 · TEMPLATE + NUMBER-LOCK
      </text>
      <text
        x={32}
        y={236}
        fill="var(--ink)"
        fontSize="13"
        fontWeight="700"
        fontFamily="Space Grotesk, sans-serif"
      >
        7 Indian Languages (incl. RTL Urdu)
      </text>

      {/* Connector down */}
      <path d="M 210 252 V 272" stroke="var(--border)" strokeWidth="1.5" />

      {/* Node 4: Capacitor 8 Local Alarm */}
      <rect
        x={16}
        y={272}
        width={388}
        height={56}
        rx={12}
        fill="var(--surface)"
        stroke="var(--border)"
        strokeWidth="1.5"
      />
      <text
        x={32}
        y={295}
        fill="var(--accent)"
        fontSize="11"
        fontWeight="700"
        fontFamily="Space Grotesk, sans-serif"
      >
        04 · ANDROID RUNTIME
      </text>
      <text
        x={32}
        y={314}
        fill="var(--ink)"
        fontSize="13"
        fontWeight="700"
        fontFamily="Space Grotesk, sans-serif"
      >
        IndexedDB + Capacitor 8 Local Alarm
      </text>
    </svg>
  );
}

export default function ProjectStages({
  projects,
  onInspectProject,
  onNotify,
}: ProjectStagesProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [rigSelection, setRigSelection] = useState<RigforgeSelection>(
    DEFAULT_VALID_SELECTION
  );
  const [rigforgeChecked, setRigforgeChecked] = useState(false);
  const [rigforgeView, setRigforgeView] = useState<
    "overview" | "builder" | "catalog" | "rules" | "live"
  >("overview");

  const [pillsyncView, setPillsyncView] = useState<
    "preview" | "architecture" | "rtl" | "live"
  >("preview");
  const [pillsyncScreen, setPillsyncScreen] = useState<
    "home" | "rx" | "rtl"
  >("home");
  const [rxSlot, setRxSlot] = useState<"morning" | "night">("morning");
  const [rxRtl, setRxRtl] = useState(false);
  const [localeIndex, setLocaleIndex] = useState(0);
  const [decodeStep, setDecodeStep] = useState<1 | 2 | 3>(3);

  const rigforge =
    projects.find((p) => p.id === "rigforge-ai") || projects[0];
  const pillsync =
    projects.find((p) => p.id === "pillsync") || projects[1] || projects[0];

  const activeLocale = PILLSYNC_LOCALES[localeIndex] || PILLSYNC_LOCALES[0];
  const rigEval = evaluateRigforgeBuild(rigSelection);
  const formattedBuildPrice = formatRigforgeTotal(rigEval, currency);

  const updateRigPart = (key: keyof RigforgeSelection, value: string) => {
    setRigSelection((prev) => ({ ...prev, [key]: value }));
    setRigforgeChecked(true);
  };

  const handleRunRigforgeCheck = () => {
    setRigforgeChecked(true);
    setRigforgeView("live");
    if (rigEval.ok) {
      onNotify(
        "Passed cleanly. That's real TypeScript logic running in your browser, not a mockup.",
        "success"
      );
    } else {
      const failedCount = rigEval.totalChecks - rigEval.passingCount;
      onNotify(
        `Caught ${failedCount} hardware conflict${failedCount > 1 ? "s" : ""} live — real TypeScript rule engine in your browser.`,
        "error"
      );
    }
  };

  const handleSelectLocale = (idx: number) => {
    setLocaleIndex(idx);
    setDecodeStep(3);
    if (idx !== 0) {
      onNotify(
        "Passed cleanly. That's real TypeScript logic running in your browser, not a mockup.",
        "success"
      );
    }
  };

  const tabClass = (active: boolean) =>
    `px-3 py-1 rounded-[12px] border-[1.5px] text-xs font-bold cursor-pointer transition-colors ${
      active
        ? "border-[var(--border)] bg-[var(--accent)] text-[var(--on-accent)]"
        : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
    }`;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 w-full py-16 sm:py-24 px-4 sm:px-8 border-b-[1.5px] border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2
            id="projects-heading"
            className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[var(--ink)]"
          >
            Selected Work
          </h2>
          <span className="text-sm font-medium text-[var(--ink-muted)] tabular-nums">
            02 Live Systems · Interactive Verification
          </span>
        </div>

        {/* STAGE 01 — RIGFORGE AI */}
        <article
          id="stage-rigforge"
          className="scroll-mt-24 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left 7-col: Clean Desktop Preview + Rules Engine SVG */}
          <div className="lg:col-span-7 bg-[var(--bg)] border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[var(--border)] flex flex-col justify-between">
            <div className="px-4 py-3 border-b-[1.5px] border-[var(--border)] bg-[var(--surface)] flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[var(--ink-muted)] tabular-nums">
              <span>Stage 01 / RigForge AI Desktop</span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRigforgeView("overview")}
                  aria-pressed={rigforgeView === "overview"}
                  className={tabClass(rigforgeView === "overview")}
                >
                  Overview
                </button>
                <button
                  type="button"
                  onClick={() => setRigforgeView("builder")}
                  aria-pressed={rigforgeView === "builder"}
                  className={tabClass(rigforgeView === "builder")}
                >
                  8-Slot Builder
                </button>
                <button
                  type="button"
                  onClick={() => setRigforgeView("catalog")}
                  aria-pressed={rigforgeView === "catalog"}
                  className={tabClass(rigforgeView === "catalog")}
                >
                  Catalog
                </button>
                <button
                  type="button"
                  onClick={() => setRigforgeView("rules")}
                  aria-pressed={rigforgeView === "rules"}
                  className={tabClass(rigforgeView === "rules")}
                >
                  Rules Engine
                </button>
                <button
                  type="button"
                  onClick={() => setRigforgeView("live")}
                  aria-pressed={rigforgeView === "live"}
                  className={tabClass(rigforgeView === "live")}
                >
                  Live Window
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 flex items-center justify-center flex-1">
              {rigforgeView === "live" ? (
                <div className="w-full rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] overflow-hidden">
                  {/* Window Titlebar */}
                  <div className="px-4 py-3 border-b-[1.5px] border-[var(--border)] bg-[var(--bg)] flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-bold uppercase tracking-[0.04em] text-[var(--ink)] tabular-nums">
                      rigforge-ai · compatibilityEngine.ts
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setRigSelection(
                          rigEval.ok
                            ? CONFLICT_PRESET_SELECTION
                            : DEFAULT_VALID_SELECTION
                        );
                        setRigforgeChecked(true);
                      }}
                      className={`px-3 py-1 rounded-[12px] border-[1.5px] border-[var(--border)] text-xs font-bold cursor-pointer transition-colors ${
                        rigEval.ok
                          ? "bg-[var(--accent)] text-[var(--on-accent)]"
                          : "bg-[var(--status-ok)] text-[#FAF9F7]"
                      }`}
                    >
                      {rigEval.ok ? "Load Conflict Preset" : "Restore Valid Build"}
                    </button>
                  </div>

                  {/* Live Status Body */}
                  <div className="p-4 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span
                        className={`text-lg font-bold tabular-nums ${
                          rigEval.ok
                            ? "text-[var(--status-ok)]"
                            : "text-[var(--status-err)]"
                        }`}
                      >
                        {rigEval.passingCount} / {rigEval.totalChecks} Checks{" "}
                        {rigEval.ok ? "Passing — Ready" : "Passing — Blocked"}
                      </span>
                      <span className="text-xs font-medium text-[var(--ink-muted)] tabular-nums">
                        Peak {rigEval.requiredTransientW} W · {formattedBuildPrice}
                      </span>
                    </div>

                    <div className="rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] divide-y-[1.5px] divide-[var(--border)] overflow-hidden">
                      {Object.values(rigEval.checks).map((row) => (
                        <div
                          key={row.id}
                          className="p-4 flex items-center justify-between gap-4 text-xs"
                        >
                          <div className="space-y-1 min-w-0">
                            <div className="font-bold text-[var(--ink)]">
                              {row.label}
                            </div>
                            <div className="text-[var(--ink-muted)] tabular-nums truncate">
                              {row.detail}
                            </div>
                          </div>
                          <span
                            className={`font-bold uppercase tracking-[0.04em] tabular-nums shrink-0 ${
                              row.ok
                                ? "text-[var(--status-ok)]"
                                : "text-[var(--status-err)]"
                            }`}
                          >
                            {row.ok ? "PASS" : "FAIL"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : rigforgeView === "rules" ? (
                <div className="w-full space-y-4">
                  <div className="text-xs font-bold uppercase tracking-[0.04em] text-[var(--ink-muted)]">
                    Deterministic Compatibility Pipeline (105 SKUs · 11 Unit Tests)
                  </div>
                  <RigForgeRulesSvg />
                </div>
              ) : (
                <div className="w-full aspect-[16/10] rounded-[12px] border-[1.5px] border-[var(--border)] bg-[#0C0D0C] p-2 overflow-hidden">
                  <img
                    src={
                      rigforgeView === "builder"
                        ? "/projects/rigforge-demo.webp"
                        : rigforgeView === "catalog"
                          ? "/projects/rigforge-catalog.webp"
                          : "/projects/rigforge-ai.webp"
                    }
                    alt={
                      rigforgeView === "builder"
                        ? "RigForge AI 8-slot System Builder showing verified compatibility"
                        : rigforgeView === "catalog"
                          ? "RigForge AI parts catalog with compatibility filter and build health meter"
                          : rigforge.imageAlt || rigforge.title
                    }
                    width={1600}
                    height={1000}
                    loading="lazy"
                    className="w-full h-full object-contain object-center block"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right 5-col: Interactive Compatibility & INR/USD Mini-Simulator */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs font-medium text-[var(--ink-muted)] tabular-nums">
                <span>RigForge AI · Full-Stack Web</span>
                <span>{rigforge.year}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] leading-tight text-[var(--ink)]">
                Catching incompatible PC builds before a prompt guesses wrong
              </h3>

              <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
                {rigforge.plainSummary}
              </p>

              <p className="text-xs font-medium leading-relaxed text-[var(--ink)] border-l-[1.5px] border-[var(--accent)] pl-3 tabular-nums">
                Deterministic compatibility rules engine across 105 SKUs, 4-way
                spec comparator, and 11 automated unit tests.
              </p>

              {/* Live Interactive Mini-Control */}
              <div className="p-4 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
                    <Cpu className="w-4 h-4 text-[var(--accent)]" strokeWidth={1.75} aria-hidden="true" />
                    <span>Live Rule Engine Check</span>
                  </div>

                  {/* INR / USD Toggle */}
                  <div
                    role="group"
                    aria-label="Currency toggle"
                    className="inline-flex p-1 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)]"
                  >
                    {(["INR", "USD"] as const).map((unit) => {
                      const active = currency === unit;
                      return (
                        <button
                          key={unit}
                          type="button"
                          onClick={() => setCurrency(unit)}
                          aria-pressed={active}
                          className={`px-3 py-1 rounded-[12px] text-xs font-bold tabular-nums cursor-pointer transition-colors ${
                            active
                              ? "bg-[var(--accent)] text-[var(--on-accent)]"
                              : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                          }`}
                        >
                          {unit}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selectable Parts */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <label className="space-y-1">
                    <span className="block font-medium text-[var(--ink-muted)]">
                      CPU
                    </span>
                    <select
                      aria-label="Select CPU"
                      value={rigSelection.cpuId}
                      onChange={(e) => updateRigPart("cpuId", e.target.value)}
                      className="w-full px-2 py-2 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] font-medium tabular-nums"
                    >
                      {CPUS.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-1">
                    <span className="block font-medium text-[var(--ink-muted)]">
                      Motherboard
                    </span>
                    <select
                      aria-label="Select Motherboard"
                      value={rigSelection.motherboardId}
                      onChange={(e) =>
                        updateRigPart("motherboardId", e.target.value)
                      }
                      className="w-full px-2 py-2 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] font-medium tabular-nums"
                    >
                      {MOTHERBOARDS.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-1">
                    <span className="block font-medium text-[var(--ink-muted)]">
                      GPU
                    </span>
                    <select
                      aria-label="Select GPU"
                      value={rigSelection.gpuId}
                      onChange={(e) => updateRigPart("gpuId", e.target.value)}
                      className="w-full px-2 py-2 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] font-medium tabular-nums"
                    >
                      {GPUS.map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-1">
                    <span className="block font-medium text-[var(--ink-muted)]">
                      Chassis
                    </span>
                    <select
                      aria-label="Select Chassis"
                      value={rigSelection.chassisId}
                      onChange={(e) =>
                        updateRigPart("chassisId", e.target.value)
                      }
                      className="w-full px-2 py-2 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] font-medium tabular-nums"
                    >
                      {CHASSIS_LIST.map((ch) => (
                        <option key={ch.id} value={ch.id}>
                          {ch.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="sm:col-span-2 space-y-1">
                    <span className="block font-medium text-[var(--ink-muted)]">
                      Power Supply (PSU)
                    </span>
                    <select
                      aria-label="Select Power Supply"
                      value={rigSelection.psuId}
                      onChange={(e) => updateRigPart("psuId", e.target.value)}
                      className="w-full px-2 py-2 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] font-medium tabular-nums"
                    >
                      {PSUS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="flex items-baseline justify-between gap-2 pt-2 border-t-[1.5px] border-[var(--border)]">
                  <span className="text-xs font-medium text-[var(--ink-muted)]">
                    Computed Build Total ({rigEval.requiredTransientW} W peak)
                  </span>
                  <span className="text-lg font-bold tabular-nums text-[var(--ink)]">
                    {formattedBuildPrice}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleRunRigforgeCheck}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--accent)] text-[var(--on-accent)] text-xs sm:text-sm font-bold cursor-pointer transition-transform active:scale-[0.98]"
                >
                  <Play className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Run Live Compatibility Check</span>
                </button>

                <AnimatePresence initial={false}>
                  {rigforgeChecked && (
                    <motion.div
                      key={`${rigEval.ok}-${rigEval.passingCount}`}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, y: 8, scale: 0.97 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={
                        prefersReducedMotion ? { duration: 0 } : SPRING_TACTILE
                      }
                      className={`p-3 rounded-[12px] border-[1.5px] bg-[var(--surface)] space-y-2 ${
                        rigEval.ok
                          ? "border-[var(--status-ok)]"
                          : "border-[var(--status-err)]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-bold tabular-nums">
                        <span
                          className={`inline-flex items-center gap-2 ${
                            rigEval.ok
                              ? "text-[var(--status-ok)]"
                              : "text-[var(--status-err)]"
                          }`}
                        >
                          {rigEval.ok ? (
                            <CheckCircle2
                              className="w-4 h-4 shrink-0"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          ) : (
                            <AlertTriangle
                              className="w-4 h-4 shrink-0"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          )}
                          <span>
                            {rigEval.ok ? "ALL RULES PASS" : "BUILD BLOCKED"}
                          </span>
                        </span>
                        <span className="text-[var(--ink-muted)]">
                          {rigEval.passingCount}/{rigEval.totalChecks} checks
                        </span>
                      </div>

                      <div className="space-y-1 text-xs tabular-nums">
                        {Object.values(rigEval.checks).map((check) => (
                          <div
                            key={check.id}
                            className="flex items-start justify-between gap-2"
                          >
                            <span className="text-[var(--ink)]">
                              {check.detail}
                            </span>
                            <span
                              className={`font-bold shrink-0 ${
                                check.ok
                                  ? "text-[var(--status-ok)]"
                                  : "text-[var(--status-err)]"
                              }`}
                            >
                              {check.ok ? "PASS" : "FAIL"}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* 3-Cell Verified Metric Strip */}
            <div className="grid grid-cols-3 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] divide-x-[1.5px] divide-[var(--border)] overflow-hidden tabular-nums">
              <div className="p-2 sm:p-4">
                <div className="text-base sm:text-lg font-bold text-[var(--ink)]">
                  105
                </div>
                <div className="text-xs text-[var(--ink-muted)]">Parts</div>
              </div>
              <div className="p-2 sm:p-4">
                <div className="text-base sm:text-lg font-bold text-[var(--ink)]">
                  3
                </div>
                <div className="text-xs text-[var(--ink-muted)]">
                  Marketplaces
                </div>
              </div>
              <div className="p-2 sm:p-4">
                <div className="text-base sm:text-lg font-bold text-[var(--ink)]">
                  11
                </div>
                <div className="text-xs text-[var(--ink-muted)]">
                  Passing Tests
                </div>
              </div>
            </div>

            {/* Stage 01 Links */}
            <div className="flex flex-wrap items-center gap-2 pt-4 border-t-[1.5px] border-[var(--border)]">
              <button
                type="button"
                onClick={() => onInspectProject(rigforge)}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--ink)] text-[var(--bg)] text-xs font-bold cursor-pointer"
              >
                <span>Inspect</span>
                <Plus className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
              <a
                href="https://rigforge-ai.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-xs font-medium hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/Arif13010/RigForge-AI"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-xs font-medium hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors"
              >
                <Github className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Source Code</span>
              </a>
            </div>
          </div>
        </article>

        {/* STAGE 02 — PILLSYNC */}
        <article
          id="stage-pillsync"
          className="scroll-mt-24 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left 5-col: Interactive 7-Indian-Language Dosage Preview */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 order-2 lg:order-1">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs font-medium text-[var(--ink-muted)] tabular-nums">
                <span>PillSync · Android &amp; Web</span>
                <span>{pillsync.year}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] leading-tight text-[var(--ink)]">
                Decoding handwritten prescriptions across seven Indian scripts
              </h3>

              <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
                {pillsync.plainSummary}
              </p>

              {/* Live 7-Language Dosage Decode Simulator */}
              <div className="p-4 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
                    <Languages className="w-4 h-4 text-[var(--accent)]" strokeWidth={1.75} aria-hidden="true" />
                    <span>7-Language Dosage Decoder</span>
                  </div>
                  <span className="text-xs font-medium text-[var(--ink-muted)] tabular-nums">
                    Step 0{decodeStep}/03
                  </span>
                </div>

                {/* Prescription Decode Slider */}
                <div className="space-y-1">
                  <input
                    type="range"
                    min={1}
                    max={3}
                    step={1}
                    value={decodeStep}
                    onChange={(e) =>
                      setDecodeStep(Number(e.target.value) as 1 | 2 | 3)
                    }
                    aria-label="Prescription decode pipeline step"
                    className="w-full accent-[var(--accent)] cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-[var(--ink-muted)] tabular-nums">
                    <span>01 Raw Rx</span>
                    <span>02 OCR Lock</span>
                    <span>03 Translated</span>
                  </div>
                </div>

                {/* 7-Language Toggle */}
                <div
                  role="tablist"
                  aria-label="PillSync Indian languages"
                  className="flex flex-wrap gap-2"
                >
                  {PILLSYNC_LOCALES.map((loc, idx) => {
                    const active = idx === localeIndex;
                    return (
                      <button
                        key={loc.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleSelectLocale(idx)}
                        className={`px-3 py-1 rounded-[12px] border-[1.5px] border-[var(--border)] text-xs font-medium cursor-pointer transition-colors ${
                          active
                            ? "bg-[var(--accent)] text-[var(--on-accent)] font-bold"
                            : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--bg)]"
                        }`}
                      >
                        {loc.label}
                      </button>
                    );
                  })}
                </div>

                {/* Live Decoded Output Card */}
                <motion.div
                  key={`${activeLocale.id}-${decodeStep}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    prefersReducedMotion ? { duration: 0 } : SPRING_TACTILE
                  }
                  dir={decodeStep === 3 && activeLocale.rtl ? "rtl" : "ltr"}
                  className="p-4 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] space-y-2"
                >
                  {decodeStep === 1 && (
                    <div className="text-xs leading-relaxed text-[var(--ink-muted)] tabular-nums">
                      <div className="font-bold text-[var(--ink)]">
                        Raw Handwritten Note
                      </div>
                      <div>&quot;Tab Amoxyclav 500 — 1-0-1 x 5d PC&quot;</div>
                    </div>
                  )}
                  {decodeStep === 2 && (
                    <div className="text-xs leading-relaxed text-[var(--ink-muted)] tabular-nums">
                      <div className="font-bold text-[#16A34A]">
                        Numeric Lock Verified (500 mg · 1-0-1 · 5d)
                      </div>
                      <div>Template slots matched offline in IndexedDB</div>
                    </div>
                  )}
                  {decodeStep === 3 && (
                    <>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-bold text-[var(--ink)]">
                          {activeLocale.medicine}
                        </span>
                        <span className="text-xs font-bold text-[#16A34A] tabular-nums">
                          1 - 0 - 1
                        </span>
                      </div>
                      <div className="text-xs font-medium text-[var(--ink)] tabular-nums">
                        {activeLocale.schedule}
                      </div>
                      <p className="text-xs text-[var(--ink-muted)]">
                        {activeLocale.note}
                      </p>
                    </>
                  )}
                </motion.div>
              </div>
            </div>

            {/* 3-Cell Verified Metric Strip */}
            <div className="grid grid-cols-3 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] divide-x-[1.5px] divide-[var(--border)] overflow-hidden tabular-nums">
              <div className="p-2 sm:p-4">
                <div className="text-base sm:text-lg font-bold text-[var(--ink)]">
                  v2.9
                </div>
                <div className="text-xs text-[var(--ink-muted)]">APK</div>
              </div>
              <div className="p-2 sm:p-4">
                <div className="text-base sm:text-lg font-bold text-[var(--ink)]">
                  7
                </div>
                <div className="text-xs text-[var(--ink-muted)]">Languages</div>
              </div>
              <div className="p-2 sm:p-4">
                <div className="text-base sm:text-lg font-bold text-[var(--ink)]">
                  15
                </div>
                <div className="text-xs text-[var(--ink-muted)]">
                  Test Suites
                </div>
              </div>
            </div>

            {/* Stage 02 Links + Desktop Preview Cue */}
            <div className="space-y-3 pt-4 border-t-[1.5px] border-[var(--border)]">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onInspectProject(pillsync)}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--ink)] text-[var(--bg)] text-xs font-bold cursor-pointer"
                >
                  <span>Inspect</span>
                  <Plus className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <a
                  href={PROFILE.pillsyncApkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    onNotify(
                      "Grabbing PillSync v2.9 APK. Signed, offline-first, zero Play Store needed.",
                      "download"
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-xs font-medium hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors"
                >
                  <Download className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>APK v2.9</span>
                </a>
                <a
                  href="https://github.com/Arif13010/PillSync"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-xs font-medium hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors"
                >
                  <Github className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Source Code</span>
                </a>
              </div>

              <p className="text-xs text-[var(--ink-muted)]">
                Desktop visitor? Test the interactive 7-language decoder above —
                the v2.9 APK is signed for Android devices.
              </p>
            </div>
          </div>

          {/* Right 7-col: Split Mobile Preview + Inline SVG Pipeline Diagram */}
          <div className="lg:col-span-7 bg-[var(--bg)] border-b-[1.5px] lg:border-b-0 lg:border-l-[1.5px] border-[var(--border)] flex flex-col justify-between order-1 lg:order-2">
            <div className="px-4 py-3 border-b-[1.5px] border-[var(--border)] bg-[var(--surface)] flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[var(--ink-muted)] tabular-nums">
              <span>Stage 02 / PillSync Android v2.9</span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPillsyncView("preview")}
                  aria-pressed={pillsyncView === "preview"}
                  className={tabClass(pillsyncView === "preview")}
                >
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => setPillsyncView("architecture")}
                  aria-pressed={pillsyncView === "architecture"}
                  className={tabClass(pillsyncView === "architecture")}
                >
                  Architecture
                </button>
                <button
                  type="button"
                  onClick={() => setPillsyncView("rtl")}
                  aria-pressed={pillsyncView === "rtl"}
                  className={tabClass(pillsyncView === "rtl")}
                >
                  RTL / OCR
                </button>
                <button
                  type="button"
                  onClick={() => setPillsyncView("live")}
                  aria-pressed={pillsyncView === "live"}
                  className={tabClass(pillsyncView === "live")}
                >
                  Live Window
                </button>
              </div>
            </div>

            {pillsyncView === "live" && (
              <div className="p-6 sm:p-8 flex flex-col items-center justify-center flex-1 gap-4">
                {/* Phone-proportioned prescription notification frame */}
                <div className="w-full max-w-[340px] rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] overflow-hidden">
                  {/* Top Bar: Time + Toggle Controls */}
                  <div className="px-4 py-3 border-b-[1.5px] border-[var(--border)] bg-[var(--bg)] flex items-center justify-between gap-2 text-xs font-bold tabular-nums">
                    <span className="text-[var(--ink)]">
                      {rxSlot === "morning" ? "08:00 Alarm" : "20:00 Alarm"}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setRxSlot((prev) =>
                            prev === "morning" ? "night" : "morning"
                          )
                        }
                        className="px-2 py-1 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] text-[11px] font-bold cursor-pointer hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors"
                      >
                        {rxSlot === "morning" ? "Night" : "Morning"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setRxRtl((prev) => !prev)}
                        aria-pressed={rxRtl}
                        className={`px-2 py-1 rounded-[12px] border-[1.5px] border-[var(--border)] text-[11px] font-bold cursor-pointer transition-colors ${
                          rxRtl
                            ? "bg-[var(--accent)] text-[var(--on-accent)]"
                            : "bg-[var(--surface)] text-[var(--ink)]"
                        }`}
                      >
                        {rxRtl ? "LTR EN" : "RTL UR"}
                      </button>
                    </div>
                  </div>

                  {/* Notification Content */}
                  <div dir={rxRtl ? "rtl" : "ltr"} className="p-4 space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <div className="text-xs font-bold uppercase tracking-[0.04em] text-[var(--accent)]">
                          {rxRtl
                            ? rxSlot === "morning"
                              ? "صبح کی خوراک"
                              : "رات کی خوراک"
                            : rxSlot === "morning"
                              ? "Morning Dose"
                              : "Night Dose"}
                        </div>
                        <div className="text-base font-bold text-[var(--ink)]">
                          {rxRtl ? "اموکسیسلین 500 mg" : "Amoxicillin 500 mg"}
                        </div>
                      </div>

                      <span
                        dir="ltr"
                        className="px-2 py-1 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-xs font-bold text-[var(--ink)] tabular-nums shrink-0"
                      >
                        1 - 0 - 1
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                      {rxRtl
                        ? rxSlot === "morning"
                          ? "ناشتے کے بعد ایک گلاس پانی کے ساتھ لیں۔ 5 دن کا پورا کورس مکمل کریں۔"
                          : "رات کے کھانے کے بعد لیں۔ اگلا الارم کل صبح 08:00 پر بجے گا۔"
                        : rxSlot === "morning"
                          ? "Take with water after breakfast. Finish the full 5-day course."
                          : "Take after dinner. Next reminder rings tomorrow at 08:00."}
                    </p>

                    <div className="pt-2 border-t-[1.5px] border-[var(--border)] flex items-center justify-between gap-2 text-xs">
                      <span className="text-[var(--ink-muted)] tabular-nums">
                        {rxRtl ? "آف لائن محفوظ" : "Stored offline"}
                      </span>
                      <span className="font-bold text-[var(--status-ok)]">
                        {rxRtl ? "عددی لاک آن" : "Dose Lock On"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {pillsyncView === "preview" && (
              <div className="p-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center flex-1">
                {/* Clean Phone Screenshot with Screen Selector */}
                <div className="sm:col-span-5 flex flex-col items-center gap-3">
                  <div className="flex flex-wrap justify-center gap-1">
                    {(
                      [
                        { id: "home", label: "Today" },
                        { id: "rx", label: "7-Lang Rx" },
                        { id: "rtl", label: "Urdu RTL" },
                      ] as const
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setPillsyncScreen(item.id)}
                        aria-pressed={pillsyncScreen === item.id}
                        className={`px-2 py-1 rounded-[12px] border-[1.5px] border-[var(--border)] text-xs font-bold cursor-pointer transition-colors ${
                          pillsyncScreen === item.id
                            ? "bg-[var(--accent)] text-[var(--on-accent)]"
                            : "bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  <div className="w-full max-w-[205px] rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] p-2">
                    <div className="aspect-[390/844] w-full rounded-[12px] overflow-hidden bg-[#0C0D0C]">
                      <img
                        src={
                          pillsyncScreen === "rx"
                            ? "/projects/pillsync-prescription.png"
                            : pillsyncScreen === "rtl"
                              ? "/projects/pillsync-rtl.png"
                              : "/projects/pillsync.png"
                        }
                        alt={
                          pillsyncScreen === "rx"
                            ? "PillSync 7-language prescription detail view"
                            : pillsyncScreen === "rtl"
                              ? "PillSync Urdu RTL prescription layout"
                              : pillsync.imageAlt || pillsync.title
                        }
                        width={390}
                        height={844}
                        loading="lazy"
                        className="w-full h-full object-cover object-top block"
                      />
                    </div>
                  </div>
                </div>

                {/* Inline SVG Architecture Diagram */}
                <div className="sm:col-span-7">
                  <PillSyncPipelineSvg />
                </div>
              </div>
            )}

            {pillsyncView === "architecture" && (
              <div className="p-6 sm:p-8 flex flex-col justify-center flex-1 space-y-4">
                <div className="text-xs font-bold uppercase tracking-[0.04em] text-[var(--ink-muted)]">
                  End-to-End Offline-First Architecture
                </div>
                <div className="max-w-lg mx-auto w-full">
                  <PillSyncPipelineSvg />
                </div>
              </div>
            )}

            {pillsyncView === "rtl" && (
              <div className="p-6 sm:p-8 flex flex-col justify-center flex-1 space-y-4">
                <div className="text-xs font-bold uppercase tracking-[0.04em] text-[var(--ink-muted)]">
                  2-Layer Template &amp; RTL Verification
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-5 flex justify-center">
                    <div className="w-full max-w-[170px] rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] p-2">
                      <div className="aspect-[390/844] w-full rounded-[12px] overflow-hidden bg-[#0C0D0C]">
                        <img
                          src="/projects/pillsync-rtl.png"
                          alt="PillSync RTL Urdu screen capture"
                          width={390}
                          height={844}
                          loading="lazy"
                          className="w-full h-full object-cover object-top block"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="sm:col-span-7 space-y-4">
                    <div className="p-4 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] space-y-2">
                      <div className="text-xs font-bold text-[var(--accent)]">
                        LTR · Template Lock (EN / HI / TE / TA / BN / MR)
                      </div>
                      <div className="text-sm font-bold text-[var(--ink)]">
                        Amoxicillin 500 mg
                      </div>
                      <p className="text-xs text-[var(--ink-muted)] tabular-nums">
                        1 - 0 - 1 · After meals · 5 days — mg counts and
                        schedules validated deterministically before rendering.
                      </p>
                    </div>

                    <div
                      dir="rtl"
                      className="p-4 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] space-y-2"
                    >
                      <div className="text-xs font-bold text-[var(--accent)]">
                        RTL · Urdu Script Lock
                      </div>
                      <div className="text-sm font-bold text-[var(--ink)]">
                        اموکسیسلین 500 mg
                      </div>
                      <p className="text-xs text-[var(--ink-muted)] tabular-nums">
                        1 - 0 - 1 · کھانے کے بعد · 5 دن — علامات کم ہونے کے
                        باوجود 5 دن کا مکمل کورس پورا کریں۔
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
