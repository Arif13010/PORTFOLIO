import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Mail,
  Moon,
  Sun,
} from "lucide-react";
import { Project } from "../types";
import {
  MILESTONES,
  PROFILE,
  PROJECTS,
  SECTIONS,
  SKILL_PILLARS,
} from "../data";
import ProjectModal from "./ProjectModal";
import ResumeModal from "./ResumeModal";
import ProjectMediaFrame from "./ProjectMediaFrame";
import ShippedSystemsShowcase from "./ShippedSystemsShowcase";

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

const EASE = [0.22, 1, 0.36, 1] as const;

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
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [heroProjectId, setHeroProjectId] = useState<string>(PROJECTS[0].id);

  const isLight = theme === "light";

  // Technical Graphite & Paper neutral ramp + Cobalt accent
  const rule = isLight ? "border-[#171717]/10" : "border-[#EDEDED]/10";
  const divideRule = isLight ? "divide-[#171717]/10" : "divide-[#EDEDED]/10";
  const secondary = isLight ? "text-[#525252]" : "text-[#A1A1A6]";
  const muted = isLight ? "text-[#737373]" : "text-[#85858B]";
  const accentText = isLight ? "text-[#2563EB]" : "text-[#60A5FA]";
  const accentBg = isLight ? "bg-[#2563EB]" : "bg-[#3B82F6]";
  const cardBg = isLight
    ? "bg-[#FFFFFF] shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
    : "bg-[#19191B]";
  const heroWindowBg = isLight
    ? "bg-[#FFFFFF] shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
    : "bg-[#19191B] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]";
  const raisedBg = isLight ? "bg-[#F4F4F5]" : "bg-[#232325]";
  const pageBg = isLight ? "bg-[#FAFAFA]" : "bg-[#141415]";
  const headerBg = isLight
    ? "bg-[#FAFAFA]/90 border-[#171717]/10 backdrop-blur-md"
    : "bg-[#141415]/90 border-[#EDEDED]/10 backdrop-blur-md";
  const primaryBtn = isLight
    ? "bg-[#171717] hover:bg-[#2E2E2E] text-[#FFFFFF]"
    : "bg-[#EDEDED] hover:bg-[#FFFFFF] text-[#141415] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]";

  const heroProject =
    PROJECTS.find((p) => p.id === heroProjectId) || PROJECTS[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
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
    <div
      className={`relative z-10 w-full max-w-full overflow-x-clip font-sans ${
        isLight ? "text-[#171717]" : "text-[#EDEDED]"
      }`}
    >
      {/* Skip to main content */}
      <a
        href="#main-content"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#2563EB] focus:text-[#FFFFFF] focus:text-xs focus:font-medium"
      >
        Skip to content
      </a>

      {/* Top Scroll Progress Rule */}
      <div
        className="no-print fixed top-0 left-0 w-full h-[2px] z-[60]"
        aria-hidden="true"
      >
        <div
          className={`h-full transition-[width] duration-100 ${accentBg}`}
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Global Header */}
      <header
        className={`no-print fixed top-0 left-0 w-full z-50 border-b transition-colors duration-200 ${headerBg}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            aria-label="Scroll to top of page"
            className="flex items-center gap-2.5 cursor-pointer text-left min-w-0"
          >
            <span
              aria-hidden="true"
              className={`inline-block w-2 h-2 rounded-xs shrink-0 ${accentBg}`}
            />
            <span className="text-sm font-semibold tracking-[-0.01em] whitespace-nowrap truncate">
              {PROFILE.name}
            </span>
          </button>

          {/* Desktop Index Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm"
          >
            {SECTIONS.map((sec, idx) => {
              const active = activeSectionIndex === idx;
              return (
                <button
                  type="button"
                  key={sec.id}
                  onClick={() => scrollToSection(sec.id)}
                  className={`relative py-1.5 cursor-pointer transition-colors ${
                    active
                      ? "font-medium"
                      : `${secondary} hover:text-current`
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        active ? accentText : muted
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span>{sec.label}</span>
                  </span>
                  {active && (
                    <motion.div
                      layoutId={
                        prefersReducedMotion ? undefined : "navIndexRule"
                      }
                      className={`absolute bottom-0 left-0 w-full h-[2px] rounded-full ${accentBg}`}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.2, ease: EASE }
                      }
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Utility Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                isLight ? "Switch to dark theme" : "Switch to light theme"
              }
              aria-pressed={!isLight}
              className={`inline-flex items-center gap-1.5 px-3 h-9 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${rule} ${
                isLight ? "hover:bg-[#F4F4F5]" : "hover:bg-[#232325]"
              }`}
            >
              {isLight ? (
                <Moon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{isLight ? "Dark" : "Light"}</span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              aria-label="Open printable resume"
              className={`inline-flex items-center gap-1.5 px-3.5 h-9 rounded-lg text-xs font-medium transition-colors cursor-pointer ${primaryBtn}`}
            >
              <FileText
                className="h-4 w-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>Resume</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Bottom Nav */}
      <nav
        aria-label="Mobile section navigation"
        className={`no-print fixed bottom-0 left-0 w-full z-50 lg:hidden flex items-center justify-around border-t py-2 px-1 ${headerBg}`}
      >
        {SECTIONS.map((sec, idx) => (
          <button
            type="button"
            key={sec.id}
            onClick={() => scrollToSection(sec.id)}
            className={`px-2 py-1 text-xs cursor-pointer transition-colors ${
              activeSectionIndex === idx
                ? `font-semibold ${accentText}`
                : secondary
            }`}
          >
            {sec.label}
          </button>
        ))}
      </nav>

      <main
        id="main-content"
        tabIndex={-1}
        className="no-print w-full max-w-full overflow-x-clip outline-none"
      >
        {/* SECTION 01: PRODUCT-LED HERO SPLIT */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="w-full pt-24 pb-16 sm:pt-28 sm:pb-24 px-4 sm:px-8 lg:px-12"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.35,
              ease: EASE,
            }}
            className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
          >
            {/* Left 5-col: Intro, Copy & Primary Actions */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <span className="inline-flex items-center gap-2 font-medium">
                  <span
                    className={`h-2 w-2 rounded-full shrink-0 ${accentBg}`}
                    aria-hidden="true"
                  />
                  <span>{PROFILE.statusText}</span>
                </span>
                <span className={muted}>·</span>
                <span className={`font-mono ${muted}`}>{PROFILE.location}</span>
              </div>

              <div className="space-y-4">
                <h1
                  id="about-heading"
                  className="text-[clamp(2rem,3.8vw,3.25rem)] font-semibold tracking-[-0.03em] leading-[1.08]"
                >
                  Full-stack web apps and offline Android tools, built in
                  TypeScript
                </h1>

                <p className={`text-sm sm:text-base leading-relaxed max-w-lg ${secondary}`}>
                  I&apos;m{" "}
                  <span
                    className={`font-medium ${
                      isLight ? "text-[#171717]" : "text-[#EDEDED]"
                    }`}
                  >
                    {PROFILE.name}
                  </span>
                  , a B.E. Computer Science student in Hyderabad. Recent
                  releases:{" "}
                  <a
                    href="https://rigforge-ai.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`underline underline-offset-4 hover:opacity-80 transition-opacity ${
                      isLight
                        ? "decoration-[#2563EB]/50 text-[#171717]"
                        : "decoration-[#60A5FA]/50 text-[#EDEDED]"
                    }`}
                  >
                    RigForge AI
                  </a>{" "}
                  and{" "}
                  <a
                    href={PROFILE.pillsyncApkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`whitespace-nowrap underline underline-offset-4 hover:opacity-80 transition-opacity ${
                      isLight
                        ? "decoration-[#2563EB]/50 text-[#171717]"
                        : "decoration-[#60A5FA]/50 text-[#EDEDED]"
                    }`}
                  >
                    PillSync v1.6
                  </a>
                  .
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection("projects")}
                  className={`inline-flex items-center justify-center h-11 px-5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${primaryBtn}`}
                >
                  View selected work
                </button>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 h-11 px-4 rounded-lg border text-sm font-medium transition-colors ${rule} ${
                    isLight ? "hover:bg-[#F4F4F5]" : "hover:bg-[#232325]"
                  }`}
                >
                  <Github
                    className="h-4 w-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>@{PROFILE.handle}</span>
                </a>
              </div>

              {/* Compact Spec Baseline */}
              <div
                className={`pt-5 border-t ${rule} grid grid-cols-3 gap-4 text-xs`}
              >
                <div>
                  <span className={`font-mono block ${muted}`}>Degree</span>
                  <span className="font-medium mt-0.5 block tabular-nums">
                    B.E. CSE · &apos;28
                  </span>
                </div>
                <div>
                  <span className={`font-mono block ${muted}`}>Campus</span>
                  <span className="font-medium mt-0.5 block">
                    MCET Hyderabad
                  </span>
                </div>
                <div>
                  <span className={`font-mono block ${muted}`}>Releases</span>
                  <span className="font-medium mt-0.5 block tabular-nums">
                    {PROJECTS.length} public apps
                  </span>
                </div>
              </div>
            </div>

            {/* Right 7-col: Interactive Live Product Window */}
            <div className="lg:col-span-7">
              <div
                className={`rounded-2xl border overflow-hidden ${rule} ${heroWindowBg}`}
              >
                {/* Window Bar with Project Switcher */}
                <div
                  className={`px-4 py-3 border-b ${rule} flex flex-wrap items-center justify-between gap-3`}
                >
                  <div
                    className={`inline-flex p-1 rounded-lg border ${rule} ${raisedBg}`}
                    role="tablist"
                    aria-label="Featured live release preview"
                  >
                    {PROJECTS.map((proj) => {
                      const active = proj.id === heroProject.id;
                      return (
                        <button
                          key={proj.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setHeroProjectId(proj.id)}
                          className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? isLight
                                ? "bg-[#FFFFFF] text-[#171717] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                                : "bg-[#141415] text-[#EDEDED]"
                              : `${muted} hover:text-current`
                          }`}
                        >
                          {proj.title}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(heroProject)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${rule} ${
                      isLight ? "hover:bg-[#F4F4F5]" : "hover:bg-[#232325]"
                    }`}
                  >
                    <span>Case study</span>
                    <ArrowUpRight
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {/* Live Product Frame */}
                <div className="p-3 sm:p-4">
                  <ProjectMediaFrame project={heroProject} isLight={isLight} />
                </div>

                {/* Product Metadata Footer */}
                <div
                  className={`px-4 py-2.5 border-t ${rule} ${pageBg} flex flex-wrap items-center justify-between gap-2 text-xs`}
                >
                  <span className={`font-mono tabular-nums ${muted}`}>
                    {heroProject.impactBadge} · {heroProject.category}
                  </span>
                  {heroProject.links && heroProject.links[0] && (
                    <a
                      href={heroProject.links[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 font-mono font-medium hover:underline ${accentText}`}
                    >
                      <span>{heroProject.links[0].label}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SECTION 02: SELECTED WORK */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className={`w-full py-16 sm:py-24 px-4 sm:px-8 lg:px-12 border-t ${rule}`}
        >
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className={`font-mono text-xs font-medium block ${accentText}`}>
                  02 / Selected work
                </span>
                <h2
                  id="projects-heading"
                  className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12]"
                >
                  Shipped systems
                </h2>
              </div>

              <span className={`font-mono text-xs tabular-nums ${muted}`}>
                {PROJECTS.length} public releases · 5 system views
              </span>
            </div>

            <ShippedSystemsShowcase
              projects={PROJECTS}
              isLight={isLight}
              prefersReducedMotion={prefersReducedMotion}
              onInspectProject={onSelectProject}
            />
          </div>
        </section>

        {/* SECTION 03: CAPABILITIES (2x2 GRID) */}
        <section
          id="tech"
          aria-labelledby="tech-heading"
          className={`w-full py-16 sm:py-24 px-4 sm:px-8 lg:px-12 border-t ${rule}`}
        >
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className={`font-mono text-xs font-medium block ${accentText}`}>
                  03 / Capabilities
                </span>
                <h2
                  id="tech-heading"
                  className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12]"
                >
                  Engineering stack
                </h2>
              </div>
              <p className={`text-sm max-w-md ${secondary}`}>
                Every runtime, validation rule, and packaging target listed here
                comes directly from shipped codebases on GitHub.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SKILL_PILLARS.map((pillar, idx) => {
                const cleanTitle = pillar.title.replace(/^\d+\s*\/\s*/, "");
                return (
                  <div
                    key={pillar.id}
                    className={`rounded-2xl border p-6 space-y-4 ${rule} ${cardBg}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-base sm:text-lg font-semibold tracking-[-0.01em]">
                        {cleanTitle}
                      </h3>
                      <span
                        className={`font-mono text-xs tabular-nums ${accentText}`}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <p className={`text-sm leading-relaxed ${secondary}`}>
                      {pillar.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {pillar.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2.5 py-1 rounded-md border font-mono text-xs ${rule} ${raisedBg} ${secondary}`}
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

        {/* SECTION 04: CHRONOLOGICAL TIMELINE */}
        <section
          id="milestones"
          aria-labelledby="milestones-heading"
          className={`w-full py-16 sm:py-24 px-4 sm:px-8 lg:px-12 border-t ${rule}`}
        >
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="space-y-1.5">
              <span className={`font-mono text-xs font-medium block ${accentText}`}>
                04 / Timeline
              </span>
              <h2
                id="milestones-heading"
                className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12]"
              >
                Education &amp; releases
              </h2>
            </div>

            <div
              className={`rounded-2xl border overflow-hidden divide-y ${rule} ${divideRule} ${cardBg}`}
            >
              {MILESTONES.map((item) => (
                <div
                  key={item.id}
                  className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                >
                  <div className="md:col-span-3 space-y-1">
                    <span
                      className={`font-mono text-xs font-medium tabular-nums block ${accentText}`}
                    >
                      {item.period}
                    </span>
                    <span className={`font-mono text-xs block ${muted}`}>
                      {item.type}
                    </span>
                  </div>

                  <div className="md:col-span-6 space-y-1.5">
                    <h3 className="text-base sm:text-lg font-semibold tracking-[-0.01em]">
                      {item.roleOrTitle}
                    </h3>
                    <p className={`font-mono text-xs ${secondary}`}>
                      {item.organization}
                    </p>
                    <p className={`text-sm leading-relaxed pt-1 ${muted}`}>
                      {item.summary}
                    </p>
                  </div>

                  <div className="md:col-span-3 flex flex-wrap md:justify-end gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-1 rounded-md border font-mono text-xs ${rule} ${raisedBg} ${secondary}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 05: CONTACT & FOOTER */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className={`w-full pt-16 pb-24 lg:pb-12 px-4 sm:px-8 lg:px-12 border-t ${rule}`}
        >
          <div className="max-w-7xl mx-auto space-y-12">
            <div
              className={`rounded-2xl border p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${rule} ${cardBg}`}
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-1.5">
                  <span
                    className={`font-mono text-xs font-medium block ${accentText}`}
                  >
                    05 / Contact
                  </span>
                  <h2
                    id="contact-heading"
                    className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12]"
                  >
                    Get in touch
                  </h2>
                </div>

                <p className={`text-sm sm:text-base max-w-xl leading-relaxed ${secondary}`}>
                  Available for software engineering internships, full-stack
                  TypeScript work, and Android or React collaborations.
                </p>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className={`inline-flex items-center gap-2 h-11 px-5 rounded-lg text-sm font-medium transition-colors ${primaryBtn}`}
                  >
                    <Mail
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>Send email</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={`Copy email address ${PROFILE.email}`}
                    className={`inline-flex items-center gap-2 max-w-full min-w-0 h-11 px-4 rounded-lg border font-mono text-xs transition-colors cursor-pointer ${rule} ${
                      isLight ? "hover:bg-[#F4F4F5]" : "hover:bg-[#232325]"
                    }`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check
                          className={`h-4 w-4 shrink-0 ${accentText}`}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span className={`truncate ${accentText}`}>
                          Copied {PROFILE.email}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy
                          className="h-4 w-4 shrink-0"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span className="truncate">{PROFILE.email}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onOpenResume}
                    className={`inline-flex items-center gap-2 h-11 px-4 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${rule} ${
                      isLight ? "hover:bg-[#F4F4F5]" : "hover:bg-[#232325]"
                    }`}
                  >
                    <FileText
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span>Resume PDF</span>
                  </button>
                </div>
              </div>

              {/* Direct Artifact & Profile Links */}
              <div
                className={`lg:col-span-5 rounded-xl border overflow-hidden divide-y min-w-0 ${rule} ${divideRule} ${pageBg}`}
              >
                <a
                  href={`mailto:${PROFILE.email}`}
                  className={`p-4 flex items-center justify-between gap-2 text-xs font-mono transition-colors ${
                    isLight ? "hover:bg-[#F4F4F5]" : "hover:bg-[#232325]"
                  }`}
                >
                  <span className="truncate">01 / {PROFILE.email}</span>
                  <Mail
                    className={`h-4 w-4 shrink-0 ${muted}`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="https://rigforge-ai.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 flex items-center justify-between gap-2 text-xs font-mono transition-colors ${
                    isLight ? "hover:bg-[#F4F4F5]" : "hover:bg-[#232325]"
                  }`}
                >
                  <span>02 / RigForge AI Live</span>
                  <ArrowUpRight
                    className={`h-4 w-4 shrink-0 ${muted}`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={PROFILE.pillsyncApkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 flex items-center justify-between gap-2 text-xs font-mono transition-colors ${
                    isLight ? "hover:bg-[#F4F4F5]" : "hover:bg-[#232325]"
                  }`}
                >
                  <span>03 / PillSync v1.6 APK</span>
                  <Download
                    className={`h-4 w-4 shrink-0 ${muted}`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 flex items-center justify-between gap-2 text-xs font-mono transition-colors ${
                    isLight ? "hover:bg-[#F4F4F5]" : "hover:bg-[#232325]"
                  }`}
                >
                  <span>04 / github.com/{PROFILE.handle}</span>
                  <Github
                    className={`h-4 w-4 shrink-0 ${muted}`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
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
