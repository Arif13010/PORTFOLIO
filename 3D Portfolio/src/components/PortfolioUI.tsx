import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Brain,
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Layers,
  Mail,
  MapPin,
  Server,
  Smartphone,
  VolumeX,
} from "lucide-react";
import { Project, ProjectLink } from "../types";
import { PROFILE, PROJECTS, SECTIONS, SKILL_PILLARS } from "../data";
import { audioEngine } from "../lib/audioEngine";
import ProjectModal from "./ProjectModal";

interface PortfolioUIProps {
  activeSectionIndex: number;
  scrollProgress: number;
  selectedProject: Project | null;
  onCloseProject: () => void;
  onSelectProject: (project: Project) => void;
}

const ACCENT_CLASSES: Record<
  string,
  { iconBox: string; borderHover: string }
> = {
  indigo: {
    iconBox: "bg-indigo-500/10 border-indigo-500/25 text-indigo-400",
    borderHover: "hover:border-indigo-500/35",
  },
  sky: {
    iconBox: "bg-sky-500/10 border-sky-500/25 text-sky-400",
    borderHover: "hover:border-sky-500/35",
  },
  emerald: {
    iconBox: "bg-emerald-500/10 border-emerald-500/25 text-emerald-400",
    borderHover: "hover:border-emerald-500/35",
  },
  purple: {
    iconBox: "bg-purple-500/10 border-purple-500/25 text-purple-400",
    borderHover: "hover:border-purple-500/35",
  },
};

function PillarIcon({ id }: { id: string }) {
  if (id === "ai") return <Brain className="h-5 w-5" />;
  if (id === "frontend") return <Layers className="h-5 w-5" />;
  if (id === "mobile") return <Smartphone className="h-5 w-5" />;
  return <Server className="h-5 w-5" />;
}

function ProjectQuickLinkIcon({ kind }: { kind: ProjectLink["kind"] }) {
  if (kind === "apk") return <Download className="h-3.5 w-3.5" />;
  if (kind === "github") return <Github className="h-3.5 w-3.5" />;
  return <ExternalLink className="h-3.5 w-3.5" />;
}

export default function PortfolioUI({
  activeSectionIndex,
  scrollProgress,
  selectedProject,
  onCloseProject,
  onSelectProject,
}: PortfolioUIProps) {
  const [isMuted, setIsMuted] = useState(audioEngine.getMuteState());
  const [copiedEmail, setCopiedEmail] = useState(false);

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

  return (
    <div className="relative z-10 w-full text-white font-sans pointer-events-none">
      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-[2px] z-[60] bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 transition-[width] duration-150"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Global Header */}
      <header className="fixed top-0 left-0 w-full flex items-center justify-between px-5 sm:px-8 md:px-12 py-4 sm:py-5 z-50 pointer-events-auto backdrop-blur-md bg-[#050508]/60 border-b border-white/[0.06]">
        <button
          onClick={() => scrollToSection("about")}
          className="flex items-center gap-3 cursor-pointer text-left group"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-500/25 to-indigo-500/25 border border-white/15 flex items-center justify-center font-mono text-xs font-bold text-white group-hover:border-sky-400/50 transition-colors">
            AA
          </div>
          <div>
            <span className="text-sm font-display font-semibold tracking-tight text-white block leading-none">
              {PROFILE.name}
            </span>
            <span className="text-[10px] font-mono text-white/45 tracking-wider">
              @{PROFILE.handle}
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.18em] font-semibold text-white/55">
          {SECTIONS.map((sec, idx) => (
            <button
              key={sec.id}
              onClick={() => scrollToSection(sec.id)}
              className={`hover:text-white transition-colors duration-200 cursor-pointer relative py-1.5 ${
                activeSectionIndex === idx ? "text-white" : ""
              }`}
            >
              {sec.label}
              {activeSectionIndex === idx && (
                <motion.div
                  layoutId="activeNavUnderline"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-sky-400 rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Header Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-white/70 hover:text-white text-[11px] font-mono transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            <span>{PROFILE.handle}</span>
          </a>

          <button
            onClick={toggleMute}
            className="flex items-center gap-2 px-3 py-1.5 border border-white/10 hover:border-sky-400/40 rounded-full bg-white/[0.03] hover:bg-white/[0.08] text-white/65 hover:text-white transition-all duration-200 cursor-pointer text-[10px] font-mono tracking-wider font-semibold"
            title="Toggle Procedural Atmospheric Sound"
          >
            {isMuted ? (
              <>
                <VolumeX className="h-3.5 w-3.5 text-white/45" />
                <span className="hidden sm:inline">SOUND OFF</span>
              </>
            ) : (
              <>
                <div className="flex items-end gap-[1.5px] h-3.5 w-3">
                  <span className="w-[1.5px] bg-sky-400 rounded-full sound-bar-1" />
                  <span className="w-[1.5px] bg-sky-400 rounded-full sound-bar-2" />
                  <span className="w-[1.5px] bg-sky-400 rounded-full sound-bar-3" />
                  <span className="w-[1.5px] bg-sky-400 rounded-full sound-bar-4" />
                </div>
                <span className="hidden sm:inline text-sky-400">AMBIENT</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Floating Navigation Pill */}
      <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 md:hidden flex items-center gap-1 px-2 py-1.5 rounded-full border border-white/15 bg-[#0b0c14]/90 backdrop-blur-xl shadow-2xl pointer-events-auto">
        {SECTIONS.map((sec, idx) => (
          <button
            key={sec.id}
            onClick={() => scrollToSection(sec.id)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
              activeSectionIndex === idx
                ? "bg-sky-500/20 text-sky-300 border border-sky-400/30"
                : "text-white/60 hover:text-white"
            }`}
          >
            {sec.label}
          </button>
        ))}
      </nav>

      {/* Left-Side Vertical Section Dots (Desktop) */}
      <div className="fixed left-5 lg:left-8 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center space-y-5 pointer-events-auto">
        <div className="h-12 w-px bg-gradient-to-b from-transparent to-white/15" />
        {SECTIONS.map((sec, idx) => (
          <button
            key={sec.id}
            onClick={() => scrollToSection(sec.id)}
            aria-label={`Jump to ${sec.label}`}
            className="group relative flex items-center justify-center cursor-pointer"
          >
            <div
              className={`h-2 w-2 rounded-full border transition-all duration-300 ${
                activeSectionIndex === idx
                  ? "bg-sky-400 border-sky-400 scale-125 shadow-[0_0_10px_#38bdf8]"
                  : "bg-transparent border-white/30 group-hover:border-white group-hover:scale-110"
              }`}
            />
            <span className="absolute left-5 font-mono text-[10px] text-white/50 group-hover:text-white uppercase tracking-[0.16em] opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
              {sec.label}
            </span>
          </button>
        ))}
        <div className="h-12 w-px bg-gradient-to-t from-transparent to-white/15" />
      </div>

      <main className="w-full">
        {/* Section 0: HERO / ABOUT */}
        <section
          id="about"
          className="w-full min-h-screen flex items-center justify-center px-5 sm:px-8 md:px-16 lg:px-24 pt-28 pb-20"
        >
          <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 pointer-events-auto">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65 }}
                className="space-y-4"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/25 rounded-full text-[11px] font-mono tracking-wider text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{PROFILE.statusText}</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold tracking-tight text-white leading-[1.08]">
                  Building AI Systems,{" "}
                  <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    Mobile Apps
                  </span>{" "}
                  &amp; Interactive Web
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="text-white/70 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-xl"
              >
                I&apos;m <span className="text-white font-medium">{PROFILE.name}</span>, a developer in{" "}
                {PROFILE.location} engineering practical AI tools—from{" "}
                <span className="text-sky-300 font-normal">PillSync</span>, a 7-language handwritten
                prescription translator for Android, to local-first autonomous AI agents and 3D WebGL
                interfaces.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.2 }}
                className="flex flex-wrap gap-3 pt-2"
              >
                <button
                  onClick={() => scrollToSection("projects")}
                  className="px-5 py-3 bg-sky-500 hover:bg-sky-400 text-[#050508] rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-[0_6px_24px_rgba(56,189,248,0.28)] inline-flex items-center gap-2"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <a
                  href={PROFILE.pillsyncApkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-white/10 hover:bg-white/15 border border-white/15 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-200 inline-flex items-center gap-2 text-white"
                >
                  <Download className="h-3.5 w-3.5 text-sky-400" />
                  <span>PillSync APK</span>
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 border border-white/12 hover:bg-white/5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-200 inline-flex items-center gap-2 text-white/80 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              </motion.div>
            </div>

            {/* Developer Profile & Featured Release Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="lg:col-span-5 pointer-events-auto"
            >
              <div className="p-6 sm:p-7 rounded-3xl border border-white/12 bg-[#0b0c14]/75 backdrop-blur-xl space-y-5 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/45 block">
                      Developer Snapshot
                    </span>
                    <span className="text-base font-display font-semibold text-white">
                      {PROFILE.name}
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-sky-300 flex items-center gap-1.5">
                    <MapPin className="h-3 w-3" />
                    {PROFILE.location}
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex justify-between gap-4">
                    <span className="font-mono text-white/45 uppercase">Institution</span>
                    <span className="text-white/85 text-right">{PROFILE.institution}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="font-mono text-white/45 uppercase">Primary Focus</span>
                    <span className="text-white/85 text-right">AI Agents · Android · WebGL</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="font-mono text-white/45 uppercase">GitHub</span>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-400 hover:underline font-mono"
                    >
                      github.com/{PROFILE.handle}
                    </a>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-400/25 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-sky-300 font-semibold">
                      Featured Release · v1.6
                    </span>
                    <span className="text-[10px] font-mono text-white/50">Android APK</span>
                  </div>
                  <p className="text-xs text-white/75 leading-relaxed">
                    PillSync — Prescription OCR &amp; 7-language Indian medication assistant.
                  </p>
                  <div className="flex items-center gap-2 pt-1">
                    <a
                      href={PROFILE.pillsyncApkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-400 hover:bg-sky-300 text-[#050508] text-[11px] font-bold transition-colors"
                    >
                      <Download className="h-3 w-3" />
                      Download APK
                    </a>
                    <a
                      href="https://github.com/Arif13010/PillSync"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-[11px] font-medium transition-colors"
                    >
                      <Github className="h-3 w-3" />
                      Source
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 1: PROJECTS */}
        <section
          id="projects"
          className="w-full min-h-screen flex items-center justify-center px-5 sm:px-8 md:px-16 lg:px-24 py-24 relative bg-gradient-to-b from-transparent via-[#050508]/55 to-transparent"
        >
          <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6 pointer-events-auto">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-3"
              >
                <div className="inline-flex items-center px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono tracking-widest text-sky-400 uppercase">
                  Selected Work
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold tracking-tight text-white">
                  Shipped Projects &amp; <span className="text-sky-400">Experiments</span>
                </h2>
                <p className="text-white/60 text-sm font-light max-w-xl">
                  Select a card—or click any glowing 3D node on desktop—to zoom into the specs,
                  architecture notes, and direct downloads.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PROJECTS.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    onClick={() => onSelectProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    className="group p-5 rounded-2xl border border-white/10 hover:border-white/25 bg-[#0b0c14]/75 hover:bg-[#111320]/90 backdrop-blur-xl transition-all duration-200 cursor-pointer flex flex-col justify-between gap-4 text-left"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[10px] font-mono uppercase tracking-wider font-semibold"
                          style={{ color: project.color }}
                        >
                          {project.category}
                        </span>
                        <span className="text-[10px] font-mono text-white/40">{project.year}</span>
                      </div>

                      <div>
                        <h3 className="text-lg font-display font-semibold text-white group-hover:text-sky-300 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs text-white/60 mt-1 leading-relaxed line-clamp-2">
                          {project.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tech.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[10px] text-white/65"
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tech.length > 3 && (
                          <span className="px-2 py-0.5 rounded bg-white/5 font-mono text-[10px] text-white/45">
                            +{project.tech.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/8">
                      <div className="flex items-center gap-2">
                        {project.links?.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/8 hover:bg-white/15 text-[10px] font-mono text-white/85 transition-colors"
                          >
                            <ProjectQuickLinkIcon kind={link.kind} />
                            <span>{link.kind === "apk" ? "APK" : link.kind === "github" ? "Code" : "Live"}</span>
                          </a>
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-white/50 group-hover:text-white transition-colors ml-auto">
                        <span>Details</span>
                        <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right space left open for interactive 3D orbital nodes */}
            <div className="hidden lg:block lg:col-span-5 h-[420px]" />
          </div>
        </section>

        {/* Section 2: ENGINEERING STACK */}
        <section
          id="tech"
          className="w-full min-h-screen flex items-center justify-center px-5 sm:px-8 md:px-16 lg:px-24 py-24"
        >
          <div className="w-full max-w-6xl space-y-10">
            <div className="max-w-2xl space-y-3 pointer-events-auto">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-3"
              >
                <div className="inline-flex items-center px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono tracking-widest text-emerald-400 uppercase">
                  Engineering Stack
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold tracking-tight text-white">
                  Tools &amp; <span className="text-emerald-400">Capabilities</span>
                </h2>
                <p className="text-white/60 text-sm font-light max-w-lg">
                  From OCR &amp; multi-agent Python systems to Capacitor Android builds and GPU-accelerated
                  React interfaces.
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
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className={`p-6 rounded-2xl bg-[#0b0c14]/75 backdrop-blur-xl border border-white/10 ${styles.borderHover} transition-all duration-200 flex flex-col justify-between gap-6`}
                  >
                    <div className="space-y-4">
                      <div
                        className={`h-10 w-10 rounded-xl border flex items-center justify-center ${styles.iconBox}`}
                      >
                        <PillarIcon id={pillar.id} />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-base font-semibold font-display text-white">
                          {pillar.title}
                        </h3>
                        <p className="text-white/60 text-xs font-light leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {pillar.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-white/5 border border-white/10 rounded font-mono text-[10px] text-white/70"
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

        {/* Section 3: CONTACT */}
        <section
          id="contact"
          className="w-full min-h-screen flex flex-col justify-between px-5 sm:px-8 md:px-16 lg:px-24 pt-24 pb-24 md:pb-12 relative bg-gradient-to-t from-[#050508] via-transparent to-transparent"
        >
          <div className="hidden sm:block" />

          <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto">
            <div className="lg:col-span-8 space-y-6 pointer-events-auto">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-4"
              >
                <div className="inline-flex items-center px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono tracking-widest text-indigo-400 uppercase">
                  Contact
                </div>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold tracking-tight text-white leading-[1.08]">
                  Let&apos;s build something{" "}
                  <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                    useful together.
                  </span>
                </h2>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-white/65 text-sm sm:text-base font-light max-w-xl leading-relaxed"
              >
                Reach out for software engineering roles, AI product builds, Android app collaborations,
                or open-source work.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-wrap gap-3 pt-2"
              >
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="px-6 py-3 bg-white text-[#050508] hover:bg-white/90 rounded-full text-xs uppercase font-bold tracking-wider transition-all duration-200 inline-flex items-center gap-2 shadow-xl"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Me</span>
                </a>

                <button
                  onClick={handleCopyEmail}
                  className="px-5 py-3 bg-white/8 border border-white/15 hover:bg-white/15 rounded-full text-xs font-mono font-semibold transition-all duration-200 cursor-pointer inline-flex items-center gap-2 text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied {PROFILE.email}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-white/65" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-white/5 border border-white/12 hover:bg-white/12 rounded-full text-xs uppercase font-semibold tracking-wider transition-all duration-200 inline-flex items-center gap-2 text-white"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub @{PROFILE.handle}</span>
                </a>
              </motion.div>
            </div>
          </div>

          <footer className="w-full max-w-6xl mx-auto pt-10 mt-12 flex flex-col md:flex-row items-center justify-between border-t border-white/10 font-mono text-[11px] text-white/45 gap-6 pointer-events-auto">
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 text-center sm:text-left">
              <div>
                <p className="uppercase tracking-widest text-[10px] text-white/30 mb-0.5">Location</p>
                <p className="text-white/75">{PROFILE.location}</p>
              </div>
              <div>
                <p className="uppercase tracking-widest text-[10px] text-white/30 mb-0.5">Academic</p>
                <a
                  href={`mailto:${PROFILE.academicEmail}`}
                  className="text-white/75 hover:text-sky-300 transition-colors"
                >
                  {PROFILE.academicEmail}
                </a>
              </div>
              <div>
                <p className="uppercase tracking-widest text-[10px] text-white/30 mb-0.5">Status</p>
                <p className="text-emerald-400 flex items-center justify-center sm:justify-start gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                  Available for opportunities
                </p>
              </div>
            </div>

            <div className="text-white/50 text-center md:text-right">
              © 2026 {PROFILE.name} · @{PROFILE.handle}
            </div>
          </footer>
        </section>
      </main>

      <ProjectModal project={selectedProject} onClose={onCloseProject} />
    </div>
  );
}
