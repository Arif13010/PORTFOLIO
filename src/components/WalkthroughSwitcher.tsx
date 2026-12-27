import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SPRING_TACTILE } from "../lib/designTokens";

interface WalkthroughStep {
  number: string;
  phase: string;
  text: string;
  proof: string;
}

interface WalkthroughTrack {
  id: string;
  index: string;
  title: string;
  duration: string;
  summary: string;
  ctaLabel: string;
  ctaHref: string;
  steps: readonly WalkthroughStep[];
}

const TRACKS: readonly WalkthroughTrack[] = [
  {
    id: "rigforge",
    index: "01",
    title: "How RigForge blocks bad builds",
    duration: "20s",
    summary: "Deterministic TypeScript checks run before any LLM advice.",
    ctaLabel: "Inspect RigForge AI",
    ctaHref: "https://rigforge-ai.vercel.app",
    steps: [
      {
        number: "01",
        phase: "Check rules first",
        text: "Validates CPU socket, DDR generation, GPU length, and cooler height in TypeScript across 105 parts.",
        proof: "AM5 Ryzen 7 7800X3D + B550 AM4 board -> blocked immediately.",
      },
      {
        number: "02",
        phase: "Catch power spikes",
        text: "Calculates transient PSU headroom instead of trusting nominal TDP numbers alone.",
        proof: "RTX 4090 (450W) + 650W Bronze PSU -> flagged as undersized.",
      },
      {
        number: "03",
        phase: "Verify pricing & logic",
        text: "Pairs 11 passing node:test checks with live INR/USD pricing across Amazon, Flipkart, and Newegg.",
        proof: "30D / 90D / 1Y price history -> Buy Now / Fair / Wait verdict.",
      },
    ],
  },
  {
    id: "pillsync",
    index: "02",
    title: "How PillSync handles cursive Rx",
    duration: "20s",
    summary: "Image checks, model failover, and RTL Urdu dosage output.",
    ctaLabel: "PillSync v2.9 Release",
    ctaHref: "https://github.com/Arif13010/PillSync/releases/latest",
    steps: [
      {
        number: "01",
        phase: "Crop & Readability Gate",
        text: "Crops prescription edges, boosts blue-ink contrast, and stops blurry photos before calling OCR.",
        proof: "Supports camera photos, gallery uploads, HEIC files, and PDFs.",
      },
      {
        number: "02",
        phase: "Two-pass failover chain",
        text: "Runs Gemini 3 OCR through pillsync-proxy with 18-second failover across three models.",
        proof: "Line-crop verification strips surface any token under 85% confidence.",
      },
      {
        number: "03",
        phase: "Lock numbers & translate",
        text: "Keeps numeric dosage codes locked while translating instructions into 7 Indian scripts.",
        proof: "EN · HI · UR (RTL) · TE · BN · MR · TA — 1 - 0 - 1 stays locked.",
      },
    ],
  },
  {
    id: "zero-key",
    index: "03",
    title: "How I ship zero-key apps",
    duration: "20s",
    summary: "No user API setup, no account wall, local encrypted data.",
    ctaLabel: "Browse GitHub Source",
    ctaHref: "https://github.com/Arif13010",
    steps: [
      {
        number: "01",
        phase: "Stateless edge proxy",
        text: "Provider keys live in a Cloudflare Worker with per-IP rate limiting and no-store cache headers.",
        proof: "Zero prescription images stored server-side on pillsync-proxy.",
      },
      {
        number: "02",
        phase: "Local WebCrypto storage",
        text: "Patient records stay inside IndexedDB with encrypted backup files for DPDP-compliant portability.",
        proof: "Export or restore full history as an encrypted .pillsync.json file.",
      },
      {
        number: "03",
        phase: "Native offline packaging",
        text: "Wraps the React web build into a signed Capacitor 8 Android APK with local dose alarms.",
        proof: "15 passing test suites and home-screen Mark Taken widget in v2.9.",
      },
    ],
  },
] as const;

export default function WalkthroughSwitcher() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [trackIndex, setTrackIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  const track = TRACKS[trackIndex] || TRACKS[0];
  const step = track.steps[stepIndex] || track.steps[0];
  const globalStep = trackIndex * 3 + stepIndex + 1;
  const totalSteps = TRACKS.length * 3;

  const selectTrack = (idx: number) => {
    setTrackIndex(idx);
    setStepIndex(0);
  };

  const handleNext = () => {
    if (stepIndex < track.steps.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      setTrackIndex((prev) => (prev + 1) % TRACKS.length);
      setStepIndex(0);
    }
  };

  const handlePrev = () => {
    if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1);
    } else {
      const prevTrack = (trackIndex - 1 + TRACKS.length) % TRACKS.length;
      setTrackIndex(prevTrack);
      setStepIndex(TRACKS[prevTrack].steps.length - 1);
    }
  };

  return (
    <section
      id="walkthrough"
      aria-labelledby="walkthrough-heading"
      className="scroll-mt-20 w-full py-16 sm:py-24 px-4 sm:px-8 border-b-[1.5px] border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2
            id="walkthrough-heading"
            className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[var(--ink)]"
          >
            60-Second Walkthrough
          </h2>
          <span className="text-sm font-medium text-[var(--ink-muted)] tabular-nums">
            3 Tracks · {globalStep} / {totalSteps} Steps
          </span>
        </div>

        {/* Hardware-styled Selector Grid */}
        <div className="rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* Left 4-col: Track Selector Rail */}
          <div
            role="tablist"
            aria-label="Walkthrough tracks"
            className="lg:col-span-4 border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-[var(--border)] divide-y-[1.5px] divide-[var(--border)]"
          >
            {TRACKS.map((item, idx) => {
              const active = idx === trackIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectTrack(idx)}
                  className={`relative w-full p-6 text-left transition-colors cursor-pointer flex flex-col gap-2 ${
                    active
                      ? "text-[var(--on-accent)]"
                      : "text-[var(--ink)] hover:bg-[var(--bg)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={
                        prefersReducedMotion ? undefined : "walkthroughTrack"
                      }
                      transition={
                        prefersReducedMotion ? { duration: 0 } : SPRING_TACTILE
                      }
                      aria-hidden="true"
                      className="absolute inset-0 bg-[var(--accent)]"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-[0.04em] tabular-nums">
                    <span>Track {item.index}</span>
                    <span
                      className={
                        active
                          ? "text-[var(--on-accent)]"
                          : "text-[var(--ink-muted)]"
                      }
                    >
                      ~{item.duration}
                    </span>
                  </div>
                  <div className="relative z-10 text-base font-bold leading-snug">
                    {item.title}
                  </div>
                  <p
                    className={`relative z-10 text-xs leading-relaxed ${
                      active
                        ? "text-[var(--on-accent)]/85"
                        : "text-[var(--ink-muted)]"
                    }`}
                  >
                    {item.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right 8-col: Active Step Readout */}
          <div className="lg:col-span-8 bg-[var(--bg)] flex flex-col justify-between">
            {/* Top Status Bar */}
            <div className="px-6 py-4 border-b-[1.5px] border-[var(--border)] bg-[var(--surface)] flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-[var(--ink-muted)] tabular-nums">
              <span className="font-bold text-[var(--ink)] uppercase tracking-[0.04em]">
                Track {track.index} · Step {step.number} / 0{track.steps.length}
              </span>
              <a
                href={track.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--ink)] font-bold hover:text-[var(--accent)] transition-colors"
              >
                <span>{track.ctaLabel}</span>
                <ArrowUpRight
                  className="w-4 h-4"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Animated Step Content */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-8 min-h-[260px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${track.id}-${step.number}`}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -8 }
                  }
                  transition={
                    prefersReducedMotion ? { duration: 0 } : SPRING_TACTILE
                  }
                  className="space-y-4"
                >
                  <div className="text-xs font-bold uppercase tracking-[0.04em] text-[var(--accent)] tabular-nums">
                    {step.number} · {step.phase}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] leading-tight text-[var(--ink)] max-w-2xl">
                    {step.text}
                  </h3>
                  <div className="inline-block p-4 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-sm font-medium text-[var(--ink)] tabular-nums">
                    {step.proof}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Step Scrubber & Controls */}
              <div className="pt-6 border-t-[1.5px] border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div
                  role="group"
                  aria-label="Steps in current track"
                  className="flex items-center gap-2"
                >
                  {track.steps.map((s, idx) => {
                    const current = idx === stepIndex;
                    return (
                      <button
                        key={s.number}
                        type="button"
                        onClick={() => setStepIndex(idx)}
                        aria-label={`Step ${s.number}: ${s.phase}`}
                        aria-pressed={current}
                        className={`px-3 py-2 rounded-[12px] border-[1.5px] border-[var(--border)] text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                          current
                            ? "bg-[var(--ink)] text-[var(--bg)]"
                            : "bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                        }`}
                      >
                        {s.number}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] text-xs font-bold hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors cursor-pointer"
                  >
                    <ChevronLeft
                      className="w-4 h-4"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--accent)] text-[var(--on-accent)] text-xs font-bold transition-transform active:scale-[0.98] cursor-pointer"
                  >
                    <span>
                      {stepIndex < track.steps.length - 1
                        ? "Next step"
                        : "Next track"}
                    </span>
                    <ChevronRight
                      className="w-4 h-4"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
