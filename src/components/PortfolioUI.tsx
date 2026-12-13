import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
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
import HelioHero from "./HelioHero";
import PortfolioBackground from "./PortfolioBackground";
import AnimatedCursor from "./AnimatedCursor";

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

interface SectionHeaderProps {
  id: string;
  title: string;
  indexLabel?: string;
  mutedClass: string;
  prefersReducedMotion: boolean;
  large?: boolean;
}

function SectionHeader({
  id,
  title,
  indexLabel,
  mutedClass,
  prefersReducedMotion,
  large = false,
}: SectionHeaderProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef, { once: true, amount: 0.1 });
  const shown = prefersReducedMotion || inView;

  return (
    <div ref={rowRef} className="flex items-baseline justify-between gap-4">
      <div className="overflow-hidden">
        <motion.h2
          id={id}
          initial={prefersReducedMotion ? false : { y: "100%", opacity: 0 }}
          animate={shown ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={
            large
              ? "text-3xl sm:text-4xl font-medium tracking-[-0.025em]"
              : "text-2xl sm:text-3xl font-medium tracking-[-0.02em]"
          }
        >
          {title}
          <span className="text-[#FF4D1F]">.</span>
        </motion.h2>
      </div>

      {indexLabel && (
        <div className="flex items-center gap-2 shrink-0">
          <motion.svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { rotate: 0 }}
            animate={shown ? { rotate: 180 } : { rotate: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={mutedClass}
          >
            <path d="M6 0V12M0 6H12" stroke="currentColor" strokeWidth="1.2" />
          </motion.svg>
          <span className={`font-mono text-xs ${mutedClass}`}>{indexLabel}</span>
        </div>
      )}
    </div>
  );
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
  const [copiedEmail, setCopiedEmail] = useState(false);
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const isLight = theme === "light";

  // Calm Obsidian (#09090B) & Paper (#FAFAFA) ramp + subtle Vermilion (#FF4D1F) dot accent
  const rule = isLight ? "border-[#18181B]/10" : "border-[#F4F4F5]/10";
  const divideRule = isLight ? "divide-[#18181B]/10" : "divide-[#F4F4F5]/10";
  const secondary = isLight ? "text-[#52525B]" : "text-[#A1A1AA]";
  const muted = isLight ? "text-[#71717A]" : "text-[#71717A]";
  const accentText = isLight ? "text-[#C9340E]" : "text-[#FF4D1F]";
  const cardBg = isLight ? "bg-[#FFFFFF]" : "bg-[#111114]";
  const navBarBg = isLight
    ? "bg-[#FFFFFF]/80 border-[#18181B]/10"
    : "bg-[#111114]/80 border-[#F4F4F5]/10";
  const primaryBtn = isLight
    ? "bg-[#18181B] hover:bg-[#27272A] text-[#FAFAFA]"
    : "bg-[#F4F4F5] hover:bg-[#FFFFFF] text-[#09090B]";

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
        isLight ? "text-[#18181B]" : "text-[#F4F4F5]"
      }`}
    >
      <PortfolioBackground
        isLight={isLight}
        scrollProgress={scrollProgress}
        prefersReducedMotion={prefersReducedMotion}
      />
      <AnimatedCursor prefersReducedMotion={prefersReducedMotion} />
      {/* Skip to main content */}
      <a
        href="#main-content"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#FF4D1F] focus:text-[#09090B] focus:text-xs focus:font-medium"
      >
        Skip to content
      </a>

      {/* Minimal Top Scroll Rule */}
      <div
        className="no-print fixed top-0 left-0 w-full h-[1px] z-[60]"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#FF4D1F] transition-[width] duration-100"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Minimal Floating Navbar */}
      <header className="no-print fixed top-4 left-0 w-full z-50 px-6 sm:px-10 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-5xl mx-auto h-12 px-4 rounded-full border backdrop-blur-md flex items-center justify-between gap-4 ${navBarBg}`}
        >
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            aria-label="Scroll to top of page"
            className="text-sm font-medium tracking-[-0.01em] cursor-pointer whitespace-nowrap"
          >
            Arif<span className="text-[#FF4D1F]">.</span>
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6"
          >
            {SECTIONS.map((sec, idx) => {
              const active = activeSectionIndex === idx;
              return (
                <button
                  type="button"
                  key={sec.id}
                  onClick={() => scrollToSection(sec.id)}
                  aria-current={active ? "page" : undefined}
                  className={`text-xs transition-colors cursor-pointer ${
                    active ? "font-medium text-current" : `${muted} hover:text-current`
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                isLight ? "Switch to dark theme" : "Switch to light theme"
              }
              aria-pressed={!isLight}
              className={`inline-flex items-center justify-center w-8 h-8 rounded-full transition-colors cursor-pointer ${muted} hover:text-current`}
            >
              {isLight ? (
                <Moon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              aria-label="Open printable resume"
              className={`inline-flex items-center px-3.5 h-8 rounded-full text-xs font-medium transition-colors cursor-pointer ${primaryBtn}`}
            >
              Resume
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Nav */}
      <nav
        aria-label="Mobile section navigation"
        className={`no-print fixed bottom-0 left-0 w-full z-50 md:hidden flex items-center justify-around border-t py-2.5 px-2 backdrop-blur-md ${
          isLight
            ? "bg-[#FAFAFA]/90 border-[#18181B]/10"
            : "bg-[#09090B]/90 border-[#F4F4F5]/10"
        }`}
      >
        {SECTIONS.map((sec, idx) => (
          <button
            type="button"
            key={sec.id}
            onClick={() => scrollToSection(sec.id)}
            className={`px-2 py-1 text-xs cursor-pointer transition-colors ${
              activeSectionIndex === idx ? `font-medium ${accentText}` : muted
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
        {/* SECTION 01: HERO */}
        <HelioHero
          theme={theme}
          onOpenResume={onOpenResume}
          onScrollToSection={scrollToSection}
        />

        {/* SECTION 02: SELECTED WORK */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className={`w-full py-20 sm:py-28 px-6 sm:px-10 border-t ${rule}`}
        >
          <div className="max-w-5xl mx-auto space-y-10">
            <SectionHeader
              id="projects-heading"
              title="Selected work"
              indexLabel="02"
              mutedClass={muted}
              prefersReducedMotion={prefersReducedMotion}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {PROJECTS.map((project) => {
                const liveOrApk = project.links.find(
                  (l) => l.kind === "live" || l.kind === "apk"
                );
                const githubLink = project.links.find((l) => l.kind === "github");

                return (
                  <article
                    key={project.id}
                    className={`rounded-2xl border overflow-hidden flex flex-col justify-between ${rule} ${cardBg}`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Inspect ${project.title} case study`}
                      className={`aspect-[16/10] w-full border-b overflow-hidden block cursor-pointer group ${rule} ${
                        isLight ? "bg-[#F4F4F5]" : "bg-[#18181B]"
                      }`}
                    >
                      <img
                        src={project.image || "/projects/rigforge-ai.png"}
                        alt={project.imageAlt || project.title}
                        width={1600}
                        height={1000}
                        loading="lazy"
                        className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.02] ${
                          project.id === "pillsync"
                            ? "object-contain p-3"
                            : "object-cover object-top"
                        }`}
                      />
                    </button>

                    <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-lg font-medium">{project.title}</h3>
                          <span className={`font-mono text-xs tabular-nums ${muted}`}>
                            {project.year}
                          </span>
                        </div>
                        <p className={`text-sm leading-relaxed ${secondary}`}>
                          {project.plainSummary}
                        </p>
                      </div>

                      <div className={`pt-4 border-t flex items-center justify-between gap-3 text-xs ${rule}`}>
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-1 font-medium hover:opacity-75 transition-opacity cursor-pointer"
                        >
                          <span>Case study</span>
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                        </button>

                        <div className={`flex items-center gap-4 ${secondary}`}>
                          {liveOrApk && (
                            <a
                              href={liveOrApk.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 hover:text-current transition-colors"
                            >
                              {liveOrApk.kind === "apk" ? (
                                <Download className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                              ) : (
                                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                              )}
                              <span>
                                {liveOrApk.kind === "apk" ? "APK v1.7" : "Live"}
                              </span>
                            </a>
                          )}
                          {githubLink && (
                            <a
                              href={githubLink.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 hover:text-current transition-colors"
                            >
                              <Github className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                              <span>Source</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 03: CAPABILITIES */}
        <section
          id="tech"
          aria-labelledby="tech-heading"
          className={`w-full py-20 sm:py-28 px-6 sm:px-10 border-t ${rule}`}
        >
          <div className="max-w-5xl mx-auto space-y-10">
            <SectionHeader
              id="tech-heading"
              title="Stack"
              indexLabel="03"
              mutedClass={muted}
              prefersReducedMotion={prefersReducedMotion}
            />

            <div className={`border-y divide-y ${rule} ${divideRule}`}>
              {SKILL_PILLARS.map((pillar) => {
                const cleanTitle = pillar.title.replace(/^\d+\s*\/\s*/, "");
                return (
                  <div
                    key={pillar.id}
                    className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                  >
                    <h3 className="md:col-span-5 text-sm sm:text-base font-medium">
                      {cleanTitle}
                    </h3>
                    <p className={`md:col-span-7 font-mono text-xs sm:text-sm ${secondary}`}>
                      {pillar.tags.join(" · ")}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 04: TIMELINE */}
        <section
          id="milestones"
          aria-labelledby="milestones-heading"
          className={`w-full py-20 sm:py-28 px-6 sm:px-10 border-t ${rule}`}
        >
          <div className="max-w-5xl mx-auto space-y-10">
            <SectionHeader
              id="milestones-heading"
              title="Timeline"
              indexLabel="04"
              mutedClass={muted}
              prefersReducedMotion={prefersReducedMotion}
            />

            <div className={`border-y divide-y ${rule} ${divideRule}`}>
              {MILESTONES.map((item) => (
                <div
                  key={item.id}
                  className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
                >
                  <span className={`md:col-span-3 font-mono text-xs tabular-nums ${muted}`}>
                    {item.period}
                  </span>
                  <div className="md:col-span-6 space-y-0.5">
                    <h3 className="text-sm sm:text-base font-medium">
                      {item.roleOrTitle}
                    </h3>
                    <p className={`text-xs ${secondary}`}>{item.organization}</p>
                  </div>
                  <span className={`md:col-span-3 md:text-right font-mono text-xs ${muted}`}>
                    {item.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 05: CONTACT & MINIMAL FOOTER */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className={`w-full pt-20 sm:pt-28 pb-24 md:pb-16 px-6 sm:px-10 border-t ${rule}`}
        >
          <div className="max-w-5xl mx-auto space-y-20">
            <div className="space-y-6 max-w-xl">
              <SectionHeader
                id="contact-heading"
                title="Let's talk"
                mutedClass={muted}
                prefersReducedMotion={prefersReducedMotion}
                large
              />

              <p className={`text-sm sm:text-base leading-relaxed ${secondary}`}>
                Open to software engineering internships, full-stack TypeScript
                roles, and Android or React collaborations.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className={`group inline-flex items-center gap-2 h-10 px-5 rounded-full text-xs sm:text-sm font-medium transition-colors ${primaryBtn}`}
                >
                  <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span className="relative inline-block overflow-hidden h-5 leading-5">
                    <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                      Send email
                    </span>
                    <span
                      aria-hidden="true"
                      className="block transition-transform duration-300 ease-out group-hover:-translate-y-full"
                    >
                      Send email
                    </span>
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`Copy email address ${PROFILE.email}`}
                  className={`inline-flex items-center gap-2 h-10 px-4 rounded-full border font-mono text-xs transition-colors cursor-pointer ${rule} ${secondary} hover:text-current`}
                >
                  {copiedEmail ? (
                    <>
                      <Check className={`h-3.5 w-3.5 ${accentText}`} strokeWidth={1.5} aria-hidden="true" />
                      <span className={accentText}>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <footer
              className={`pt-8 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs ${rule} ${muted}`}
            >
              <div>© 2026 {PROFILE.name}</div>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-current transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="https://rigforge-ai.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-current transition-colors"
                >
                  RigForge AI
                </a>
                <a
                  href={PROFILE.pillsyncApkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-current transition-colors"
                >
                  PillSync APK
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="hover:text-current transition-colors cursor-pointer"
                >
                  Resume
                </button>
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
