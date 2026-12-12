import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X, Download, Github, ArrowUpRight } from "lucide-react";
import { Project, ProjectLink } from "../types";
import { useDialogFocus } from "../lib/useDialogFocus";
import ProjectMediaFrame from "./ProjectMediaFrame";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  theme: "light" | "dark";
}

const TOC_SECTIONS = [
  { id: "cs-info", label: "Project information" },
  { id: "cs-overview", label: "Overview" },
  { id: "cs-problem", label: "The problem" },
  { id: "cs-implementation", label: "Implementation" },
  { id: "cs-showcase", label: "Product views" },
] as const;

function LinkIcon({ kind }: { kind: ProjectLink["kind"] }) {
  if (kind === "apk")
    return <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />;
  if (kind === "github")
    return <Github className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />;
  return (
    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
  );
}

/** Accessible case-study modal styled with a sticky TOC sidebar and 3x2 metadata grid. */
export default function ProjectModal({
  project,
  onClose,
  theme,
}: ProjectModalProps) {
  const isLight = theme === "light";
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [activeToc, setActiveToc] = useState<string>("cs-info");

  useDialogFocus(Boolean(project), dialogRef, onClose, closeBtnRef);

  const secondary = isLight ? "text-[#5A554E]" : "text-[#A8A298]";
  const muted = isLight ? "text-[#6E685F]" : "text-[#8C867C]";
  const accentText = isLight ? "text-[#C9340E]" : "text-[#FF4D1F]";
  const rule = isLight ? "border-[#0D0D0C]/10" : "border-[#F4F1EA]/10";
  const divideRule = isLight ? "divide-[#0D0D0C]/10" : "divide-[#F4F1EA]/10";

  const scrollToCaseSection = (sectionId: string) => {
    setActiveToc(sectionId);
    const container = dialogRef.current;
    if (!container) return;
    const target = container.querySelector<HTMLElement>(`#${sectionId}`);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <div
          className={`fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 overflow-y-auto ${
            isLight ? "bg-[#0D0D0C]/45 backdrop-blur-[2px]" : "bg-black/80"
          }`}
        >
          <div className="fixed inset-0 cursor-default" onClick={onClose} />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            tabIndex={-1}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl border ${
              isLight
                ? "bg-[#FAF8F4] text-[#0D0D0C] border-[#0D0D0C]/15 shadow-[0_20px_60px_rgba(13,13,12,0.16)]"
                : "bg-[#121210] text-[#F4F1EA] border-[#F4F1EA]/12 shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
            }`}
          >
            {/* Sticky Top Bar */}
            <div
              className={`sticky top-0 z-20 flex items-center justify-between gap-3 px-5 sm:px-7 py-3.5 border-b backdrop-blur-md ${rule} ${
                isLight ? "bg-[#FAF8F4]/92" : "bg-[#121210]/92"
              }`}
            >
              <div className="flex items-center gap-2.5 font-mono text-xs min-w-0">
                <span
                  className="inline-block w-2 h-2 rounded-full shrink-0 bg-[#FF4D1F]"
                  aria-hidden="true"
                />
                <span className="truncate">{project.category}</span>
                <span className={`${muted} hidden sm:inline`} aria-hidden="true">
                  /
                </span>
                <span className={`hidden sm:inline shrink-0 tabular-nums ${muted}`}>
                  {project.year}
                </span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                  isLight
                    ? "border-[#0D0D0C]/15 hover:bg-[#EAE5DC]"
                    : "border-[#F4F1EA]/15 hover:bg-[#21201D]"
                }`}
              >
                <span className={`font-mono ${muted}`}>Esc</span>
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            {/* Asymmetric 2-Column Case Study Split (Carmelo Bisignano Structure) */}
            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left Sticky TOC Sidebar */}
              <aside
                className={`md:col-span-4 p-6 sm:p-8 border-b md:border-b-0 md:border-r ${rule}`}
              >
                <div className="md:sticky md:top-20 space-y-8">
                  <div className="space-y-3">
                    <span className={`font-mono text-[11px] uppercase tracking-[0.08em] block ${muted}`}>
                      Case study index
                    </span>

                    <nav
                      aria-label="Case study sections"
                      className={`border-l pl-4 space-y-2.5 ${rule}`}
                    >
                      {TOC_SECTIONS.map((item) => {
                        const isActive = activeToc === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => scrollToCaseSection(item.id)}
                            className={`relative block w-full text-left text-xs transition-colors cursor-pointer ${
                              isActive
                                ? "font-medium text-current"
                                : `${muted} hover:text-current`
                            }`}
                          >
                            {isActive && (
                              <span
                                aria-hidden="true"
                                className="absolute -left-[17px] top-0.5 bottom-0.5 w-[2px] bg-[#FF4D1F]"
                              />
                            )}
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </nav>
                  </div>

                  {/* Verified Specs Quick List */}
                  <div className="space-y-2.5">
                    <span className={`font-mono text-[11px] uppercase tracking-[0.08em] block ${muted}`}>
                      Verified specs
                    </span>
                    <div className={`divide-y border-y ${divideRule} ${rule}`}>
                      {project.stats.map((stat, i) => (
                        <div
                          key={i}
                          className="py-2.5 flex items-baseline justify-between gap-2"
                        >
                          <span className={`font-mono text-xs ${muted}`}>
                            {stat.label}
                          </span>
                          <span className="font-mono text-xs font-medium tabular-nums">
                            {stat.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Direct Links */}
                  {project.links && project.links.length > 0 && (
                    <div className="space-y-2">
                      {project.links.map((link) => {
                        const isPrimary =
                          link.kind === "apk" || link.kind === "live";
                        return (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-lg border text-xs font-medium transition-colors ${
                              isPrimary
                                ? isLight
                                  ? "bg-[#0D0D0C] border-[#0D0D0C] text-[#F4F1EA] hover:bg-[#242320]"
                                  : "bg-[#F4F1EA] border-[#F4F1EA] text-[#0D0D0C] hover:bg-[#FFFFFF]"
                                : isLight
                                  ? "border-[#0D0D0C]/15 hover:bg-[#EAE5DC]"
                                  : "border-[#F4F1EA]/15 hover:bg-[#21201D]"
                            }`}
                          >
                            <span>{link.label}</span>
                            <LinkIcon kind={link.kind} />
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              </aside>

              {/* Right Narrative & Media Column */}
              <div className="md:col-span-8 p-6 sm:p-8 space-y-10">
                {/* Title & Intro */}
                <div id="cs-info" className="space-y-6 scroll-mt-20">
                  <div className="space-y-2.5">
                    <h3
                      id="project-modal-title"
                      className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] leading-[1.08]"
                    >
                      {project.title}
                      <span className={accentText}>.</span>
                    </h3>
                    <p className={`text-sm sm:text-base leading-relaxed ${secondary}`}>
                      {project.plainSummary}
                    </p>
                  </div>

                  {/* 3-Column x 2-Row Metadata Grid */}
                  <div
                    className={`grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 sm:p-5 rounded-xl border ${rule} ${
                      isLight ? "bg-[#F4F1EA]" : "bg-[#161614]"
                    }`}
                  >
                    <div>
                      <div className={`font-mono text-[10px] uppercase tracking-[0.08em] ${muted}`}>
                        Domain
                      </div>
                      <div className="text-xs font-medium mt-1">
                        {project.category.split("·")[0]?.trim()}
                      </div>
                    </div>
                    <div>
                      <div className={`font-mono text-[10px] uppercase tracking-[0.08em] ${muted}`}>
                        Year
                      </div>
                      <div className="font-mono text-xs font-medium tabular-nums mt-1">
                        {project.year}
                      </div>
                    </div>
                    <div>
                      <div className={`font-mono text-[10px] uppercase tracking-[0.08em] ${muted}`}>
                        Release
                      </div>
                      <div className="font-mono text-xs font-medium mt-1">
                        {project.impactBadge}
                      </div>
                    </div>
                    <div>
                      <div className={`font-mono text-[10px] uppercase tracking-[0.08em] ${muted}`}>
                        Role
                      </div>
                      <div className="text-xs font-medium mt-1">
                        Sole Engineer
                      </div>
                    </div>
                    <div className="col-span-2">
                      <div className={`font-mono text-[10px] uppercase tracking-[0.08em] ${muted}`}>
                        Primary stack
                      </div>
                      <div className="font-mono text-xs mt-1 truncate">
                        {project.tech.slice(0, 4).join(" · ")}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Overview */}
                <div id="cs-overview" className="space-y-2 scroll-mt-20">
                  <span className={`font-mono text-xs block ${accentText}`}>
                    Overview
                  </span>
                  <p className={`text-sm sm:text-base leading-relaxed ${secondary}`}>
                    {project.longDescription}
                  </p>
                </div>

                {/* The Problem */}
                <div
                  id="cs-problem"
                  className="border-l-2 border-[#FF4D1F] pl-4 space-y-1.5 scroll-mt-20"
                >
                  <span className={`font-mono text-xs block ${muted}`}>
                    The problem
                  </span>
                  <p className={`text-sm leading-relaxed ${secondary}`}>
                    {project.challenge}
                  </p>
                </div>

                {/* Implementation Notes */}
                {project.highlights.length > 0 && (
                  <div id="cs-implementation" className="space-y-3 scroll-mt-20">
                    <span className={`font-mono text-xs block ${muted}`}>
                      Implementation notes
                    </span>
                    <ul className={`divide-y border-y ${divideRule} ${rule}`}>
                      {project.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="py-3 flex items-start gap-3 text-xs sm:text-sm leading-relaxed"
                        >
                          <span
                            className={`font-mono text-xs font-medium pt-0.5 shrink-0 tabular-nums ${accentText}`}
                          >
                            0{idx + 1}
                          </span>
                          <span className={secondary}>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Product Views */}
                <div id="cs-showcase" className="space-y-3 scroll-mt-20">
                  <span className={`font-mono text-xs block ${muted}`}>
                    Product views
                  </span>
                  <ProjectMediaFrame project={project} isLight={isLight} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
