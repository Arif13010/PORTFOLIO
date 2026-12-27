import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Menu,
  Search,
  X,
} from "lucide-react";
import { Project } from "../types";
import {
  CORE_MODULES,
  MILESTONES,
  PROFILE,
  PROJECTS,
  SECTIONS,
  SKILL_PILLARS,
} from "../data";
import { SKINS, SPRING_TACTILE, type SkinId } from "../lib/designTokens";
import HelioHero from "./HelioHero";
import ProjectStages from "./ProjectStages";
import WalkthroughSwitcher from "./WalkthroughSwitcher";
import ProjectModal from "./ProjectModal";
import ResumeModal from "./ResumeModal";
import CommandPalette from "./CommandPalette";
import ToastShelf, { type ToastKind, type ToastMessage } from "./ToastShelf";

interface PortfolioUIProps {
  skin: SkinId;
  onSelectSkin: (skin: SkinId) => void;
  activeSectionId: string;
  selectedProject: Project | null;
  onCloseProject: () => void;
  onSelectProject: (project: Project) => void;
  isResumeOpen: boolean;
  onOpenResume: () => void;
  onCloseResume: () => void;
  isNotFound: boolean;
  onResetRoute: () => void;
}

const NAV_SECTIONS = SECTIONS.filter((s) => s.id !== "about");

export default function PortfolioUI({
  skin,
  onSelectSkin,
  activeSectionId,
  selectedProject,
  onCloseProject,
  onSelectProject,
  isResumeOpen,
  onOpenResume,
  onCloseResume,
  isNotFound,
  onResetRoute,
}: PortfolioUIProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inEditable = Boolean(
        target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.tagName === "SELECT" ||
            target.isContentEditable)
      );

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
        return;
      }

      if (
        e.key === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !inEditable &&
        !selectedProject &&
        !isResumeOpen &&
        !commandOpen
      ) {
        e.preventDefault();
        setCommandOpen(true);
      }
    };

    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, [selectedProject, isResumeOpen, commandOpen]);

  const pushToast = (text: string, kind: ToastKind = "success") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, text, kind }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (isNotFound) {
      onResetRoute();
      window.setTimeout(() => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      }, 60);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  const handleSkinChange = (nextSkin: SkinId) => {
    if (nextSkin === skin) return;
    onSelectSkin(nextSkin);
    const meta = SKINS.find((s) => s.id === nextSkin);
    pushToast(
      `Switched skin to ${meta?.label ?? nextSkin}. Same grid, different attitude.`,
      "skin"
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      pushToast(
        "Copied syedaafaqarif2021@gmail.com — send something worth building.",
        "success"
      );
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      pushToast(
        "You wandered off the grid. Past me forgot to build this route — jump back to the shipped work.",
        "error"
      );
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--ink)]">
      {/* Skip to main content */}
      <a
        href="#main-content"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-[12px] focus:bg-[var(--accent)] focus:text-[var(--on-accent)] focus:text-xs focus:font-bold"
      >
        Skip to content
      </a>

      {/* Solid Opaque Sticky Header (z-50, zero bleed) */}
      <header className="no-print sticky top-0 z-50 w-full bg-[var(--bg)] border-b-[1.5px] border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
          {/* Left: ARIF Wordmark */}
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            aria-label="Scroll to top"
            className="text-lg font-bold tracking-[-0.03em] text-[var(--ink)] cursor-pointer"
          >
            ARIF
          </button>

          {/* Center: Section Links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-2"
          >
            {NAV_SECTIONS.map((sec) => {
              const active = !isNotFound && activeSectionId === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-3 py-2 rounded-[12px] text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--surface)] text-[var(--ink)] border-[1.5px] border-[var(--border)] font-bold"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)] border-[1.5px] border-transparent"
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Subtle 2-Skin Switcher (md+) + Resume + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div
              role="group"
              aria-label="Portfolio skin switcher"
              className="hidden md:inline-flex p-1 rounded-[12px] border border-[var(--ink-muted)]/35 bg-[var(--bg)]"
            >
              {SKINS.map((s) => {
                const active = skin === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSkinChange(s.id)}
                    aria-pressed={active}
                    className={`relative px-2 py-1 rounded-[12px] text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? "text-[var(--ink)] font-bold"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={
                          prefersReducedMotion ? undefined : "skinIndicator"
                        }
                        transition={
                          prefersReducedMotion ? { duration: 0 } : SPRING_TACTILE
                        }
                        aria-hidden="true"
                        className="absolute inset-0 rounded-[12px] border border-[var(--ink-muted)]/45 bg-[var(--surface)]"
                      />
                    )}
                    <span className="relative z-10">{s.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open quick jump menu (Ctrl+K)"
              className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] text-xs font-bold cursor-pointer hover:bg-[var(--bg)] transition-colors tabular-nums"
            >
              <Search className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden lg:inline">Ctrl+K</span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--ink)] text-[var(--bg)] text-xs sm:text-sm font-bold cursor-pointer hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors"
            >
              <FileText className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel (Opaque, Zero Overflow at 320px–390px) */}
        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={prefersReducedMotion ? { duration: 0 } : SPRING_TACTILE}
              className="md:hidden border-t-[1.5px] border-[var(--border)] bg-[var(--bg)] px-4 py-4 space-y-4"
            >
              <nav
                aria-label="Mobile section navigation"
                className="grid grid-cols-2 gap-2"
              >
                {NAV_SECTIONS.map((sec) => {
                  const active = !isNotFound && activeSectionId === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      aria-current={active ? "page" : undefined}
                      className={`px-3 py-2 rounded-[12px] border-[1.5px] text-xs font-bold text-left cursor-pointer transition-colors ${
                        active
                          ? "border-[var(--border)] bg-[var(--accent)] text-[var(--on-accent)]"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]"
                      }`}
                    >
                      {sec.label}
                    </button>
                  );
                })}
              </nav>

              <div className="space-y-2 pt-2 border-t-[1.5px] border-[var(--border)]">
                <div className="text-xs font-medium text-[var(--ink-muted)]">
                  Skin
                </div>
                <div
                  role="group"
                  aria-label="Mobile portfolio skin switcher"
                  className="grid grid-cols-3 gap-2"
                >
                  {SKINS.map((s) => {
                    const active = skin === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleSkinChange(s.id)}
                        aria-pressed={active}
                        className={`px-2 py-2 rounded-[12px] border text-xs font-bold cursor-pointer transition-colors ${
                          active
                            ? "border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]"
                            : "border-[var(--ink-muted)]/30 bg-[var(--bg)] text-[var(--ink-muted)]"
                        }`}
                      >
                        {s.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content" tabIndex={-1} className="no-print w-full outline-none">
        {isNotFound ? (
          /* Designed 404 Edge State */
          <section className="w-full py-24 px-4 sm:px-8">
            <div className="max-w-3xl mx-auto p-8 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] space-y-6">
              <div className="text-xs font-bold uppercase tracking-[0.04em] text-[var(--accent)] tabular-nums">
                404 · Route Not Found
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] leading-[1.08]">
                You wandered off the grid. Past me forgot to build this route —
                jump back to the shipped work.
              </h1>
              <button
                type="button"
                onClick={() => {
                  onResetRoute();
                  window.setTimeout(() => scrollToSection("projects"), 40);
                }}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Jump Back to Shipped Work</span>
              </button>
            </div>
          </section>
        ) : (
          <>
            {/* SECTION 01: POSTER-SCALE HERO + DEV FOCUS WIDGET */}
            <HelioHero
              projects={PROJECTS}
              onScrollToSection={scrollToSection}
              onInspectProject={onSelectProject}
              onCopyEmail={handleCopyEmail}
              copiedEmail={copiedEmail}
            />

            {/* COVERAGE & LOCALIZATION STRIP (TEXT-ONLY) */}
            <div
              aria-label="Supported languages and marketplaces"
              className="w-full bg-[var(--surface)] border-b-[1.5px] border-[var(--border)] px-4 sm:px-8 py-4"
            >
              <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-8 text-xs font-medium tabular-nums">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="font-bold uppercase tracking-[0.04em] text-[var(--accent)]">
                    Scripts
                  </span>
                  <span className="text-[var(--ink-muted)]">
                    EN · HI · UR (RTL) · TE · BN · MR · TA
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="font-bold uppercase tracking-[0.04em] text-[var(--accent)]">
                    Marketplaces
                  </span>
                  <span className="text-[var(--ink-muted)]">
                    Amazon · Flipkart · Newegg (INR / USD)
                  </span>
                </div>
              </div>
            </div>

            {/* SECTION 02: FULL-BLEED INTERACTIVE PRODUCT STAGES */}
            <ProjectStages
              projects={PROJECTS}
              onInspectProject={onSelectProject}
              onNotify={pushToast}
            />

            {/* 60-SECOND WALKTHROUGH SWITCHER */}
            <WalkthroughSwitcher />

            {/* SECTION 03: STACK GRID (ZERO ORPHAN WRAPS) */}
            <section
              id="tech"
              aria-labelledby="tech-heading"
              className="scroll-mt-20 w-full py-16 sm:py-24 px-4 sm:px-8 border-b-[1.5px] border-[var(--border)]"
            >
              <div className="max-w-7xl mx-auto space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <h2
                    id="tech-heading"
                    className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[var(--ink)]"
                  >
                    Engineering Stack
                  </h2>
                  <span className="text-sm font-medium text-[var(--ink-muted)] tabular-nums">
                    Shipped Runtimes &amp; Tooling
                  </span>
                </div>

                <div className="rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] grid grid-cols-1 md:grid-cols-2 overflow-hidden">
                  {SKILL_PILLARS.map((pillar, idx) => {
                    const cleanTitle = pillar.title.replace(/^\d+\s*\/\s*/, "");
                    const borderClasses = `${
                      idx % 2 === 0 ? "md:border-r-[1.5px]" : ""
                    } ${
                      idx < 2
                        ? "border-b-[1.5px]"
                        : idx === 2
                          ? "border-b-[1.5px] md:border-b-0"
                          : ""
                    } border-[var(--border)]`;

                    return (
                      <div
                        key={pillar.id}
                        className={`p-6 sm:p-8 flex flex-col justify-between gap-6 ${borderClasses}`}
                      >
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="text-lg font-bold text-[var(--ink)]">
                              {cleanTitle}
                            </h3>
                            <span className="text-xs font-medium text-[var(--ink-muted)] tabular-nums">
                              {pillar.usedIn}
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                            {pillar.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {pillar.tags.map((tag) => (
                            <span
                              key={tag}
                              className="whitespace-nowrap px-2 py-1 rounded-[12px] border border-[var(--ink-muted)]/30 bg-[var(--bg)]/60 text-xs font-normal text-[var(--ink-muted)] tabular-nums"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* CORE MODULES / SANDBOX LEDGER */}
            <section
              id="modules"
              aria-labelledby="modules-heading"
              className="scroll-mt-20 w-full py-16 sm:py-24 px-4 sm:px-8 border-b-[1.5px] border-[var(--border)]"
            >
              <div className="max-w-7xl mx-auto space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <h2
                    id="modules-heading"
                    className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[var(--ink)]"
                  >
                    Core modules / Sandbox
                  </h2>
                  <span className="text-sm font-medium text-[var(--ink-muted)] tabular-nums">
                    Direct Source Links · GitHub
                  </span>
                </div>

                <div className="rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] divide-y-[1.5px] divide-[var(--border)] overflow-hidden">
                  {CORE_MODULES.map((mod, idx) => (
                    <a
                      key={mod.id}
                      href={mod.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-center hover:bg-[var(--bg)] transition-colors"
                    >
                      <div className="md:col-span-4 flex items-baseline gap-4 min-w-0">
                        <span className="text-xs font-bold text-[var(--accent)] tabular-nums shrink-0">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-base font-bold text-[var(--ink)] truncate">
                          {mod.name}
                        </span>
                      </div>

                      <div className="md:col-span-2">
                        <span className="inline-block whitespace-nowrap px-2 py-1 rounded-[12px] border border-[var(--ink-muted)]/30 bg-[var(--bg)]/60 text-xs font-medium text-[var(--ink-muted)]">
                          {mod.repo}
                        </span>
                      </div>

                      <p className="md:col-span-5 text-sm leading-relaxed text-[var(--ink-muted)]">
                        {mod.summary}
                      </p>

                      <div className="md:col-span-1 flex md:justify-end">
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                          <span className="md:sr-only">View source</span>
                          <ArrowUpRight
                            className="w-4 h-4 shrink-0"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTION 04: TIMELINE (LEFT-RAIL SPINE) */}
            <section
              id="milestones"
              aria-labelledby="milestones-heading"
              className="scroll-mt-20 w-full py-16 sm:py-24 px-4 sm:px-8 border-b-[1.5px] border-[var(--border)]"
            >
              <div className="max-w-7xl mx-auto space-y-12">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <h2
                    id="milestones-heading"
                    className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[var(--ink)]"
                  >
                    Timeline
                  </h2>
                  <span className="text-sm font-medium text-[var(--ink-muted)] tabular-nums">
                    Reverse Chronological · 2026 – 2024
                  </span>
                </div>

                <div className="relative space-y-6 md:space-y-8">
                  {/* Continuous vertical hairline spine on md+ */}
                  <div
                    aria-hidden="true"
                    className="hidden md:block absolute left-[240px] top-4 bottom-4 w-[1.5px] bg-[var(--border)]"
                  />

                  {MILESTONES.map((item) => {
                    const isRelease = item.type === "Shipped Product";
                    return (
                      <div
                        key={item.id}
                        className="relative grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4 md:gap-8 items-start"
                      >
                        {/* Left-Rail Period & Type */}
                        <div className="md:pr-8 md:pt-6 space-y-1">
                          <div className="text-sm font-bold tabular-nums text-[var(--accent)]">
                            {item.period}
                          </div>
                          <div className="text-xs font-medium text-[var(--ink-muted)]">
                            {item.type}
                          </div>
                        </div>

                        {/* Spine Marker */}
                        <span
                          aria-hidden="true"
                          className={`hidden md:block absolute left-[234px] top-7 w-3 h-3 rounded-[12px] border-[1.5px] border-[var(--border)] ${
                            isRelease ? "bg-[var(--accent)]" : "bg-[var(--bg)]"
                          }`}
                        />

                        {/* Right Content Card */}
                        <div className="p-6 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] space-y-4">
                          <div className="space-y-1">
                            <h3 className="text-lg sm:text-xl font-bold text-[var(--ink)]">
                              {item.roleOrTitle}
                            </h3>
                            <p className="text-xs font-medium text-[var(--ink-muted)]">
                              {item.organization}
                            </p>
                          </div>

                          <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                            {item.summary}
                          </p>

                          <div className="flex flex-wrap gap-2 pt-1">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="whitespace-nowrap px-2 py-1 rounded-[12px] border border-[var(--ink-muted)]/30 bg-[var(--bg)]/60 text-xs font-normal text-[var(--ink-muted)] tabular-nums"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* SECTION 05: DIRECT HUMAN CONTACT BAND */}
            <section
              id="contact"
              aria-labelledby="contact-heading"
              className="scroll-mt-20 w-full py-16 sm:py-24 px-4 sm:px-8"
            >
              <div className="max-w-7xl mx-auto space-y-12">
                <div className="p-6 sm:p-8 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <h2
                      id="contact-heading"
                      className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[var(--ink)]"
                    >
                      Got something real to ship?
                    </h2>
                    <p className="text-base text-[var(--ink-muted)] max-w-xl leading-relaxed">
                      Open to software engineering internships, full-stack
                      TypeScript roles, and Android or React work.{" "}
                      <span className="font-medium text-[var(--ink)] tabular-nums">
                        Available Summer 2026 · Hyderabad or Remote.
                      </span>
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-flex items-center gap-2 px-6 py-4 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--accent)] text-[var(--on-accent)] text-sm font-bold"
                      >
                        <Mail
                          className="w-4 h-4"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>Send email</span>
                      </a>

                      <motion.button
                        type="button"
                        layout={!prefersReducedMotion}
                        transition={
                          prefersReducedMotion ? { duration: 0 } : SPRING_TACTILE
                        }
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-2 px-4 py-4 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-sm font-medium cursor-pointer hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors tabular-nums"
                      >
                        {copiedEmail ? (
                          <>
                            <Check
                              className="w-4 h-4 text-[var(--status-ok)]"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy
                              className="w-4 h-4"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span>{PROFILE.email}</span>
                          </>
                        )}
                      </motion.button>
                    </div>
                  </div>

                  <div className="lg:col-span-5 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] divide-y-[1.5px] divide-[var(--border)] overflow-hidden">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 flex items-center justify-between gap-4 text-sm font-medium hover:bg-[var(--surface)] transition-colors"
                    >
                      <span>GitHub</span>
                      <span className="inline-flex items-center gap-2 text-xs text-[var(--ink-muted)] tabular-nums">
                        <span>github.com/{PROFILE.handle}</span>
                        <ArrowUpRight
                          className="w-4 h-4 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                    </a>

                    {PROFILE.linkedinUrl && (
                      <a
                        href={PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 flex items-center justify-between gap-4 text-sm font-medium hover:bg-[var(--surface)] transition-colors"
                      >
                        <span>LinkedIn</span>
                        <span className="inline-flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                          <span>linkedin.com/in</span>
                          <ArrowUpRight
                            className="w-4 h-4 shrink-0"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={onOpenResume}
                      className="w-full p-4 flex items-center justify-between gap-4 text-sm font-medium text-left hover:bg-[var(--surface)] transition-colors cursor-pointer"
                    >
                      <span>Resume (PDF)</span>
                      <span className="inline-flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                        <span>Print / Save PDF</span>
                        <FileText
                          className="w-4 h-4 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                    </button>

                    <a
                      href="https://rigforge-ai.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 flex items-center justify-between gap-4 text-sm font-medium hover:bg-[var(--surface)] transition-colors"
                    >
                      <span>RigForge AI Live</span>
                      <span className="inline-flex items-center gap-2 text-xs text-[var(--ink-muted)]">
                        <span>rigforge-ai.vercel.app</span>
                        <ArrowUpRight
                          className="w-4 h-4 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                    </a>

                    <a
                      href={PROFILE.pillsyncReleaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 flex items-center justify-between gap-4 text-sm font-medium hover:bg-[var(--surface)] transition-colors"
                    >
                      <span>PillSync v2.9 · GitHub Release / APK</span>
                      <span className="inline-flex items-center gap-2 text-xs text-[var(--ink-muted)] tabular-nums">
                        <span>Android v2.9</span>
                        <ArrowUpRight
                          className="w-4 h-4 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                    </a>
                  </div>
                </div>

                {/* Editorial Index Footer Strip */}
                <footer className="space-y-6">
                  <nav
                    aria-label="Footer index links"
                    className="rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] overflow-hidden grid grid-cols-2 sm:grid-cols-5"
                  >
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 sm:p-6 border-b-[1.5px] sm:border-b-0 border-r-[1.5px] border-[var(--border)] flex items-center justify-center text-xs sm:text-sm font-bold uppercase tracking-[0.04em] text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors"
                    >
                      GitHub
                    </a>
                    <a
                      href="https://rigforge-ai.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 sm:p-6 border-b-[1.5px] sm:border-b-0 sm:border-r-[1.5px] border-[var(--border)] flex items-center justify-center text-xs sm:text-sm font-bold uppercase tracking-[0.04em] text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors"
                    >
                      RigForge AI
                    </a>
                    <a
                      href={PROFILE.pillsyncReleaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 sm:p-6 border-b-[1.5px] sm:border-b-0 border-r-[1.5px] border-[var(--border)] flex items-center justify-center text-xs sm:text-sm font-bold uppercase tracking-[0.04em] text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors tabular-nums"
                    >
                      PillSync v2.9
                    </a>
                    <button
                      type="button"
                      onClick={onOpenResume}
                      className="p-4 sm:p-6 border-b-[1.5px] sm:border-b-0 sm:border-r-[1.5px] border-[var(--border)] flex items-center justify-center text-xs sm:text-sm font-bold uppercase tracking-[0.04em] text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors cursor-pointer"
                    >
                      Resume
                    </button>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="col-span-2 sm:col-span-1 p-4 sm:p-6 flex items-center justify-center text-xs sm:text-sm font-bold uppercase tracking-[0.04em] text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors"
                    >
                      Email
                    </a>
                  </nav>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-bold uppercase tracking-[0.04em] text-[var(--ink-muted)] tabular-nums">
                    <div>SYED AAFAQ ARIF · HYDERABAD · 2026</div>
                    <div>@{PROFILE.handle}</div>
                  </div>
                </footer>
              </div>
            </section>
          </>
        )}
      </main>

      <ToastShelf toasts={toasts} onDismiss={dismissToast} />
      <ProjectModal
        project={selectedProject}
        projects={PROJECTS}
        onSelectProject={onSelectProject}
        onClose={onCloseProject}
        onNotify={pushToast}
      />
      <ResumeModal isOpen={isResumeOpen} onClose={onCloseResume} />
      <CommandPalette
        isOpen={commandOpen}
        skin={skin}
        onClose={() => setCommandOpen(false)}
        onJumpToSection={scrollToSection}
        onInspectProjectById={(projectId) => {
          const found = PROJECTS.find((p) => p.id === projectId);
          if (found) onSelectProject(found);
        }}
        onOpenResume={onOpenResume}
        onCopyEmail={handleCopyEmail}
        onToggleSkin={() =>
          handleSkinChange(skin === "industrial" ? "hardware" : "industrial")
        }
      />
    </div>
  );
}
