import { useState, type ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Mail,
  VolumeX,
} from "lucide-react";
import { Project, ProjectFilterGroup, ProjectLink } from "../types";
import {
  MILESTONES,
  PROFILE,
  PROJECTS,
  SECTIONS,
  SKILL_PILLARS,
} from "../data";
import { audioEngine } from "../lib/audioEngine";
import ProjectModal from "./ProjectModal";
import ResumeModal from "./ResumeModal";
import ProjectMediaFrame from "./ProjectMediaFrame";

interface PortfolioUIProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  activeSectionIndex: number;
  scrollProgress: number;
  selectedProject: Project | null;
  onCloseProject: () => void;
  onSelectProject: (project: Project) => void;
  isResumeOpen: boolean;
  onOpenResume: () => void;
  onCloseResume: () => void;
}

const FILTER_TABS: { id: ProjectFilterGroup; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "web", label: "Web & 3D" },
  { id: "mobile", label: "Android" },
  { id: "ai", label: "AI & CLI" },
];

const TICKER_ITEMS = [
  "SYED AAFAQ ARIF",
  "B.E. CSE @ MCET HYDERABAD",
  "RIGFORGE AI · 105 PARTS",
  "PILLSYNC v1.6 · ANDROID APK",
  "7 INDIAN LANGUAGES",
  "TYPESCRIPT · REACT 19 · EXPRESS",
  "CAPACITOR 8 · THREE.JS · D3.JS",
];

const REVEAL_EASE = [0.19, 1, 0.22, 1] as const;

function RevealLine({
  children,
  delay = 0,
  immediate = false,
  reducedMotion,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  reducedMotion: boolean;
  className?: string;
}) {
  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <div className="overflow-hidden">
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.65, delay, ease: REVEAL_EASE }}
          className={className}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ y: 18, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.6, delay, ease: REVEAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ProjectLinkIcon({ kind }: { kind: ProjectLink["kind"] }) {
  if (kind === "apk") return <Download className="h-3.5 w-3.5" aria-hidden="true" />;
  if (kind === "github") return <Github className="h-3.5 w-3.5" aria-hidden="true" />;
  return <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />;
}

export default function PortfolioUI({
  theme,
  onToggleTheme,
  activeSectionIndex,
  scrollProgress,
  selectedProject,
  onCloseProject,
  onSelectProject,
  isResumeOpen,
  onOpenResume,
  onCloseResume,
}: PortfolioUIProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isMuted, setIsMuted] = useState(audioEngine.getMuteState());
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectFilterGroup>("all");
  const [hoveredProjectId, setHoveredProjectId] = useState<string>(
    PROJECTS[0].id
  );

  const isLight = theme === "light";

  // WCAG AA tested tokens (4.5:1+ on primary & secondary surfaces)
  const rule = isLight ? "border-[#111110]/18" : "border-[#F4F1EA]/18";
  const muted = isLight ? "text-[#524D45]" : "text-[#B5AEA3]";
  const accentText = isLight ? "text-[#C2310B]" : "text-[#FF744D]";
  const surface = isLight ? "bg-[#EBE6DC]/90" : "bg-[#161614]/90";
  const headerBg = isLight
    ? "bg-[#F4F1EA]/95 border-[#111110]/16"
    : "bg-[#0D0D0C]/95 border-[#F4F1EA]/16";

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  const toggleMute = () => {
    const nextMuteState = audioEngine.toggleMute();
    setIsMuted(nextMuteState);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const filteredProjects =
    projectFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === projectFilter);

  const activePreview =
    filteredProjects.find((p) => p.id === hoveredProjectId) ||
    filteredProjects[0] ||
    PROJECTS[0];

  return (
    <div
      className={`relative z-10 w-full max-w-full overflow-x-clip font-sans pointer-events-none ${
        isLight ? "text-[#111110]" : "text-[#F4F1EA]"
      }`}
    >
      {/* First focusable element: Skip to main content */}
      <a
        href="#main-content"
        className="no-print pointer-events-auto sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#FF4D1F] focus:text-[#111110] focus:font-mono focus:text-xs focus:font-semibold focus:uppercase"
      >
        Skip to content
      </a>

      {/* Decorative Top Scroll Progress Rule */}
      <div className="no-print fixed top-0 left-0 w-full h-[2px] z-[60]" aria-hidden="true">
        <div
          className="h-full bg-[#FF4D1F] transition-[width] duration-100"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Global Header */}
      <header
        className={`no-print fixed top-0 left-0 w-full z-50 pointer-events-auto border-b backdrop-blur-md transition-colors duration-300 ${headerBg}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-14 flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            aria-label="Scroll to top of page"
            data-cursor="TOP"
            className="flex items-center gap-2 cursor-pointer text-left group min-w-0"
          >
            <span
              aria-hidden="true"
              className="inline-block w-2.5 h-2.5 bg-[#FF4D1F] shrink-0 transition-transform duration-300 group-hover:rotate-45"
            />
            <span className="font-mono text-xs uppercase tracking-[0.06em] font-semibold whitespace-nowrap truncate">
              {PROFILE.name}
            </span>
          </button>

          {/* Desktop Index Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 font-mono text-xs uppercase tracking-[0.08em]"
          >
            {SECTIONS.map((sec, idx) => {
              const active = activeSectionIndex === idx;
              return (
                <button
                  type="button"
                  key={sec.id}
                  onClick={() => scrollToSection(sec.id)}
                  className={`relative py-1 cursor-pointer transition-colors ${
                    active ? `${accentText} font-semibold` : `${muted} hover:text-current`
                  }`}
                >
                  <span>
                    0{idx + 1} {sec.label}
                  </span>
                  {active && (
                    <motion.div
                      layoutId={prefersReducedMotion ? undefined : "navIndexRule"}
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FF4D1F]"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Utility Strip */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenResume}
              aria-label="Open printable resume"
              data-cursor="PDF"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 border font-mono text-xs font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                isLight
                  ? "border-[#111110] bg-[#111110] text-[#F4F1EA] hover:bg-[#FF4D1F] hover:text-[#111110] hover:border-[#FF4D1F]"
                  : "border-[#F4F1EA] bg-[#F4F1EA] text-[#111110] hover:bg-[#FF4D1F] hover:border-[#FF4D1F]"
              }`}
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isLight ? "Switch to Obsidian dark theme" : "Switch to Paper light theme"}
              aria-pressed={!isLight}
              data-cursor="MODE"
              className={`px-2.5 py-1.5 border font-mono text-xs uppercase tracking-[0.06em] transition-colors cursor-pointer ${rule} hover:border-[#FF4D1F]`}
            >
              {isLight ? "DARK" : "LIGHT"}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Turn ambient sound on" : "Turn ambient sound off"}
              aria-pressed={!isMuted}
              data-cursor="SFX"
              className={`hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 border font-mono text-xs uppercase tracking-[0.06em] transition-colors cursor-pointer ${rule} hover:border-[#FF4D1F]`}
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sound: Off</span>
                </>
              ) : (
                <>
                  <span className="flex items-end gap-[1.5px] h-3.5 w-2.5" aria-hidden="true">
                    <span className="w-[1.5px] bg-[#FF4D1F] sound-bar-1" />
                    <span className="w-[1.5px] bg-[#FF4D1F] sound-bar-2" />
                    <span className="w-[1.5px] bg-[#FF4D1F] sound-bar-3" />
                    <span className="w-[1.5px] bg-[#FF4D1F] sound-bar-4" />
                  </span>
                  <span className={accentText}>Sound: On</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Bottom Nav */}
      <nav
        aria-label="Mobile section navigation"
        className={`no-print fixed bottom-0 left-0 w-full z-50 lg:hidden flex items-center justify-around border-t backdrop-blur-md py-2 px-1 pointer-events-auto ${headerBg}`}
      >
        {SECTIONS.map((sec, idx) => (
          <button
            type="button"
            key={sec.id}
            onClick={() => scrollToSection(sec.id)}
            className={`px-1.5 sm:px-3 py-1 font-mono text-xs uppercase tracking-[0.02em] sm:tracking-[0.06em] cursor-pointer ${
              activeSectionIndex === idx ? `${accentText} font-semibold` : muted
            }`}
          >
            {sec.label}
          </button>
        ))}
      </nav>

      <main id="main-content" tabIndex={-1} className="no-print w-full max-w-full overflow-x-clip outline-none">
        {/* SECTION 01: EDITORIAL HERO */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="w-full min-h-screen flex flex-col justify-between pt-20 pb-8"
        >
          <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 sm:my-auto py-4 sm:py-8">
            {/* Coordinate & Status Eyebrow (Visible above the fold on mobile & desktop) */}
            <div className={`flex flex-wrap items-center justify-between gap-3 pb-5 border-b pointer-events-auto mb-6 sm:mb-10 ${rule}`}>
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.06em] font-semibold">
                <span className="h-2.5 w-2.5 bg-[#FF4D1F] shrink-0" aria-hidden="true" />
                <span>{PROFILE.statusText}</span>
              </div>
              <div className={`font-mono text-xs uppercase tracking-[0.06em] ${muted}`}>
                {PROFILE.location}
              </div>
            </div>

            {/* Single Page-Level H1 Display Headline */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
              <div className="lg:col-span-9 space-y-6 sm:space-y-8 pointer-events-auto">
                <h1
                  id="about-heading"
                  className="text-[clamp(2.25rem,7.2vw,6.8rem)] font-bold tracking-[-0.04em] leading-[0.95]"
                >
                  <RevealLine immediate reducedMotion={prefersReducedMotion}>
                    Software built
                  </RevealLine>
                  <RevealLine immediate delay={0.08} reducedMotion={prefersReducedMotion}>
                    <span className={`font-serif italic font-normal pr-2 ${accentText}`}>
                      from first principles,
                    </span>
                  </RevealLine>
                  <RevealLine immediate delay={0.16} reducedMotion={prefersReducedMotion}>
                    shipped in TypeScript.
                  </RevealLine>
                </h1>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start pt-1">
                  <motion.p
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.6,
                      delay: prefersReducedMotion ? 0 : 0.24,
                      ease: REVEAL_EASE,
                    }}
                    className={`sm:col-span-7 text-sm sm:text-base leading-relaxed ${muted}`}
                  >
                    I&apos;m{" "}
                    <strong className={isLight ? "text-[#111110]" : "text-[#F4F1EA]"}>
                      {PROFILE.name}
                    </strong>{" "}
                    — {PROFILE.role}. Check out{" "}
                    <a
                      href="https://rigforge-ai.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#FF4D1F] underline-offset-4 hover:text-[#FF4D1F] transition-colors"
                    >
                      RigForge AI
                    </a>{" "}
                    and{" "}
                    <a
                      href={PROFILE.pillsyncApkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#FF4D1F] underline-offset-4 hover:text-[#FF4D1F] transition-colors"
                    >
                      PillSync v1.6
                    </a>
                    .
                  </motion.p>

                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.6,
                      delay: prefersReducedMotion ? 0 : 0.3,
                      ease: REVEAL_EASE,
                    }}
                    className="sm:col-span-5 flex flex-wrap gap-2.5 sm:justify-end"
                  >
                    <button
                      type="button"
                      onClick={() => scrollToSection("projects")}
                      data-cursor="INDEX ↓"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FF4D1F] hover:bg-[#ff653d] text-[#111110] font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer"
                    >
                      <span>View Selected Work</span>
                    </button>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="GITHUB"
                      className={`inline-flex items-center gap-2 px-4 py-2.5 border font-mono text-xs uppercase tracking-[0.08em] transition-colors ${rule} ${
                        isLight
                          ? "hover:bg-[#111110] hover:text-[#F4F1EA]"
                          : "hover:bg-[#F4F1EA] hover:text-[#111110]"
                      }`}
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>@{PROFILE.handle}</span>
                    </a>
                  </motion.div>
                </div>
              </div>

              {/* Architectural Ledger Spec Column */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.6,
                  delay: prefersReducedMotion ? 0 : 0.28,
                  ease: REVEAL_EASE,
                }}
                className={`lg:col-span-3 border pointer-events-auto ${rule} ${surface} backdrop-blur-sm`}
              >
                <div className={`px-4 py-2.5 border-b font-mono text-xs uppercase tracking-[0.08em] flex justify-between ${rule}`}>
                  <span>DOSSIER</span>
                  <span className={`font-semibold ${accentText}`}>2026</span>
                </div>
                <div className={`divide-y text-xs ${isLight ? "divide-[#111110]/14" : "divide-[#F4F1EA]/14"}`}>
                  <div className="px-4 py-2.5 flex justify-between gap-2">
                    <span className={`font-mono text-xs uppercase ${muted}`}>Degree</span>
                    <span className="font-medium text-right">B.E. CSE</span>
                  </div>
                  <div className="px-4 py-2.5 flex justify-between gap-2">
                    <span className={`font-mono text-xs uppercase ${muted}`}>Campus</span>
                    <span className="font-medium text-right">MCET Hyderabad</span>
                  </div>
                  <div className="px-4 py-2.5 flex justify-between gap-2">
                    <span className={`font-mono text-xs uppercase ${muted}`}>Primary</span>
                    <span className="font-mono text-xs text-right">TypeScript · React</span>
                  </div>
                  <div className="px-4 py-2.5 flex justify-between items-center gap-2">
                    <span className={`font-mono text-xs uppercase ${muted}`}>APK</span>
                    <a
                      href={PROFILE.pillsyncApkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`font-mono text-xs font-semibold hover:underline inline-flex items-center gap-1 ${accentText}`}
                    >
                      <span>PillSync v1.6</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Velocity Ticker Ribbon */}
          <div
            aria-hidden="true"
            className={`w-full max-w-full min-w-0 border-y py-2.5 overflow-hidden pointer-events-auto ${rule} ${
              isLight ? "bg-[#EBE6DC]/80" : "bg-[#141412]/85"
            }`}
          >
            <div className="marquee-track font-mono text-xs uppercase tracking-[0.12em]">
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
                <span key={idx} className="flex items-center whitespace-nowrap">
                  <span className="px-5">{item}</span>
                  <span className={accentText}>/</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 02: INTERACTIVE EDITORIAL WORK INDEX */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="w-full py-20 sm:py-28 px-5 sm:px-8 lg:px-12"
        >
          <div className="max-w-7xl mx-auto space-y-10 pointer-events-auto">
            <div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b ${rule}`}>
              <div className="space-y-2">
                <span className={`font-mono text-xs font-semibold uppercase tracking-[0.08em] block ${accentText}`}>
                  02 / Selected Work
                </span>
                <RevealLine reducedMotion={prefersReducedMotion}>
                  <h2
                    id="projects-heading"
                    className="text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.95]"
                  >
                    Shipped{" "}
                    <span className="font-serif italic font-normal">Systems</span>
                  </h2>
                </RevealLine>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects by category">
                {FILTER_TABS.map((tab) => {
                  const active = projectFilter === tab.id;
                  return (
                    <button
                      type="button"
                      key={tab.id}
                      onClick={() => setProjectFilter(tab.id)}
                      aria-pressed={active}
                      className={`px-3 py-1.5 border font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                        active
                          ? "border-[#FF4D1F] bg-[#FF4D1F] text-[#111110]"
                          : `${rule} ${muted} hover:text-current`
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Interactive Project Index Rows (real <button> elements inside <ul>) */}
              <ul
                className={`lg:col-span-8 divide-y border-y ${
                  isLight
                    ? "divide-[#111110]/16 border-[#111110]/16"
                    : "divide-[#F4F1EA]/16 border-[#F4F1EA]/16"
                }`}
              >
                {filteredProjects.map((project, idx) => {
                  const isActiveRow = activePreview.id === project.id;
                  return (
                    <li key={project.id}>
                      <motion.button
                        type="button"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.4,
                          delay: prefersReducedMotion ? 0 : idx * 0.05,
                          ease: REVEAL_EASE,
                        }}
                        onMouseEnter={() => setHoveredProjectId(project.id)}
                        onFocus={() => setHoveredProjectId(project.id)}
                        onClick={() => onSelectProject(project)}
                        data-cursor="CASE STUDY"
                        className={`w-full text-left group py-6 sm:py-7 px-3 sm:px-4 cursor-pointer transition-colors duration-200 ${
                          isActiveRow
                            ? isLight
                              ? "bg-[#EBE6DC]/80"
                              : "bg-[#1A1A17]/90"
                            : isLight
                            ? "hover:bg-[#EBE6DC]/60"
                            : "hover:bg-[#161614]/80"
                        }`}
                      >
                        <div className="grid grid-cols-12 gap-3 items-baseline">
                          <span className={`col-span-2 sm:col-span-1 font-mono text-xs font-semibold ${accentText}`}>
                            0{idx + 1}
                          </span>

                          <div className="col-span-10 sm:col-span-6">
                            <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] transition-transform duration-300 group-hover:translate-x-1.5">
                              {project.title}
                              <span
                                aria-hidden="true"
                                className={`font-serif italic font-normal opacity-0 group-hover:opacity-100 transition-opacity ml-2 ${accentText}`}
                              >
                                ↗
                              </span>
                            </h3>
                            <p className="text-xs sm:text-sm mt-1.5 font-medium leading-relaxed">
                              {project.plainSummary}
                            </p>
                            <p className={`text-xs mt-1 leading-relaxed ${muted}`}>
                              {project.tagline}
                            </p>
                          </div>

                          <div className="col-span-6 sm:col-span-3 sm:text-right pt-2 sm:pt-0">
                            <span className={`font-mono text-xs uppercase tracking-[0.06em] block ${muted}`}>
                              {project.category}
                            </span>
                            <span className="font-mono text-xs font-semibold mt-0.5 block">
                              {project.impactBadge}
                            </span>
                          </div>

                          <div className="col-span-6 sm:col-span-2 flex justify-end items-center gap-2 pt-2 sm:pt-0">
                            <span className="font-mono text-xs uppercase tracking-[0.06em] border px-2.5 py-1 border-current/25 group-hover:border-[#FF4D1F] transition-colors">
                              Inspect
                            </span>
                          </div>
                        </div>
                      </motion.button>
                    </li>
                  );
                })}
              </ul>

              {/* Sticky Architectural Preview Frame */}
              <div className="lg:col-span-4 lg:sticky lg:top-24">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePreview.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.22,
                      ease: REVEAL_EASE,
                    }}
                    className={`border p-6 space-y-5 ${rule} ${surface} backdrop-blur-sm`}
                  >
                    <div className={`flex items-center justify-between border-b pb-3 font-mono text-xs uppercase tracking-[0.08em] ${rule}`}>
                      <span className={`font-semibold ${accentText}`}>Preview Sheet</span>
                      <span>{activePreview.year}</span>
                    </div>

                    <ProjectMediaFrame project={activePreview} isLight={isLight} />

                    <div className="space-y-2">
                      <h4 className="text-2xl font-bold tracking-tight">
                        {activePreview.title}
                      </h4>
                      <p className="text-xs sm:text-sm font-medium leading-relaxed">
                        {activePreview.plainSummary}
                      </p>
                      <p className={`text-xs leading-relaxed ${muted}`}>
                        {activePreview.tagline}
                      </p>
                    </div>

                    <div className={`grid grid-cols-3 border ${rule}`}>
                      {activePreview.stats.map((st, idx) => (
                        <div
                          key={st.label}
                          className={`p-2.5 ${idx < 2 ? `border-r ${rule}` : ""}`}
                        >
                          <span className={`font-mono text-xs uppercase block ${muted}`}>
                            {st.label}
                          </span>
                          <span className="font-mono text-xs font-semibold mt-0.5 block">
                            {st.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {activePreview.tech.slice(0, 5).map((tag) => (
                        <span
                          key={tag}
                          className={`px-2 py-0.5 border font-mono text-xs ${rule}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => onSelectProject(activePreview)}
                        data-cursor="READ MORE"
                        className="px-3.5 py-2 bg-[#FF4D1F] hover:bg-[#ff653d] text-[#111110] font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer"
                      >
                        Read Architecture
                      </button>
                      {activePreview.links?.map((lk) => (
                        <a
                          key={lk.url}
                          href={lk.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="EXTERNAL"
                          className={`inline-flex items-center gap-1.5 px-3 py-2 border font-mono text-xs uppercase tracking-[0.06em] transition-colors ${rule} hover:border-[#FF4D1F]`}
                        >
                          <ProjectLinkIcon kind={lk.kind} />
                          <span>{lk.label}</span>
                        </a>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03: EXPOSED SWISS GRID CAPABILITIES */}
        <section
          id="tech"
          aria-labelledby="tech-heading"
          className="w-full py-20 sm:py-28 px-5 sm:px-8 lg:px-12"
        >
          <div className="max-w-7xl mx-auto space-y-10 pointer-events-auto">
            <div className={`flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b ${rule}`}>
              <div className="space-y-2">
                <span className={`font-mono text-xs font-semibold uppercase tracking-[0.08em] block ${accentText}`}>
                  03 / Capabilities
                </span>
                <RevealLine reducedMotion={prefersReducedMotion}>
                  <h2
                    id="tech-heading"
                    className="text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.95]"
                  >
                    Verified{" "}
                    <span className="font-serif italic font-normal">Tooling</span>
                  </h2>
                </RevealLine>
              </div>
              <p className={`text-xs sm:text-sm max-w-md ${muted}`}>
                Every framework and runtime listed below comes directly from shipped codebases on GitHub.
              </p>
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-2 border-t border-l ${rule}`}>
              {SKILL_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.4,
                    delay: prefersReducedMotion ? 0 : idx * 0.06,
                    ease: REVEAL_EASE,
                  }}
                  className={`p-6 sm:p-8 border-r border-b space-y-5 transition-colors ${rule} ${surface} backdrop-blur-sm`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                      {pillar.title}
                    </h3>
                    <span className="w-2.5 h-2.5 bg-[#FF4D1F] shrink-0" aria-hidden="true" />
                  </div>
                  <p className={`text-xs sm:text-sm leading-relaxed ${muted}`}>
                    {pillar.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-1 border font-mono text-xs ${rule}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 04: CHRONOLOGICAL TIMELINE */}
        <section
          id="milestones"
          aria-labelledby="milestones-heading"
          className="w-full py-20 sm:py-28 px-5 sm:px-8 lg:px-12"
        >
          <div className="max-w-7xl mx-auto space-y-10 pointer-events-auto">
            <div className={`pb-6 border-b ${rule} space-y-2`}>
              <span className={`font-mono text-xs font-semibold uppercase tracking-[0.08em] block ${accentText}`}>
                04 / Education &amp; Milestones
              </span>
              <RevealLine reducedMotion={prefersReducedMotion}>
                <h2
                  id="milestones-heading"
                  className="text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.95]"
                >
                  Academic{" "}
                  <span className="font-serif italic font-normal">&amp;</span> Release Log
                </h2>
              </RevealLine>
            </div>

            <div
              className={`divide-y border-y ${
                isLight
                  ? "divide-[#111110]/16 border-[#111110]/16"
                  : "divide-[#F4F1EA]/16 border-[#F4F1EA]/16"
              }`}
            >
              {MILESTONES.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.4,
                    delay: prefersReducedMotion ? 0 : idx * 0.05,
                    ease: REVEAL_EASE,
                  }}
                  className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                >
                  <div className="md:col-span-3 space-y-1">
                    <span className={`font-mono text-xs font-semibold block ${accentText}`}>
                      {item.period}
                    </span>
                    <span className={`font-mono text-xs uppercase tracking-[0.06em] block ${muted}`}>
                      {item.type}
                    </span>
                  </div>

                  <div className="md:col-span-6 space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                      {item.roleOrTitle}
                    </h3>
                    <p className="font-mono text-xs opacity-90">
                      {item.organization}
                    </p>
                    <p className={`text-xs sm:text-sm leading-relaxed pt-1 ${muted}`}>
                      {item.summary}
                    </p>
                  </div>

                  <div className="md:col-span-3 flex flex-wrap md:justify-end gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-0.5 border font-mono text-xs ${rule}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 05: CONTACT & FOOTER */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="w-full pt-20 pb-24 lg:pb-12 px-5 sm:px-8 lg:px-12"
        >
          <div className="max-w-7xl mx-auto space-y-16 pointer-events-auto">
            <div className={`border p-6 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end ${rule} ${surface} backdrop-blur-sm`}>
              <div className="lg:col-span-8 space-y-6">
                <span className={`font-mono text-xs font-semibold uppercase tracking-[0.08em] block ${accentText}`}>
                  05 / Contact
                </span>
                <RevealLine reducedMotion={prefersReducedMotion}>
                  <h2
                    id="contact-heading"
                    className="text-4xl sm:text-6xl font-bold tracking-[-0.04em] leading-[0.94]"
                  >
                    Let&apos;s talk{" "}
                    <span className={`font-serif italic font-normal ${accentText}`}>
                      engineering.
                    </span>
                  </h2>
                </RevealLine>
                <p className={`text-sm sm:text-base max-w-xl leading-relaxed ${muted}`}>
                  Available for software engineering internships, full-stack TypeScript work,
                  and Android or React collaborations.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    data-cursor="EMAIL"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#FF4D1F] hover:bg-[#ff653d] text-[#111110] font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={`Copy email address ${PROFILE.email}`}
                    data-cursor="COPY"
                    className={`inline-flex items-center gap-2 max-w-full min-w-0 px-4 py-3 border font-mono text-xs transition-colors cursor-pointer ${rule} hover:border-[#FF4D1F]`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className={`h-3.5 w-3.5 shrink-0 ${accentText}`} aria-hidden="true" />
                        <span className={`truncate ${accentText}`}>Copied {PROFILE.email}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{PROFILE.email}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onOpenResume}
                    data-cursor="PDF"
                    className={`inline-flex items-center gap-2 px-4 py-3 border font-mono text-xs uppercase tracking-[0.08em] transition-colors cursor-pointer ${rule} hover:border-[#FF4D1F]`}
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Resume PDF</span>
                  </button>
                </div>
              </div>

              {/* Direct Artifact & Profile Links */}
              <div className={`lg:col-span-4 border divide-y min-w-0 ${rule} ${isLight ? "divide-[#111110]/16" : "divide-[#F4F1EA]/16"}`}>
                <a
                  href={`mailto:${PROFILE.email}`}
                  data-cursor="EMAIL"
                  className="p-4 flex items-center justify-between gap-2 text-xs font-mono hover:text-[#FF4D1F] transition-colors"
                >
                  <span className="truncate">01 / {PROFILE.email}</span>
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="https://rigforge-ai.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="p-4 flex items-center justify-between text-xs font-mono hover:text-[#FF4D1F] transition-colors"
                >
                  <span>02 / RigForge AI Live</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.pillsyncApkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="APK"
                  className="p-4 flex items-center justify-between text-xs font-mono hover:text-[#FF4D1F] transition-colors"
                >
                  <span>03 / PillSync v1.6 APK</span>
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="GITHUB"
                  className="p-4 flex items-center justify-between text-xs font-mono hover:text-[#FF4D1F] transition-colors"
                >
                  <span>04 / github.com/{PROFILE.handle}</span>
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <footer
              className={`pt-6 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs ${rule} ${muted}`}
            >
              <div>{PROFILE.location}</div>
              <div>
                © 2026 {PROFILE.name} · @{PROFILE.handle}
              </div>
            </footer>
          </div>
        </section>
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={onCloseProject}
        theme={theme}
      />
      <ResumeModal isOpen={isResumeOpen} onClose={onCloseResume} />
    </div>
  );
}
