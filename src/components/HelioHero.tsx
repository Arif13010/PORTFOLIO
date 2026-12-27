import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Copy, Plus } from "lucide-react";
import { Project } from "../types";
import { PROFILE } from "../data";
import { SPRING_TACTILE } from "../lib/designTokens";
import HyderabadClock from "./HyderabadClock";

interface HelioHeroProps {
  projects: Project[];
  onScrollToSection: (id: string) => void;
  onInspectProject: (project: Project) => void;
  onCopyEmail: () => void;
  copiedEmail: boolean;
}

const FOCUS_ENTRIES = [
  {
    id: "rigforge-ai",
    tabLabel: "01 · RigForge AI",
    subtitle: "Live web PC configurator & deterministic rules engine",
    logLine:
      "Validating 105 hardware SKUs across socket, DDR4/DDR5, GPU clearance, and transient PSU rules with 11 passing unit tests.",
  },
  {
    id: "pillsync",
    tabLabel: "02 · PillSync v2.9",
    subtitle: "Zero-key Android OCR & 7-language dosage app",
    logLine:
      "Routing a two-pass Gemini 3 failover chain through a stateless Cloudflare Worker proxy, with RTL Urdu & 6 Indian scripts, WebCrypto backups, and Capacitor 8 alarms.",
  },
] as const;

export default function HelioHero({
  projects,
  onScrollToSection,
  onInspectProject,
  onCopyEmail,
  copiedEmail,
}: HelioHeroProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);

  const activeEntry = FOCUS_ENTRIES[activeIndex] || FOCUS_ENTRIES[0];
  const activeProject =
    projects.find((p) => p.id === activeEntry.id) || projects[0];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full pt-8 pb-12 sm:pt-12 sm:pb-12 px-4 sm:px-8 border-b-[1.5px] border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left 7-col: Poster-Scale Display Statement */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={prefersReducedMotion ? { duration: 0 } : SPRING_TACTILE}
          className="lg:col-span-7 flex flex-col justify-between gap-6"
        >
          <div className="space-y-4">
            <h1
              id="about-heading"
              className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-[-0.03em] leading-[1.03] text-[var(--ink)]"
            >
              I build reliable web systems and offline Android tools.
            </h1>

            <p className="text-base sm:text-lg font-normal leading-relaxed text-[var(--ink-muted)] max-w-2xl">
              Syed Aafaq Arif — B.E. CSE at MCET Hyderabad. Built RigForge AI
              &amp; PillSync.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onScrollToSection("projects")}
              className="inline-flex items-center gap-2 px-6 py-4 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold transition-transform active:scale-[0.98] cursor-pointer"
            >
              <span>See Shipped Work</span>
              <ArrowRight className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-4 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] text-sm font-medium hover:bg-[var(--bg)] transition-colors"
            >
              <span>GitHub</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Right 5-col: Currently Building / Dev Focus Widget */}
        <motion.aside
          aria-label="Currently building and dev focus"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { ...SPRING_TACTILE, delay: 0.05 }
          }
          className="lg:col-span-5 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] divide-y-[1.5px] divide-[var(--border)] overflow-hidden"
        >
          {/* 1. Top Strip: Location + Live IST Clock + READY */}
          <div className="px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-medium uppercase tracking-[0.04em] text-[var(--ink-muted)] tabular-nums">
            <span>HYDERABAD, IN · 2026</span>
            <div className="flex items-center gap-3">
              <HyderabadClock />
              <span className="inline-flex items-center gap-1.5 font-bold text-[#16A34A]">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-[12px] bg-[#16A34A]"
                />
                <span>READY</span>
              </span>
            </div>
          </div>

          {/* 2. Body: // dev_focus.log + Tabs + Live Status + Inspect + */}
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[var(--ink-muted)] tabular-nums">
                // dev_focus.log
              </span>
              <button
                type="button"
                onClick={() => onInspectProject(activeProject)}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-xs font-bold hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors cursor-pointer"
              >
                <span>Inspect</span>
                <Plus className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            {/* Project Focus Tabs */}
            <div
              role="group"
              aria-label="Active engineering focus"
              className="grid grid-cols-2 gap-2"
            >
              {FOCUS_ENTRIES.map((entry, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveIndex(idx)}
                    className={`px-3 py-2 rounded-[12px] border-[1.5px] border-[var(--border)] text-left text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--accent)] text-[var(--on-accent)]"
                        : "bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--surface)]"
                    }`}
                  >
                    {entry.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Live Status Description */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeEntry.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={
                  prefersReducedMotion ? { duration: 0 } : SPRING_TACTILE
                }
                className="space-y-1 min-h-[64px]"
              >
                <div className="text-xs font-bold text-[var(--ink)]">
                  {activeEntry.subtitle}
                </div>
                <p className="text-xs leading-relaxed text-[var(--ink-muted)] tabular-nums">
                  {activeEntry.logLine}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3. Bottom Inline Row: Email Left + Compact Copy Email Right */}
          <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-[var(--ink-muted)] tabular-nums truncate">
              {PROFILE.email}
            </span>
            <button
              type="button"
              onClick={onCopyEmail}
              aria-label="Copy email address"
              aria-live="polite"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-xs font-bold hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors cursor-pointer shrink-0"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
