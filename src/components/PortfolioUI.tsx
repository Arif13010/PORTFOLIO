import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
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
  "THREE.JS · D3.JS · CAPACITOR 8",
];

const REVEAL_EASE = [0.19, 1, 0.22, 1] as const;

function RevealLine({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: "105%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.72, delay, ease: REVEAL_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

function ProjectLinkIcon({ kind }: { kind: ProjectLink["kind"] }) {
  if (kind === "apk") return <Download className="h-3 w-3" />;
  if (kind === "github") return <Github className="h-3 w-3" />;
  return <ArrowUpRight className="h-3 w-3" />;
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
  const [isMuted, setIsMuted] = useState(audioEngine.getMuteState());
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectFilterGroup>("all");
  const [hoveredProjectId, setHoveredProjectId] = useState<string>(
    PROJECTS[0].id
  );

  const isLight = theme === "light";

  const rule = isLight ? "border-[#111110]/14" : "border-[#F4F1EA]/14";
  const muted = isLight ? "text-[#676259]" : "text-[#9C968C]";
  const surface = isLight ? "bg-[#EBE6DC]/80" : "bg-[#161614]/85";
  const headerBg = isLight
    ? "bg-[#F4F1EA]/90 border-[#111110]/14"
    : "bg-[#0D0D0C]/90 border-[#F4F1EA]/14";

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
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
      className={`relative z-10 w-full font-sans pointer-events-none ${
        isLight ? "text-[#111110]" : "text-[#F4F1EA]"
      }`}
    >
      {/* Razor-thin Top Scroll Progress Rule */}
      <div className="no-print fixed top-0 left-0 w-full h-[2px] z-[60]">
        <div
          className="h-full bg-[#FF4D1F] transition-[width] duration-100"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Minimal Architectural Header */}
      <header
        className={`no-print fixed top-0 left-0 w-full z-50 pointer-events-auto border-b backdrop-blur-md transition-colors duration-300 ${headerBg}`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-14 flex items-center justify-between gap-4">
          <button
            onClick={() => scrollToSection("about")}
            data-cursor="TOP"
            className="flex items-center gap-2.5 cursor-pointer text-left group"
          >
            <span className="inline-block w-2 h-2 bg-[#FF4D1F] transition-transform duration-300 group-hover:rotate-45" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] font-semibold">
              {PROFILE.name}
            </span>
            <span className={`hidden sm:inline font-mono text-[10px] ${muted}`}>
              / HYD
            </span>
          </button>

          {/* Desktop Index Navigation */}
          <nav className="hidden md:flex items-center gap-7 font-mono text-[11px] uppercase tracking-[0.16em]">
            {SECTIONS.map((sec, idx) => {
              const active = activeSectionIndex === idx;
              return (
                <button
                  key={sec.id}
                  onClick={() => scrollToSection(sec.id)}
                  className={`relative py-1 cursor-pointer transition-colors ${
                    active ? "text-[#FF4D1F]" : `${muted} hover:text-current`
                  }`}
                >
                  <span>
                    0{idx + 1} {sec.label}
                  </span>
                  {active && (
                    <motion.div
                      layoutId="navIndexRule"
                      className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#FF4D1F]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Utility Strip */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenResume}
              data-cursor="PDF"
              className={`inline-flex items-center gap-1.5 px-3 py-1 border font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                isLight
                  ? "border-[#111110] bg-[#111110] text-[#F4F1EA] hover:bg-[#FF4D1F] hover:border-[#FF4D1F]"
                  : "border-[#F4F1EA] bg-[#F4F1EA] text-[#111110] hover:bg-[#FF4D1F] hover:text-[#F4F1EA] hover:border-[#FF4D1F]"
              }`}
            >
              <FileText className="h-3 w-3" />
              <span>Resume</span>
            </button>

            <button
              onClick={onToggleTheme}
              aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
              data-cursor="MODE"
              className={`px-2.5 py-1 border font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${rule} hover:border-[#FF4D1F]`}
            >
              {isLight ? "INK" : "PAPER"}
            </button>

            <button
              onClick={toggleMute}
              aria-label="Toggle ambient audio"
              data-cursor="SFX"
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 border font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${rule} hover:border-[#FF4D1F]`}
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-3 w-3 opacity-60" />
                  <span>MUTE</span>
                </>
              ) : (
                <>
                  <span className="flex items-end gap-[1.5px] h-3 w-2.5">
                    <span className="w-[1.5px] bg-[#FF4D1F] sound-bar-1" />
                    <span className="w-[1.5px] bg-[#FF4D1F] sound-bar-2" />
                    <span className="w-[1.5px] bg-[#FF4D1F] sound-bar-3" />
                    <span className="w-[1.5px] bg-[#FF4D1F] sound-bar-4" />
                  </span>
                  <span className="text-[#FF4D1F]">ON</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Nav */}
      <nav
        className={`no-print fixed bottom-0 left-0 w-full z-50 md:hidden flex items-center justify-around border-t backdrop-blur-md py-2 pointer-events-auto ${headerBg}`}
      >
        {SECTIONS.map((sec, idx) => (
          <button
            key={sec.id}
            onClick={() => scrollToSection(sec.id)}
            className={`px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] cursor-pointer ${
              activeSectionIndex === idx ? "text-[#FF4D1F] font-semibold" : muted
            }`}
          >
            {sec.label}
          </button>
        ))}
      </nav>

      <main className="no-print w-full">
        {/* SECTION 01: EDITORIAL HERO */}
        <section
          id="about"
          className="w-full min-h-screen flex flex-col justify-between pt-20 pb-8"
        >
          <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 my-auto py-8">
            {/* Coordinate Eyebrow */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b pointer-events-auto mb-8 sm:mb-12 border-current/15">
              <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em]">
                <span className="h-2 w-2 bg-[#FF4D1F]" />
                <span>{PROFILE.statusText}</span>
              </div>
              <div className={`font-mono text-[11px] uppercase tracking-[0.16em] ${muted}`}>
                17.3850° N, 78.4867° E · {PROFILE.location}
              </div>
            </div>

            {/* Monumental Editorial Display Typography */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
              <div className="lg:col-span-9 space-y-8 pointer-events-auto">
                <h1 className="text-[clamp(2.85rem,7.8vw,7.1rem)] font-bold tracking-[-0.04em] leading-[0.93]">
                  <RevealLine>Software built</RevealLine>
                  <RevealLine delay={0.08}>
                    <span className="font-serif italic font-normal text-[#FF4D1F] pr-2">
                      from first principles,
                    </span>
                  </RevealLine>
                  <RevealLine delay={0.16}>shipped in TypeScript.</RevealLine>
                </h1>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start pt-2">
                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.28, ease: REVEAL_EASE }}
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
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.36, ease: REVEAL_EASE }}
                    className="sm:col-span-5 flex flex-wrap gap-2.5 sm:justify-end"
                  >
                    <button
                      onClick={() => scrollToSection("projects")}
                      data-cursor="INDEX ↓"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FF4D1F] hover:bg-[#e03e12] text-[#F4F1EA] font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer"
                    >
                      <span>View Selected Work</span>
                    </button>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="GITHUB"
                      className={`inline-flex items-center gap-2 px-4 py-2.5 border font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${rule} ${
                        isLight
                          ? "hover:bg-[#111110] hover:text-[#F4F1EA]"
                          : "hover:bg-[#F4F1EA] hover:text-[#111110]"
                      }`}
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>@{PROFILE.handle}</span>
                    </a>
                  </motion.div>
                </div>
              </div>

              {/* Architectural Ledger Spec Column */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.32, ease: REVEAL_EASE }}
                className={`lg:col-span-3 border pointer-events-auto ${rule} ${surface} backdrop-blur-sm`}
              >
                <div className={`px-4 py-2.5 border-b font-mono text-[10px] uppercase tracking-[0.18em] flex justify-between ${rule}`}>
                  <span>DOSSIER</span>
                  <span className="text-[#FF4D1F]">2026</span>
                </div>
                <div className={`divide-y text-xs ${isLight ? "divide-[#111110]/12" : "divide-[#F4F1EA]/12"}`}>
                  <div className="px-4 py-2.5 flex justify-between gap-2">
                    <span className={`font-mono text-[10px] uppercase ${muted}`}>Degree</span>
                    <span className="font-medium text-right">B.E. CSE</span>
                  </div>
                  <div className="px-4 py-2.5 flex justify-between gap-2">
                    <span className={`font-mono text-[10px] uppercase ${muted}`}>Campus</span>
                    <span className="font-medium text-right">MCET Hyderabad</span>
                  </div>
                  <div className="px-4 py-2.5 flex justify-between gap-2">
                    <span className={`font-mono text-[10px] uppercase ${muted}`}>Primary</span>
                    <span className="font-mono text-[11px] text-right">TypeScript · React</span>
                  </div>
                  <div className="px-4 py-2.5 flex justify-between items-center gap-2">
                    <span className={`font-mono text-[10px] uppercase ${muted}`}>APK</span>
                    <a
                      href={PROFILE.pillsyncApkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-[#FF4D1F] hover:underline inline-flex items-center gap-1"
                    >
                      <span>PillSync v1.6</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Velocity Ticker Ribbon */}
          <div
            className={`w-full border-y py-2.5 overflow-hidden pointer-events-auto ${rule} ${
              isLight ? "bg-[#EBE6DC]/75" : "bg-[#141412]/80"
            }`}
          >
            <div className="marquee-track font-mono text-[11px] uppercase tracking-[0.2em]">
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
                <span key={idx} className="flex items-center whitespace-nowrap">
                  <span className="px-5">{item}</span>
                  <span className="text-[#FF4D1F]">/</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 02: INTERACTIVE EDITORIAL WORK INDEX */}
        <section
          id="projects"
          className="w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12"
        >
          <div className="max-w-7xl mx-auto space-y-10 pointer-events-auto">
            <div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b ${rule}`}>
              <div className="space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF4D1F] block">
                  02 / Selected Work
                </span>
                <RevealLine>
                  <h2 className="text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.95]">
                    Shipped{" "}
                    <span className="font-serif italic font-normal">Systems</span>
                  </h2>
                </RevealLine>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-1.5">
                {FILTER_TABS.map((tab) => {
                  const active = projectFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setProjectFilter(tab.id)}
                      className={`px-3 py-1.5 border font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        active
                          ? "border-[#FF4D1F] bg-[#FF4D1F] text-[#F4F1EA]"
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
              {/* Interactive Project Index Rows */}
              <div
                className={`lg:col-span-8 divide-y border-y ${
                  isLight
                    ? "divide-[#111110]/14 border-[#111110]/14"
                    : "divide-[#F4F1EA]/14 border-[#F4F1EA]/14"
                }`}
              >
                {filteredProjects.map((project, idx) => {
                  const isActiveRow = activePreview.id === project.id;
                  return (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: idx * 0.05, ease: REVEAL_EASE }}
                      onMouseEnter={() => setHoveredProjectId(project.id)}
                      onClick={() => onSelectProject(project)}
                      role="button"
                      tabIndex={0}
                      data-cursor="CASE STUDY"
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onSelectProject(project);
                        }
                      }}
                      className={`group py-6 sm:py-7 px-3 sm:px-4 cursor-pointer transition-colors duration-200 ${
                        isActiveRow
                          ? isLight
                            ? "bg-[#EBE6DC]/75"
                            : "bg-[#1A1A17]/85"
                          : isLight
                          ? "hover:bg-[#EBE6DC]/55"
                          : "hover:bg-[#161614]/75"
                      }`}
                    >
                      <div className="grid grid-cols-12 gap-3 items-baseline">
                        <span className="col-span-2 sm:col-span-1 font-mono text-xs text-[#FF4D1F]">
                          0{idx + 1}
                        </span>

                        <div className="col-span-10 sm:col-span-6">
                          <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] transition-transform duration-300 group-hover:translate-x-2">
                            {project.title}
                            <span className="font-serif italic font-normal text-[#FF4D1F] opacity-0 group-hover:opacity-100 transition-opacity ml-2">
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
                          <span className={`font-mono text-[10px] uppercase tracking-[0.14em] block ${muted}`}>
                            {project.category}
                          </span>
                          <span className="font-mono text-xs font-medium mt-0.5 block">
                            {project.impactBadge}
                          </span>
                        </div>

                        <div className="col-span-6 sm:col-span-2 flex justify-end items-center gap-2 pt-2 sm:pt-0">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] border px-2.5 py-1 border-current/20 group-hover:border-[#FF4D1F] group-hover:text-[#FF4D1F] transition-colors">
                            Inspect
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Sticky Architectural Preview Frame */}
              <div className="lg:col-span-4 lg:sticky lg:top-24">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePreview.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: REVEAL_EASE }}
                    className={`border p-6 space-y-5 ${rule} ${surface} backdrop-blur-sm`}
                  >
                    <div className={`flex items-center justify-between border-b pb-3 font-mono text-[10px] uppercase tracking-[0.18em] ${rule}`}>
                      <span className="text-[#FF4D1F]">Preview Sheet</span>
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
                          <span className={`font-mono text-[9px] uppercase block ${muted}`}>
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
                          className={`px-2 py-0.5 border font-mono text-[10px] ${rule}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        onClick={() => onSelectProject(activePreview)}
                        data-cursor="READ MORE"
                        className="px-3.5 py-2 bg-[#FF4D1F] hover:bg-[#e03e12] text-[#F4F1EA] font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer"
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
                          className={`inline-flex items-center gap-1.5 px-3 py-2 border font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${rule} hover:border-[#FF4D1F]`}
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
          className="w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12"
        >
          <div className="max-w-7xl mx-auto space-y-10 pointer-events-auto">
            <div className={`flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b ${rule}`}>
              <div className="space-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF4D1F] block">
                  03 / Capabilities
                </span>
                <RevealLine>
                  <h2 className="text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.95]">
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
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: REVEAL_EASE }}
                  className={`p-6 sm:p-8 border-r border-b space-y-5 transition-colors ${rule} ${surface} backdrop-blur-sm`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                      {pillar.title}
                    </h3>
                    <span className="w-2 h-2 bg-[#FF4D1F]" />
                  </div>
                  <p className={`text-xs sm:text-sm leading-relaxed ${muted}`}>
                    {pillar.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-1 border font-mono text-[10px] ${rule}`}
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
          className="w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12"
        >
          <div className="max-w-7xl mx-auto space-y-10 pointer-events-auto">
            <div className={`pb-6 border-b ${rule} space-y-2`}>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF4D1F] block">
                04 / Education &amp; Milestones
              </span>
              <RevealLine>
                <h2 className="text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.95]">
                  Academic{" "}
                  <span className="font-serif italic font-normal">&amp;</span> Release Log
                </h2>
              </RevealLine>
            </div>

            <div
              className={`divide-y border-y ${
                isLight
                  ? "divide-[#111110]/14 border-[#111110]/14"
                  : "divide-[#F4F1EA]/14 border-[#F4F1EA]/14"
              }`}
            >
              {MILESTONES.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: REVEAL_EASE }}
                  className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                >
                  <div className="md:col-span-3 space-y-1">
                    <span className="font-mono text-xs text-[#FF4D1F] block">
                      {item.period}
                    </span>
                    <span className={`font-mono text-[10px] uppercase tracking-[0.15em] block ${muted}`}>
                      {item.type}
                    </span>
                  </div>

                  <div className="md:col-span-6 space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                      {item.roleOrTitle}
                    </h3>
                    <p className="font-mono text-[11px] opacity-80">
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
                        className={`px-2.5 py-0.5 border font-mono text-[10px] ${rule}`}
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
          className="w-full pt-24 pb-24 md:pb-12 px-5 sm:px-8 lg:px-12"
        >
          <div className="max-w-7xl mx-auto space-y-16 pointer-events-auto">
            <div className={`border p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end ${rule} ${surface} backdrop-blur-sm`}>
              <div className="lg:col-span-8 space-y-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF4D1F] block">
                  05 / Contact
                </span>
                <RevealLine>
                  <h2 className="text-4xl sm:text-6xl font-bold tracking-[-0.04em] leading-[0.94]">
                    Let&apos;s talk{" "}
                    <span className="font-serif italic font-normal text-[#FF4D1F]">
                      engineering.
                    </span>
                  </h2>
                </RevealLine>
                <p className={`text-sm sm:text-base max-w-xl leading-relaxed ${muted}`}>
                  Available for software engineering internships, full-stack TypeScript work,
                  and Android/React collaborations.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    data-cursor="EMAIL"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#FF4D1F] hover:bg-[#e03e12] text-[#F4F1EA] font-mono text-[11px] uppercase tracking-[0.14em] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Send Email</span>
                  </a>

                  <button
                    onClick={handleCopyEmail}
                    data-cursor="COPY"
                    className={`inline-flex items-center gap-2 px-4 py-3 border font-mono text-[11px] transition-colors cursor-pointer ${rule} hover:border-[#FF4D1F]`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#FF4D1F]" />
                        <span className="text-[#FF4D1F]">Copied {PROFILE.email}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 opacity-60" />
                        <span>{PROFILE.email}</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={onOpenResume}
                    data-cursor="PDF"
                    className={`inline-flex items-center gap-2 px-4 py-3 border font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${rule} hover:border-[#FF4D1F]`}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>Resume PDF</span>
                  </button>
                </div>
              </div>

              {/* Direct Artifact Links */}
              <div className={`lg:col-span-4 border divide-y ${rule} ${isLight ? "divide-[#111110]/14" : "divide-[#F4F1EA]/14"}`}>
                <a
                  href="https://rigforge-ai.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="p-4 flex items-center justify-between text-xs font-mono hover:text-[#FF4D1F] transition-colors"
                >
                  <span>01 / RigForge AI Live</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.pillsyncApkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="APK"
                  className="p-4 flex items-center justify-between text-xs font-mono hover:text-[#FF4D1F] transition-colors"
                >
                  <span>02 / PillSync v1.6 APK</span>
                  <Download className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="GITHUB"
                  className="p-4 flex items-center justify-between text-xs font-mono hover:text-[#FF4D1F] transition-colors"
                >
                  <span>03 / github.com/{PROFILE.handle}</span>
                  <Github className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <footer
              className={`pt-6 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] ${rule} ${muted}`}
            >
              <div className="flex flex-wrap gap-x-8 gap-y-2">
                <span>{PROFILE.location}</span>
                <a
                  href={`mailto:${PROFILE.academicEmail}`}
                  className="hover:text-[#FF4D1F] transition-colors"
                >
                  {PROFILE.academicEmail}
                </a>
              </div>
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
