import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Award,
  Brain,
  Briefcase,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Moon,
  Rocket,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  VolumeX,
} from "lucide-react";
import { Project, ProjectFilterGroup, ProjectLink } from "../types";
import {
  HERO_METRICS,
  MILESTONES,
  PROFILE,
  PROJECTS,
  SECTIONS,
  SKILL_PILLARS,
  VALUE_PROPS,
} from "../data";
import { audioEngine } from "../lib/audioEngine";
import ProjectModal from "./ProjectModal";
import ResumeModal from "./ResumeModal";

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

const ACCENT_CLASSES: Record<
  string,
  {
    iconBoxLight: string;
    iconBoxDark: string;
    borderHoverLight: string;
    borderHoverDark: string;
  }
> = {
  indigo: {
    iconBoxLight: "bg-indigo-50 border-indigo-200 text-indigo-600",
    iconBoxDark: "bg-indigo-500/15 border-indigo-400/30 text-indigo-300",
    borderHoverLight: "hover:border-indigo-300 hover:shadow-indigo-500/10",
    borderHoverDark: "hover:border-indigo-400/40",
  },
  sky: {
    iconBoxLight: "bg-sky-50 border-sky-200 text-sky-600",
    iconBoxDark: "bg-sky-500/15 border-sky-400/30 text-sky-300",
    borderHoverLight: "hover:border-sky-300 hover:shadow-sky-500/10",
    borderHoverDark: "hover:border-sky-400/40",
  },
  emerald: {
    iconBoxLight: "bg-emerald-50 border-emerald-200 text-emerald-600",
    iconBoxDark: "bg-emerald-500/15 border-emerald-400/30 text-emerald-300",
    borderHoverLight: "hover:border-emerald-300 hover:shadow-emerald-500/10",
    borderHoverDark: "hover:border-emerald-400/40",
  },
  purple: {
    iconBoxLight: "bg-purple-50 border-purple-200 text-purple-600",
    iconBoxDark: "bg-purple-500/15 border-purple-400/30 text-purple-300",
    borderHoverLight: "hover:border-purple-300 hover:shadow-purple-500/10",
    borderHoverDark: "hover:border-purple-400/40",
  },
};

const FILTER_TABS: { id: ProjectFilterGroup; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "ai", label: "AI & Agents" },
  { id: "mobile", label: "Mobile & HealthTech" },
  { id: "web", label: "Full-Stack & 3D" },
];

function PillarIcon({ id }: { id: string }) {
  if (id === "ai") return <Brain className="h-5 w-5" />;
  if (id === "frontend") return <Layers className="h-5 w-5" />;
  if (id === "mobile") return <Smartphone className="h-5 w-5" />;
  return <Server className="h-5 w-5" />;
}

function ValuePropIcon({ id }: { id: string }) {
  if (id === "delivery") return <Rocket className="h-4 w-4" />;
  if (id === "hybrid-ai") return <Sparkles className="h-4 w-4" />;
  return <ShieldCheck className="h-4 w-4" />;
}

function ProjectQuickLinkIcon({ kind }: { kind: ProjectLink["kind"] }) {
  if (kind === "apk") return <Download className="h-3.5 w-3.5" />;
  if (kind === "github") return <Github className="h-3.5 w-3.5" />;
  return <ExternalLink className="h-3.5 w-3.5" />;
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

  const isLight = theme === "light";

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

  const cardSurface = isLight
    ? "bg-white/85 border-slate-200/90 shadow-[0_12px_36px_-12px_rgba(15,23,42,0.08)]"
    : "bg-[#0e152c]/80 border-white/12 shadow-[0_16px_44px_-12px_rgba(0,0,0,0.45)]";

  return (
    <div
      className={`relative z-10 w-full font-sans pointer-events-none ${
        isLight ? "text-slate-900" : "text-white"
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <div
        className={`no-print fixed top-0 left-0 w-full h-[3px] z-[60] ${
          isLight ? "bg-slate-200/70" : "bg-white/10"
        }`}
      >
        <div
          className="h-full bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-500 transition-[width] duration-150"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Global Sticky Header */}
      <header
        className={`no-print fixed top-0 left-0 w-full flex items-center justify-between px-4 sm:px-8 md:px-12 py-3.5 sm:py-4 z-50 pointer-events-auto backdrop-blur-xl border-b transition-colors duration-300 ${
          isLight
            ? "bg-white/80 border-slate-200/80 shadow-[0_4px_24px_-8px_rgba(15,23,42,0.06)]"
            : "bg-[#080d1e]/75 border-white/10"
        }`}
      >
        <button
          onClick={() => scrollToSection("about")}
          className="flex items-center gap-3 cursor-pointer text-left group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center font-mono text-xs font-bold text-white shadow-md shadow-sky-500/25 group-hover:scale-105 transition-transform">
            AA
          </div>
          <div>
            <span
              className={`text-sm font-display font-bold tracking-tight block leading-none ${
                isLight ? "text-slate-900" : "text-white"
              }`}
            >
              {PROFILE.name}
            </span>
            <span
              className={`text-[10px] font-mono tracking-wider ${
                isLight ? "text-slate-500" : "text-white/55"
              }`}
            >
              @{PROFILE.handle} · AI &amp; Full-Stack
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav
          className={`hidden lg:flex items-center gap-7 text-[11px] uppercase tracking-[0.16em] font-semibold ${
            isLight ? "text-slate-500" : "text-white/60"
          }`}
        >
          {SECTIONS.map((sec, idx) => (
            <button
              key={sec.id}
              onClick={() => scrollToSection(sec.id)}
              className={`transition-colors duration-200 cursor-pointer relative py-1.5 ${
                activeSectionIndex === idx
                  ? isLight
                    ? "text-slate-900"
                    : "text-white"
                  : isLight
                  ? "hover:text-slate-900"
                  : "hover:text-white"
              }`}
            >
              {sec.label}
              {activeSectionIndex === idx && (
                <motion.div
                  layoutId="activeNavUnderline"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-sky-500 to-indigo-500 rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Header Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            onClick={onOpenResume}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
              isLight
                ? "bg-slate-900 hover:bg-slate-800 text-white shadow-sm"
                : "bg-white text-slate-950 hover:bg-white/90"
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-mono transition-colors ${
              isLight
                ? "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                : "border-white/15 bg-white/[0.05] hover:bg-white/[0.1] text-white/80 hover:text-white"
            }`}
          >
            <Github className="h-3.5 w-3.5" />
            <span>{PROFILE.handle}</span>
          </a>

          {/* Theme Switcher */}
          <button
            onClick={onToggleTheme}
            aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
            title={isLight ? "Switch to Dark Cosmic Mode" : "Switch to Daylight Studio Mode"}
            className={`p-2 rounded-full border transition-all cursor-pointer ${
              isLight
                ? "border-slate-200 bg-white hover:bg-slate-50 text-amber-500 shadow-xs"
                : "border-white/15 bg-white/[0.06] hover:bg-white/[0.12] text-sky-300"
            }`}
          >
            {isLight ? <Moon className="h-3.5 w-3.5 text-slate-700" /> : <Sun className="h-3.5 w-3.5" />}
          </button>

          {/* Audio Toggle */}
          <button
            onClick={toggleMute}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 border rounded-full transition-all duration-200 cursor-pointer text-[10px] font-mono tracking-wider font-semibold ${
              isLight
                ? "border-slate-200 bg-white hover:bg-slate-50 text-slate-600"
                : "border-white/15 bg-white/[0.05] hover:bg-white/[0.1] text-white/75"
            }`}
            title="Toggle Procedural Atmospheric Sound"
          >
            {isMuted ? (
              <>
                <VolumeX className="h-3.5 w-3.5 opacity-60" />
                <span className="hidden md:inline">AUDIO</span>
              </>
            ) : (
              <>
                <div className="flex items-end gap-[1.5px] h-3.5 w-3">
                  <span className="w-[1.5px] bg-sky-500 rounded-full sound-bar-1" />
                  <span className="w-[1.5px] bg-sky-500 rounded-full sound-bar-2" />
                  <span className="w-[1.5px] bg-sky-500 rounded-full sound-bar-3" />
                  <span className="w-[1.5px] bg-sky-500 rounded-full sound-bar-4" />
                </div>
                <span className="hidden md:inline text-sky-500">ON</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Floating Navigation Pill */}
      <nav
        className={`no-print fixed bottom-4 left-1/2 -translate-x-1/2 z-50 lg:hidden flex items-center gap-1 px-2 py-1.5 rounded-full border backdrop-blur-xl shadow-2xl pointer-events-auto ${
          isLight
            ? "border-slate-200 bg-white/95"
            : "border-white/15 bg-[#0e152c]/90"
        }`}
      >
        {SECTIONS.map((sec, idx) => (
          <button
            key={sec.id}
            onClick={() => scrollToSection(sec.id)}
            className={`px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
              activeSectionIndex === idx
                ? isLight
                  ? "bg-sky-500 text-white font-semibold"
                  : "bg-sky-500/25 text-sky-300 border border-sky-400/35"
                : isLight
                ? "text-slate-600 hover:text-slate-900"
                : "text-white/65 hover:text-white"
            }`}
          >
            {sec.label}
          </button>
        ))}
      </nav>

      {/* Left-Side Vertical Section Dots (Desktop) */}
      <div className="no-print fixed left-5 lg:left-7 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center space-y-5 pointer-events-auto">
        <div
          className={`h-12 w-px ${
            isLight
              ? "bg-gradient-to-b from-transparent to-slate-300"
              : "bg-gradient-to-b from-transparent to-white/20"
          }`}
        />
        {SECTIONS.map((sec, idx) => (
          <button
            key={sec.id}
            onClick={() => scrollToSection(sec.id)}
            aria-label={`Jump to ${sec.label}`}
            className="group relative flex items-center justify-center cursor-pointer"
          >
            <div
              className={`h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                activeSectionIndex === idx
                  ? "bg-sky-500 border-sky-500 scale-125 shadow-[0_0_12px_rgba(14,165,233,0.65)]"
                  : isLight
                  ? "bg-white border-slate-300 group-hover:border-slate-600 group-hover:scale-110"
                  : "bg-transparent border-white/35 group-hover:border-white group-hover:scale-110"
              }`}
            />
            <span
              className={`absolute left-5 font-mono text-[10px] uppercase tracking-[0.16em] opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap px-2 py-0.5 rounded ${
                isLight
                  ? "bg-white/90 text-slate-700 shadow-xs"
                  : "bg-slate-900/80 text-white"
              }`}
            >
              {sec.label}
            </span>
          </button>
        ))}
        <div
          className={`h-12 w-px ${
            isLight
              ? "bg-gradient-to-t from-transparent to-slate-300"
              : "bg-gradient-to-t from-transparent to-white/20"
          }`}
        />
      </div>

      <main className="no-print w-full">
        {/* SECTION 0: HERO / OVERVIEW */}
        <section
          id="about"
          className="w-full min-h-screen flex flex-col justify-center px-5 sm:px-8 md:px-16 lg:px-24 pt-28 pb-16"
        >
          <div className="w-full max-w-6xl mx-auto space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6 pointer-events-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55 }}
                  className="space-y-4"
                >
                  <div
                    className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-mono font-semibold tracking-wide border ${
                      isLight
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                        : "bg-emerald-500/15 border-emerald-400/30 text-emerald-300"
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{PROFILE.statusText}</span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-display font-bold tracking-tight leading-[1.06]">
                    Engineering{" "}
                    <span className="bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-500 bg-clip-text text-transparent">
                      Production AI
                    </span>
                    , Mobile Apps &amp; Spatial Web
                  </h1>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.08 }}
                  className={`text-sm sm:text-base md:text-[17px] leading-relaxed max-w-xl ${
                    isLight ? "text-slate-600" : "text-white/75"
                  }`}
                >
                  I&apos;m{" "}
                  <span
                    className={`font-semibold ${
                      isLight ? "text-slate-900" : "text-white"
                    }`}
                  >
                    {PROFILE.name}
                  </span>
                  —a Computer Science engineer in {PROFILE.location} who ships complete
                  products from zero to one: from{" "}
                  <span
                    className={`font-medium ${
                      isLight ? "text-sky-600" : "text-sky-400"
                    }`}
                  >
                    PillSync v1.6
                  </span>{" "}
                  (a 7-language handwritten prescription Android app) to local-first AI
                  agents with 136 passing tests and live full-stack web apps.
                </motion.p>

                {/* Proof Metrics Bar for Hiring Managers */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.14 }}
                  className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1"
                >
                  {HERO_METRICS.map((m) => (
                    <div
                      key={m.label}
                      className={`p-3.5 rounded-2xl border backdrop-blur-md transition-transform hover:-translate-y-0.5 ${cardSurface}`}
                    >
                      <div className="text-xl sm:text-2xl font-display font-bold bg-gradient-to-r from-sky-500 to-indigo-600 bg-clip-text text-transparent">
                        {m.value}
                      </div>
                      <div
                        className={`text-[11px] font-semibold leading-tight mt-0.5 ${
                          isLight ? "text-slate-800" : "text-white/90"
                        }`}
                      >
                        {m.label}
                      </div>
                      <div
                        className={`text-[10px] font-mono ${
                          isLight ? "text-slate-500" : "text-white/50"
                        }`}
                      >
                        {m.detail}
                      </div>
                    </div>
                  ))}
                </motion.div>

                {/* Primary CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.2 }}
                  className="flex flex-wrap gap-3 pt-1"
                >
                  <button
                    onClick={() => scrollToSection("projects")}
                    className="px-5 py-3 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-lg shadow-sky-500/25 inline-flex items-center gap-2"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <button
                    onClick={onOpenResume}
                    className={`px-5 py-3 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer inline-flex items-center gap-2 border ${
                      isLight
                        ? "bg-white hover:bg-slate-50 text-slate-900 border-slate-200 shadow-sm"
                        : "bg-white/10 hover:bg-white/15 text-white border-white/15"
                    }`}
                  >
                    <FileText className="h-3.5 w-3.5 text-indigo-500" />
                    <span>Executive Resume</span>
                  </button>

                  <a
                    href={PROFILE.pillsyncApkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-4 py-3 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-200 inline-flex items-center gap-2 border ${
                      isLight
                        ? "bg-sky-50 hover:bg-sky-100 text-sky-700 border-sky-200"
                        : "bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border-sky-400/30"
                    }`}
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>PillSync APK</span>
                  </a>
                </motion.div>
              </div>

              {/* Right Column: Recruiter Snapshot Card */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.18 }}
                className="lg:col-span-5 pointer-events-auto"
              >
                <div
                  className={`p-6 sm:p-7 rounded-3xl border backdrop-blur-xl space-y-5 ${cardSurface}`}
                >
                  <div
                    className={`flex items-center justify-between border-b pb-4 ${
                      isLight ? "border-slate-200/80" : "border-white/10"
                    }`}
                  >
                    <div>
                      <span
                        className={`text-[10px] font-mono uppercase tracking-[0.2em] block ${
                          isLight ? "text-slate-400" : "text-white/50"
                        }`}
                      >
                        Candidate Snapshot
                      </span>
                      <span className="text-lg font-display font-bold">
                        {PROFILE.name}
                      </span>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full border text-[10px] font-mono font-medium flex items-center gap-1.5 ${
                        isLight
                          ? "bg-sky-50 border-sky-200 text-sky-700"
                          : "bg-sky-500/15 border-sky-400/30 text-sky-300"
                      }`}
                    >
                      <MapPin className="h-3 w-3" />
                      {PROFILE.location}
                    </span>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="flex justify-between gap-4">
                      <span
                        className={`font-mono uppercase ${
                          isLight ? "text-slate-400" : "text-white/45"
                        }`}
                      >
                        Degree
                      </span>
                      <span className="font-medium text-right">{PROFILE.degree}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span
                        className={`font-mono uppercase ${
                          isLight ? "text-slate-400" : "text-white/45"
                        }`}
                      >
                        College
                      </span>
                      <span className="font-medium text-right">
                        {PROFILE.institution}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span
                        className={`font-mono uppercase ${
                          isLight ? "text-slate-400" : "text-white/45"
                        }`}
                      >
                        Core Stack
                      </span>
                      <span className="font-medium text-right">
                        TypeScript · Python · AI · Android
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span
                        className={`font-mono uppercase ${
                          isLight ? "text-slate-400" : "text-white/45"
                        }`}
                      >
                        GitHub
                      </span>
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sky-500 hover:underline font-mono font-semibold"
                      >
                        github.com/{PROFILE.handle}
                      </a>
                    </div>
                  </div>

                  {/* Featured Production Release */}
                  <div
                    className={`p-4 rounded-2xl border space-y-2.5 ${
                      isLight
                        ? "bg-gradient-to-br from-sky-50 to-indigo-50/70 border-sky-200/80"
                        : "bg-gradient-to-br from-sky-500/15 to-indigo-500/15 border-sky-400/25"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[10px] font-mono uppercase tracking-widest font-bold ${
                          isLight ? "text-sky-600" : "text-sky-300"
                        }`}
                      >
                        Flagship Shipped App · v1.6
                      </span>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                          isLight
                            ? "bg-white text-slate-600 border border-slate-200"
                            : "bg-white/10 text-white/75"
                        }`}
                      >
                        Android APK
                      </span>
                    </div>
                    <p
                      className={`text-xs leading-relaxed ${
                        isLight ? "text-slate-700" : "text-white/80"
                      }`}
                    >
                      <strong>PillSync</strong> — Handwritten prescription OCR &amp;
                      7-language Indian medication assistant with native alarms.
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <a
                        href={PROFILE.pillsyncApkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-600 text-white text-[11px] font-bold transition-colors shadow-xs"
                      >
                        <Download className="h-3 w-3" />
                        Download APK
                      </a>
                      <a
                        href="https://github.com/Arif13010/PillSync"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                          isLight
                            ? "bg-white hover:bg-slate-100 text-slate-700 border border-slate-200"
                            : "bg-white/10 hover:bg-white/20 text-white"
                        }`}
                      >
                        <Github className="h-3 w-3" />
                        Source
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Why Hire Me / Engineering Value Pillars */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 pointer-events-auto"
            >
              {VALUE_PROPS.map((prop) => {
                const styles = ACCENT_CLASSES[prop.accent];
                return (
                  <div
                    key={prop.id}
                    className={`p-5 rounded-2xl border backdrop-blur-xl transition-all duration-200 ${cardSurface} ${
                      isLight ? styles.borderHoverLight : styles.borderHoverDark
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`h-8 w-8 rounded-xl border flex items-center justify-center ${
                          isLight ? styles.iconBoxLight : styles.iconBoxDark
                        }`}
                      >
                        <ValuePropIcon id={prop.id} />
                      </div>
                      <span
                        className={`text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full ${
                          isLight
                            ? "bg-slate-100 text-slate-600"
                            : "bg-white/10 text-white/75"
                        }`}
                      >
                        {prop.metric}
                      </span>
                    </div>
                    <h3 className="text-sm font-display font-bold mb-1">
                      {prop.title}
                    </h3>
                    <p
                      className={`text-xs leading-relaxed ${
                        isLight ? "text-slate-600" : "text-white/65"
                      }`}
                    >
                      {prop.description}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* SECTION 1: PROJECTS */}
        <section
          id="projects"
          className="w-full min-h-screen flex items-center justify-center px-5 sm:px-8 md:px-16 lg:px-24 py-24 relative"
        >
          <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-6 pointer-events-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
                className="space-y-3"
              >
                <div
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-semibold tracking-widest uppercase border ${
                    isLight
                      ? "bg-indigo-50 border-indigo-200 text-indigo-700"
                      : "bg-indigo-500/15 border-indigo-400/30 text-indigo-300"
                  }`}
                >
                  <Briefcase className="h-3 w-3" />
                  <span>Case Studies &amp; Shipped Systems</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight">
                  Selected Work &amp;{" "}
                  <span className="bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent">
                    Production Releases
                  </span>
                </h2>
                <p
                  className={`text-sm max-w-xl ${
                    isLight ? "text-slate-600" : "text-white/65"
                  }`}
                >
                  Filter by domain or select any project card—or click a glowing 3D orbital
                  node—to inspect architecture decisions, challenges, and live deployments.
                </p>
              </motion.div>

              {/* Category Filter Tabs */}
              <div className="flex flex-wrap gap-2">
                {FILTER_TABS.map((tab) => {
                  const active = projectFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setProjectFilter(tab.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                        active
                          ? "bg-gradient-to-r from-sky-500 to-indigo-600 text-white border-transparent shadow-md shadow-sky-500/20"
                          : isLight
                          ? "bg-white/80 hover:bg-white text-slate-600 border-slate-200"
                          : "bg-white/5 hover:bg-white/10 text-white/70 border-white/10"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredProjects.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.05 }}
                    onClick={() => onSelectProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    className={`group relative overflow-hidden p-5 rounded-2xl border backdrop-blur-xl transition-all duration-200 cursor-pointer flex flex-col justify-between gap-4 text-left hover:-translate-y-1 ${cardSurface} ${
                      isLight
                        ? "hover:border-slate-300 hover:shadow-xl"
                        : "hover:border-white/25 hover:bg-[#131c38]/90"
                    }`}
                  >
                    {/* Top Color Accent Bar */}
                    <div
                      className="absolute top-0 left-0 w-full h-1"
                      style={{ backgroundColor: project.color }}
                    />

                    <div className="space-y-2.5 pt-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[10px] font-mono uppercase tracking-wider font-bold"
                          style={{ color: project.color }}
                        >
                          {project.category}
                        </span>
                        <span
                          className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full ${
                            isLight
                              ? "bg-slate-100 text-slate-700"
                              : "bg-white/10 text-white/80"
                          }`}
                        >
                          {project.impactBadge}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-lg font-display font-bold group-hover:text-sky-500 transition-colors">
                          {project.title}
                        </h3>
                        <p
                          className={`text-xs mt-1 leading-relaxed line-clamp-2 ${
                            isLight ? "text-slate-600" : "text-white/70"
                          }`}
                        >
                          {project.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tech.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className={`px-2 py-0.5 rounded border font-mono text-[10px] ${
                              isLight
                                ? "bg-slate-50 border-slate-200 text-slate-700"
                                : "bg-white/5 border-white/10 text-white/75"
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tech.length > 4 && (
                          <span
                            className={`px-2 py-0.5 rounded font-mono text-[10px] ${
                              isLight
                                ? "bg-slate-100 text-slate-500"
                                : "bg-white/5 text-white/50"
                            }`}
                          >
                            +{project.tech.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    <div
                      className={`flex items-center justify-between gap-2 pt-3 border-t ${
                        isLight ? "border-slate-100" : "border-white/10"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {project.links?.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold transition-colors ${
                              isLight
                                ? "bg-slate-100 hover:bg-slate-200 text-slate-800"
                                : "bg-white/10 hover:bg-white/20 text-white"
                            }`}
                          >
                            <ProjectQuickLinkIcon kind={link.kind} />
                            <span>
                              {link.kind === "apk"
                                ? "APK"
                                : link.kind === "github"
                                ? "Code"
                                : "Live"}
                            </span>
                          </a>
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-sky-500 group-hover:translate-x-0.5 transition-transform ml-auto">
                        <span>Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right space reserved for interactive 3D orbital nodes on desktop */}
            <div className="hidden lg:flex lg:col-span-4 h-[420px] items-end justify-center pb-4">
              <div
                className={`px-3.5 py-1.5 rounded-full border text-[11px] font-mono backdrop-blur-md ${
                  isLight
                    ? "bg-white/80 border-slate-200 text-slate-600 shadow-sm"
                    : "bg-white/10 border-white/15 text-white/75"
                }`}
              >
                Tip: Click any glowing 3D node above
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: ENGINEERING STACK */}
        <section
          id="tech"
          className="w-full min-h-screen flex items-center justify-center px-5 sm:px-8 md:px-16 lg:px-24 py-24"
        >
          <div className="w-full max-w-6xl space-y-10">
            <div className="max-w-2xl space-y-3 pointer-events-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
                className="space-y-3"
              >
                <div
                  className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-mono font-semibold tracking-widest uppercase border ${
                    isLight
                      ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                      : "bg-emerald-500/15 border-emerald-400/30 text-emerald-300"
                  }`}
                >
                  Technical Matrix
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight">
                  Tools &amp;{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-sky-500 bg-clip-text text-transparent">
                    Capabilities
                  </span>
                </h2>
                <p
                  className={`text-sm max-w-lg ${
                    isLight ? "text-slate-600" : "text-white/65"
                  }`}
                >
                  Full-stack breadth from OCR &amp; multi-agent Python architectures to
                  Capacitor Android builds and GPU-accelerated React interfaces.
                </p>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pointer-events-auto">
              {SKILL_PILLARS.map((pillar, idx) => {
                const styles = ACCENT_CLASSES[pillar.accent] || ACCENT_CLASSES.indigo;
                return (
                  <motion.div
                    key={pillar.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className={`p-6 rounded-2xl backdrop-blur-xl border transition-all duration-200 flex flex-col justify-between gap-6 ${cardSurface} ${
                      isLight ? styles.borderHoverLight : styles.borderHoverDark
                    }`}
                  >
                    <div className="space-y-4">
                      <div
                        className={`h-11 w-11 rounded-xl border flex items-center justify-center ${
                          isLight ? styles.iconBoxLight : styles.iconBoxDark
                        }`}
                      >
                        <PillarIcon id={pillar.id} />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-base font-bold font-display">
                          {pillar.title}
                        </h3>
                        <p
                          className={`text-xs leading-relaxed ${
                            isLight ? "text-slate-600" : "text-white/65"
                          }`}
                        >
                          {pillar.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {pillar.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2 py-0.5 border rounded font-mono text-[10px] font-medium ${
                            isLight
                              ? "bg-slate-50 border-slate-200 text-slate-700"
                              : "bg-white/5 border-white/10 text-white/80"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 3: EDUCATION & MILESTONES */}
        <section
          id="milestones"
          className="w-full min-h-screen flex items-center justify-center px-5 sm:px-8 md:px-16 lg:px-24 py-24"
        >
          <div className="w-full max-w-6xl space-y-10 pointer-events-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="max-w-2xl space-y-3"
            >
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-semibold tracking-widest uppercase border ${
                  isLight
                    ? "bg-sky-50 border-sky-200 text-sky-700"
                    : "bg-sky-500/15 border-sky-400/30 text-sky-300"
                }`}
              >
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Background &amp; Track Record</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight">
                Education &amp;{" "}
                <span className="bg-gradient-to-r from-sky-500 to-emerald-500 bg-clip-text text-transparent">
                  Key Milestones
                </span>
              </h2>
              <p
                className={`text-sm max-w-lg ${
                  isLight ? "text-slate-600" : "text-white/65"
                }`}
              >
                Formal computer science foundation paired with real-world product
                releases and verified engineering output.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {MILESTONES.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className={`p-6 rounded-2xl border backdrop-blur-xl space-y-4 ${cardSurface}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold ${
                        item.type === "Education"
                          ? isLight
                            ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                            : "bg-indigo-500/15 text-indigo-300 border border-indigo-400/30"
                          : isLight
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-emerald-500/15 text-emerald-300 border border-emerald-400/30"
                      }`}
                    >
                      {item.type === "Education" ? (
                        <GraduationCap className="h-3 w-3" />
                      ) : (
                        <Award className="h-3 w-3" />
                      )}
                      {item.type}
                    </span>
                    <span
                      className={`text-xs font-mono ${
                        isLight ? "text-slate-500" : "text-white/55"
                      }`}
                    >
                      {item.period}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-display font-bold">
                      {item.roleOrTitle}
                    </h3>
                    <p
                      className={`text-xs font-medium mt-0.5 ${
                        isLight ? "text-sky-600" : "text-sky-400"
                      }`}
                    >
                      {item.organization}
                    </p>
                  </div>

                  <p
                    className={`text-xs leading-relaxed ${
                      isLight ? "text-slate-600" : "text-white/70"
                    }`}
                  >
                    {item.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-0.5 rounded-md border font-mono text-[10px] ${
                          isLight
                            ? "bg-slate-50 border-slate-200 text-slate-700"
                            : "bg-white/5 border-white/10 text-white/75"
                        }`}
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

        {/* SECTION 4: CONTACT & RECRUITER ACTION */}
        <section
          id="contact"
          className="w-full min-h-screen flex flex-col justify-between px-5 sm:px-8 md:px-16 lg:px-24 pt-24 pb-24 md:pb-12 relative"
        >
          <div className="hidden sm:block" />

          <div className="w-full max-w-6xl mx-auto my-auto pointer-events-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className={`p-8 sm:p-12 rounded-3xl border backdrop-blur-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${cardSurface}`}
            >
              <div className="lg:col-span-8 space-y-5">
                <div
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-mono font-semibold tracking-widest uppercase border ${
                    isLight
                      ? "bg-indigo-50 border-indigo-200 text-indigo-700"
                      : "bg-indigo-500/15 border-indigo-400/30 text-indigo-300"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Hiring &amp; Collaboration</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight leading-[1.08]">
                  Ready to contribute to your{" "}
                  <span className="bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-500 bg-clip-text text-transparent">
                    engineering team.
                  </span>
                </h2>

                <p
                  className={`text-sm sm:text-base max-w-xl leading-relaxed ${
                    isLight ? "text-slate-600" : "text-white/70"
                  }`}
                >
                  Looking for an engineer who can build full-stack web apps, ship signed
                  Android releases, and architect reliable AI systems? Let&apos;s connect.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="px-6 py-3 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white rounded-full text-xs uppercase font-bold tracking-wider transition-all duration-200 inline-flex items-center gap-2 shadow-lg shadow-sky-500/25"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email Me</span>
                  </a>

                  <button
                    onClick={handleCopyEmail}
                    className={`px-5 py-3 border rounded-full text-xs font-mono font-semibold transition-all duration-200 cursor-pointer inline-flex items-center gap-2 ${
                      isLight
                        ? "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800"
                        : "bg-white/10 border-white/15 hover:bg-white/15 text-white"
                    }`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span
                          className={
                            isLight ? "text-emerald-600" : "text-emerald-300"
                          }
                        >
                          Copied {PROFILE.email}
                        </span>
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
                    className={`px-5 py-3 border rounded-full text-xs uppercase font-bold tracking-wider transition-all duration-200 cursor-pointer inline-flex items-center gap-2 ${
                      isLight
                        ? "bg-white border-slate-200 hover:bg-slate-50 text-slate-900"
                        : "bg-white/5 border-white/15 hover:bg-white/10 text-white"
                    }`}
                  >
                    <FileText className="h-4 w-4 text-indigo-500" />
                    <span>Resume PDF</span>
                  </button>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-5 py-3 border rounded-full text-xs uppercase font-semibold tracking-wider transition-all duration-200 inline-flex items-center gap-2 ${
                      isLight
                        ? "bg-white border-slate-200 hover:bg-slate-50 text-slate-800"
                        : "bg-white/5 border-white/15 hover:bg-white/10 text-white"
                    }`}
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              <div
                className={`lg:col-span-4 p-5 rounded-2xl border space-y-3 ${
                  isLight
                    ? "bg-slate-50/90 border-slate-200/80"
                    : "bg-white/[0.04] border-white/10"
                }`}
              >
                <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block">
                  Quick Verification Links
                </span>
                <a
                  href={PROFILE.pillsyncApkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition-colors ${
                    isLight
                      ? "bg-white border-slate-200 hover:border-sky-300 text-slate-800"
                      : "bg-white/5 border-white/10 hover:border-sky-400/40 text-white"
                  }`}
                >
                  <span>PillSync v1.6 Android APK</span>
                  <Download className="h-3.5 w-3.5 text-sky-500" />
                </a>
                <a
                  href="https://rigforge-ai.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition-colors ${
                    isLight
                      ? "bg-white border-slate-200 hover:border-emerald-300 text-slate-800"
                      : "bg-white/5 border-white/10 hover:border-emerald-400/40 text-white"
                  }`}
                >
                  <span>RigForge AI Live Web App</span>
                  <ExternalLink className="h-3.5 w-3.5 text-emerald-500" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition-colors ${
                    isLight
                      ? "bg-white border-slate-200 hover:border-indigo-300 text-slate-800"
                      : "bg-white/5 border-white/10 hover:border-indigo-400/40 text-white"
                  }`}
                >
                  <span>GitHub @{PROFILE.handle}</span>
                  <Github className="h-3.5 w-3.5 text-indigo-500" />
                </a>
              </div>
            </motion.div>
          </div>

          <footer
            className={`w-full max-w-6xl mx-auto pt-8 mt-12 flex flex-col md:flex-row items-center justify-between border-t font-mono text-[11px] gap-6 pointer-events-auto ${
              isLight
                ? "border-slate-200 text-slate-500"
                : "border-white/10 text-white/55"
            }`}
          >
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 text-center sm:text-left">
              <div>
                <p className="uppercase tracking-widest text-[10px] opacity-60 mb-0.5">
                  Location
                </p>
                <p className={isLight ? "text-slate-800" : "text-white/85"}>
                  {PROFILE.location}
                </p>
              </div>
              <div>
                <p className="uppercase tracking-widest text-[10px] opacity-60 mb-0.5">
                  Academic
                </p>
                <a
                  href={`mailto:${PROFILE.academicEmail}`}
                  className={`hover:text-sky-500 transition-colors ${
                    isLight ? "text-slate-800" : "text-white/85"
                  }`}
                >
                  {PROFILE.academicEmail}
                </a>
              </div>
              <div>
                <p className="uppercase tracking-widest text-[10px] opacity-60 mb-0.5">
                  Status
                </p>
                <p
                  className={`flex items-center justify-center sm:justify-start gap-2 font-semibold ${
                    isLight ? "text-emerald-600" : "text-emerald-400"
                  }`}
                >
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  Available for opportunities
                </p>
              </div>
            </div>

            <div className="text-center md:text-right">
              © 2026 {PROFILE.name} · @{PROFILE.handle}
            </div>
          </footer>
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
