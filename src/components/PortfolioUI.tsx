import { FormEvent, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import {
  ArrowRight,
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
            ease: [0.16, 1, 0.3, 1],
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
              ease: [0.16, 1, 0.3, 1],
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
  const [contactStatus, setContactStatus] = useState("");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    topic: "SWE / Full-Stack Internship",
    message: "",
  });
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const isLight = theme === "light";

  // Calm Obsidian (#09090B) & Paper (#FAFAFA) ramp + WCAG AA Vermilion accent
  const rule = isLight ? "border-[#18181B]/12" : "border-[#F4F4F5]/12";
  const divideRule = isLight ? "divide-[#18181B]/12" : "divide-[#F4F4F5]/12";
  const secondary = isLight ? "text-[#52525B]" : "text-[#B4B4BC]";
  const muted = isLight ? "text-[#595962]" : "text-[#9E9EA8]";
  const accentText = isLight ? "text-[#C9340E]" : "text-[#FF4D1F]";
  const cardBg = isLight ? "bg-[#FFFFFF]" : "bg-[#111114]";
  const inputBg = isLight
    ? "bg-[#FAFAFA] text-[#18181B] placeholder:text-[#595962]/70"
    : "bg-[#09090B] text-[#F4F4F5] placeholder:text-[#9E9EA8]/65";
  const navBarBg = isLight
    ? "bg-[#FFFFFF]/85 border-[#18181B]/12"
    : "bg-[#111114]/85 border-[#F4F4F5]/12";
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

  const buildEmailDraft = () => {
    const name = formState.name.trim() || "Hiring Team";
    const senderEmail = formState.email.trim();
    const company = formState.company.trim();
    const topic = formState.topic;
    const message = formState.message.trim();

    const subject = `${topic} — ${name}${company ? ` (${company})` : ""}`;
    const bodyLines = [
      `Hi Syed Aafaq Arif,`,
      "",
      message || "I would like to connect regarding an opportunity or project.",
      "",
      "—",
      `Name: ${name}`,
      ...(company ? [`Team / Organization: ${company}`] : []),
      ...(senderEmail ? [`Reply-to: ${senderEmail}`] : []),
      `Topic: ${topic}`,
    ];

    return { subject, body: bodyLines.join("\n") };
  };

  const handleDraftEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setContactStatus("Enter your name, email, and a short message to build the draft.");
      return;
    }
    const { subject, body } = buildEmailDraft();
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setContactStatus("Opening your email client with the pre-filled draft.");
    window.location.href = mailtoUrl;
  };

  const handleCopyDraft = async () => {
    const { subject, body } = buildEmailDraft();
    const formatted = `To: ${PROFILE.email}\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setContactStatus("Formatted draft copied to clipboard.");
    } catch {
      setContactStatus("Clipboard unavailable. Use Draft email message instead.");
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
        className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#C9340E] focus:text-[#FFFFFF] focus:text-xs focus:font-medium"
      >
        Skip to content
      </a>

      {/* Top Scroll Progress Bar */}
      <div
        className="no-print fixed top-0 left-0 w-full h-[2px] z-[60] pointer-events-none"
        aria-hidden="true"
      >
        <div
          className={`h-full ${isLight ? "bg-[#C9340E]" : "bg-[#FF4D1F]"} ${
            prefersReducedMotion ? "" : "transition-[width] duration-100"
          }`}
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
                  aria-current={active ? "location" : undefined}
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
            aria-current={activeSectionIndex === idx ? "location" : undefined}
            className={`px-2 py-1 text-[11px] sm:text-xs cursor-pointer transition-colors whitespace-nowrap ${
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
          className={`w-full py-20 sm:py-28 px-6 sm:px-10 scroll-mt-24 border-t ${rule}`}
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
                                {liveOrApk.kind === "apk" ? "APK v2.9" : "Live"}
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

        {/* SECTION 03: CAPABILITIES (2x2 Hairline Grid) */}
        <section
          id="tech"
          aria-labelledby="tech-heading"
          className={`w-full py-20 sm:py-28 px-6 sm:px-10 scroll-mt-24 border-t ${rule}`}
        >
          <div className="max-w-5xl mx-auto space-y-10">
            <SectionHeader
              id="tech-heading"
              title="Stack"
              indexLabel="03"
              mutedClass={muted}
              prefersReducedMotion={prefersReducedMotion}
            />

            <div
              className={`grid grid-cols-1 md:grid-cols-2 rounded-2xl border overflow-hidden ${rule} ${cardBg}`}
            >
              {SKILL_PILLARS.map((pillar, idx) => {
                const cleanTitle = pillar.title.replace(/^\d+\s*\/\s*/, "");
                const cellBorders = `${
                  idx % 2 === 0 ? `md:border-r ${rule}` : ""
                } ${
                  idx < 2
                    ? `border-b ${rule}`
                    : idx === 2
                    ? `border-b md:border-b-0 ${rule}`
                    : ""
                }`;

                return (
                  <div
                    key={pillar.id}
                    className={`p-6 sm:p-7 flex flex-col justify-between gap-4 ${cellBorders}`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className={`font-mono text-xs tabular-nums ${accentText}`}>
                          0{idx + 1}
                        </span>
                        {pillar.usedIn && (
                          <span className={`font-mono text-[11px] ${muted}`}>
                            Used in: {pillar.usedIn}
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-medium tracking-[-0.01em]">
                        {cleanTitle}
                      </h3>
                      <p className={`text-sm leading-relaxed ${secondary}`}>
                        {pillar.description}
                      </p>
                    </div>

                    <p
                      className={`font-mono text-xs pt-3 border-t ${rule} ${muted}`}
                    >
                      {pillar.tags.join(" · ")}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 04: TIMELINE (Left-Rail Date Spine) */}
        <section
          id="milestones"
          aria-labelledby="milestones-heading"
          className={`w-full py-20 sm:py-28 px-6 sm:px-10 scroll-mt-24 border-t ${rule}`}
        >
          <div className="max-w-5xl mx-auto space-y-10">
            <SectionHeader
              id="milestones-heading"
              title="Timeline"
              indexLabel="04"
              mutedClass={muted}
              prefersReducedMotion={prefersReducedMotion}
            />

            <ol className="relative space-y-8 md:space-y-0">
              {MILESTONES.map((item, idx) => {
                const isLast = idx === MILESTONES.length - 1;
                return (
                  <li
                    key={item.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 relative"
                  >
                    <div className="md:col-span-3 md:text-right md:pr-6 pt-0.5 flex md:flex-col items-baseline md:items-end justify-between gap-2">
                      <span className={`font-mono text-xs font-medium tabular-nums ${accentText}`}>
                        {item.period}
                      </span>
                      <span className={`font-mono text-[11px] ${muted}`}>
                        {item.type}
                      </span>
                    </div>

                    <div
                      className={`md:col-span-9 relative pl-6 md:pl-8 ${
                        isLast ? "pb-1" : "pb-8 md:pb-10"
                      } border-l ${rule}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full ${
                          idx === 0
                            ? isLight
                              ? "bg-[#C9340E]"
                              : "bg-[#FF4D1F]"
                            : isLight
                            ? "bg-[#18181B]/35"
                            : "bg-[#F4F4F5]/35"
                        }`}
                      />

                      <div className="space-y-2">
                        <div>
                          <h3 className="text-base font-medium tracking-[-0.01em]">
                            {item.roleOrTitle}
                          </h3>
                          <p className={`text-xs mt-0.5 ${muted}`}>
                            {item.organization}
                          </p>
                        </div>

                        <p className={`text-sm leading-relaxed max-w-2xl ${secondary}`}>
                          {item.summary}
                        </p>

                        <p className={`font-mono text-xs pt-1 ${muted}`}>
                          {item.tags.join(" · ")}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* SECTION 05: CONTACT & STRUCTURED FOOTER */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className={`w-full pt-20 sm:pt-28 pb-24 md:pb-16 px-6 sm:px-10 scroll-mt-24 border-t ${rule}`}
        >
          <div className="max-w-5xl mx-auto space-y-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left column: Direct contact & profiles */}
              <div className="lg:col-span-5 space-y-6">
                <SectionHeader
                  id="contact-heading"
                  title="Got something real to ship?"
                  mutedClass={muted}
                  prefersReducedMotion={prefersReducedMotion}
                  large
                />

                <p className={`text-sm sm:text-base leading-relaxed ${secondary}`}>
                  {PROFILE.statusText}. Open to full-stack TypeScript roles,
                  Cloudflare Worker backends, and Android or React work.
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className={`inline-flex items-center gap-2 h-10 px-4 rounded-lg text-xs font-medium transition-colors ${primaryBtn}`}
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    <span>Send email</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={`Copy email address ${PROFILE.email}`}
                    className={`inline-flex items-center gap-2 h-10 px-4 rounded-lg border font-mono text-xs transition-colors cursor-pointer ${rule} ${secondary} hover:text-current`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className={`h-3.5 w-3.5 ${accentText}`} strokeWidth={1.5} aria-hidden="true" />
                        <span className={accentText}>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                  <span className="sr-only" aria-live="polite">
                    {copiedEmail ? "Email address copied to clipboard." : ""}
                  </span>
                </div>

                <dl className={`border-t divide-y pt-2 ${rule} ${divideRule}`}>
                  <div className="py-3 flex items-center justify-between gap-3 text-xs">
                    <dt className={`font-mono ${muted}`}>Email</dt>
                    <dd>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="font-mono hover:underline underline-offset-4"
                      >
                        {PROFILE.email}
                      </a>
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-3 text-xs">
                    <dt className={`font-mono ${muted}`}>GitHub</dt>
                    <dd>
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium hover:underline underline-offset-4"
                      >
                        <span>@{PROFILE.handle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-3 text-xs">
                    <dt className={`font-mono ${muted}`}>Live Web</dt>
                    <dd>
                      <a
                        href={PROFILE.rigforgeLiveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium hover:underline underline-offset-4"
                      >
                        <span>RigForge AI</span>
                        <span className={`hidden sm:inline font-mono font-normal ${muted}`}>
                          (Vercel)
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-3 text-xs">
                    <dt className={`font-mono ${muted}`}>Android Release</dt>
                    <dd>
                      <a
                        href={PROFILE.pillsyncReleaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium hover:underline underline-offset-4"
                      >
                        <span>PillSync v2.9</span>
                        <span className={`hidden sm:inline font-mono font-normal ${muted}`}>
                          (GitHub Release)
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                  <div className="py-3 flex items-center justify-between gap-3 text-xs">
                    <dt className={`font-mono ${muted}`}>Resume</dt>
                    <dd>
                      <button
                        type="button"
                        onClick={onOpenResume}
                        className="inline-flex items-center gap-1 font-medium hover:underline underline-offset-4 cursor-pointer"
                      >
                        <span>Print / Save PDF</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right column: Zero-backend email draft composer */}
              <form
                onSubmit={handleDraftEmail}
                noValidate
                className={`lg:col-span-7 rounded-2xl border p-6 sm:p-7 space-y-4 ${rule} ${cardBg}`}
              >
                <div className={`flex items-baseline justify-between gap-2 pb-3 border-b ${rule}`}>
                  <h3 className="text-sm font-medium">Compose email draft</h3>
                  <span className={`font-mono text-[11px] ${muted}`}>
                    Zero backend · mailto
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5" htmlFor="contact-name">
                    <span className={`font-mono text-[11px] block ${muted}`}>
                      Your name *
                    </span>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      maxLength={80}
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Aarav Mehta"
                      className={`w-full h-10 px-3 rounded-lg border text-sm transition-colors ${rule} ${inputBg}`}
                    />
                  </label>

                  <label className="block space-y-1.5" htmlFor="contact-email">
                    <span className={`font-mono text-[11px] block ${muted}`}>
                      Your email *
                    </span>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={120}
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@company.com"
                      className={`w-full h-10 px-3 rounded-lg border text-sm transition-colors ${rule} ${inputBg}`}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5" htmlFor="contact-company">
                    <span className={`font-mono text-[11px] block ${muted}`}>
                      Company or team
                    </span>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      maxLength={80}
                      value={formState.company}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, company: e.target.value }))
                      }
                      placeholder="Optional"
                      className={`w-full h-10 px-3 rounded-lg border text-sm transition-colors ${rule} ${inputBg}`}
                    />
                  </label>

                  <label className="block space-y-1.5" htmlFor="contact-topic">
                    <span className={`font-mono text-[11px] block ${muted}`}>
                      Topic
                    </span>
                    <select
                      id="contact-topic"
                      name="topic"
                      value={formState.topic}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, topic: e.target.value }))
                      }
                      className={`w-full h-10 px-3 rounded-lg border text-sm transition-colors ${rule} ${inputBg}`}
                    >
                      <option value="SWE / Full-Stack Internship">
                        SWE / Full-Stack Internship
                      </option>
                      <option value="React / TypeScript Role">
                        React / TypeScript Role
                      </option>
                      <option value="Android / Capacitor Project">
                        Android / Capacitor Project
                      </option>
                      <option value="Code Review / Collaboration">
                        Code Review / Collaboration
                      </option>
                    </select>
                  </label>
                </div>

                <label className="block space-y-1.5" htmlFor="contact-message">
                  <span className={`font-mono text-[11px] block ${muted}`}>
                    Message *
                  </span>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    maxLength={1200}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share role details, timeline, or what you are building..."
                    className={`w-full p-3 rounded-lg border text-sm leading-relaxed transition-colors resize-y ${rule} ${inputBg}`}
                  />
                </label>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="submit"
                    className={`inline-flex items-center gap-2 h-10 px-4 rounded-lg text-xs font-medium transition-colors cursor-pointer ${primaryBtn}`}
                  >
                    <span>Draft email message</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className={`inline-flex items-center gap-2 h-10 px-4 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${rule} ${secondary} hover:text-current`}
                  >
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>Copy formatted draft</span>
                  </button>
                </div>

                <p
                  role="status"
                  aria-live="polite"
                  className={`font-mono text-xs min-h-[1rem] ${contactStatus ? accentText : muted}`}
                >
                  {contactStatus}
                </p>
              </form>
            </div>

            {/* 4-Column Structured Footer */}
            <footer className={`pt-10 border-t space-y-10 ${rule}`}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs">
                <nav aria-label="Footer navigation" className="space-y-2.5">
                  <p className={`font-mono text-[11px] uppercase tracking-[0.06em] ${muted}`}>
                    Explore
                  </p>
                  <ul className="space-y-2">
                    {SECTIONS.map((sec) => (
                      <li key={sec.id}>
                        <button
                          type="button"
                          onClick={() => scrollToSection(sec.id)}
                          className={`${secondary} hover:text-current transition-colors cursor-pointer`}
                        >
                          {sec.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="space-y-2.5">
                  <p className={`font-mono text-[11px] uppercase tracking-[0.06em] ${muted}`}>
                    Direct
                  </p>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className={`${secondary} hover:text-current transition-colors break-all`}
                      >
                        {PROFILE.email}
                      </a>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={onOpenResume}
                        className={`${secondary} hover:text-current transition-colors cursor-pointer`}
                      >
                        Resume (PDF)
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => scrollToSection("about")}
                        className={`${secondary} hover:text-current transition-colors cursor-pointer`}
                      >
                        Back to top
                      </button>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <p className={`font-mono text-[11px] uppercase tracking-[0.06em] ${muted}`}>
                    Connect
                  </p>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${secondary} hover:text-current transition-colors`}
                      >
                        GitHub (@{PROFILE.handle})
                      </a>
                    </li>
                    <li>
                      <a
                        href={PROFILE.rigforgeLiveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${secondary} hover:text-current transition-colors`}
                      >
                        RigForge AI Live
                      </a>
                    </li>
                    <li>
                      <a
                        href={PROFILE.pillsyncReleaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${secondary} hover:text-current transition-colors`}
                      >
                        PillSync v2.9 Release
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3 col-span-2 sm:col-span-1">
                  <p className={`font-mono text-[11px] uppercase tracking-[0.06em] ${muted}`}>
                    Quick actions
                  </p>
                  <div className="flex flex-wrap sm:flex-col items-start gap-2">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono text-[11px] transition-colors cursor-pointer ${rule} ${secondary} hover:text-current`}
                    >
                      {copiedEmail ? (
                        <Check className={`h-3 w-3 ${accentText}`} strokeWidth={1.5} aria-hidden="true" />
                      ) : (
                        <Copy className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                      )}
                      <span>{copiedEmail ? "Copied!" : "Copy email"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        scrollToSection("contact");
                        setTimeout(() => {
                          document.getElementById("contact-name")?.focus();
                        }, prefersReducedMotion ? 0 : 350);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono text-[11px] transition-colors cursor-pointer ${rule} ${secondary} hover:text-current`}
                    >
                      <span>Open contact form</span>
                    </button>
                  </div>
                  <p className={`text-[11px] leading-relaxed ${muted}`}>
                    Hyderabad, India · Remote-friendly internships.
                  </p>
                </div>
              </div>

              <div
                className={`pt-6 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-xs ${rule} ${muted}`}
              >
                <div>© 2026 {PROFILE.name} · {PROFILE.location}</div>
                <div>@{PROFILE.handle}</div>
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
