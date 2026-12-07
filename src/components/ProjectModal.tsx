import { useRef } from "react";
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

function LinkIcon({ kind }: { kind: ProjectLink["kind"] }) {
  if (kind === "apk")
    return <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />;
  if (kind === "github")
    return <Github className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />;
  return (
    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
  );
}

/** Accessible case-study modal with focus trapping and WCAG AA contrast. */
export default function ProjectModal({
  project,
  onClose,
  theme,
}: ProjectModalProps) {
  const isLight = theme === "light";
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useDialogFocus(Boolean(project), dialogRef, onClose, closeBtnRef);

  const secondary = isLight ? "text-[#525252]" : "text-[#A1A1A6]";
  const muted = isLight ? "text-[#737373]" : "text-[#85858B]";
  const accentText = isLight ? "text-[#2563EB]" : "text-[#60A5FA]";
  const rule = isLight ? "border-[#171717]/10" : "border-[#EDEDED]/10";
  const divideRule = isLight ? "divide-[#171717]/10" : "divide-[#EDEDED]/10";

  return (
    <AnimatePresence>
      {project && (
        <div
          className={`fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8 overflow-y-auto ${
            isLight ? "bg-[#171717]/40 backdrop-blur-[2px]" : "bg-black/75"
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
            className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border ${
              isLight
                ? "bg-[#FFFFFF] text-[#171717] border-[#171717]/15 shadow-[0_16px_48px_rgba(0,0,0,0.12)]"
                : "bg-[#19191B] text-[#EDEDED] border-[#EDEDED]/15"
            }`}
          >
            {/* Top rule strip */}
            <div
              className={`flex items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b ${rule}`}
            >
              <div className="flex items-center gap-2.5 font-mono text-xs min-w-0">
                <span
                  className={`inline-block w-2 h-2 rounded-full shrink-0 ${
                    isLight ? "bg-[#2563EB]" : "bg-[#3B82F6]"
                  }`}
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
                    ? "border-[#171717]/15 hover:bg-[#F4F4F5]"
                    : "border-[#EDEDED]/15 hover:bg-[#232325]"
                }`}
              >
                <span className={`font-mono ${muted}`}>Esc</span>
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Main Narrative Column */}
              <div className="md:col-span-8 p-6 sm:p-8 space-y-6">
                <ProjectMediaFrame project={project} isLight={isLight} />

                <div className="space-y-2">
                  <h3
                    id="project-modal-title"
                    className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.1]"
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed">
                    {project.plainSummary}
                  </p>
                  <p className={`text-xs sm:text-sm leading-relaxed ${secondary}`}>
                    {project.tagline}
                  </p>
                </div>

                {/* Problem / Challenge */}
                <div
                  className={`p-4 rounded-xl border ${rule} ${
                    isLight ? "bg-[#F4F4F5]" : "bg-[#232325]"
                  }`}
                >
                  <span className={`font-mono text-xs font-medium block mb-1 ${accentText}`}>
                    Problem framed
                  </span>
                  <p className={`text-xs sm:text-sm leading-relaxed ${secondary}`}>
                    {project.challenge}
                  </p>
                </div>

                {/* Architecture Execution */}
                <div className="space-y-1.5">
                  <span className={`font-mono text-xs block ${muted}`}>
                    System overview
                  </span>
                  <p className={`text-sm leading-relaxed ${secondary}`}>
                    {project.longDescription}
                  </p>
                </div>

                {/* Highlights */}
                {project.highlights.length > 0 && (
                  <div className="space-y-2.5">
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

                {project.links && project.links.length > 0 && (
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    {project.links.map((link) => {
                      const isPrimary =
                        link.kind === "apk" || link.kind === "live";
                      return (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
                            isPrimary
                              ? isLight
                                ? "bg-[#171717] border-[#171717] text-[#FFFFFF] hover:bg-[#2E2E2E]"
                                : "bg-[#EDEDED] border-[#EDEDED] text-[#141415] hover:bg-[#FFFFFF]"
                              : isLight
                              ? "border-[#171717]/15 hover:bg-[#F4F4F5]"
                              : "border-[#EDEDED]/15 hover:bg-[#232325]"
                          }`}
                        >
                          <LinkIcon kind={link.kind} />
                          <span>{link.label}</span>
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Right Metrics Sidebar */}
              <div
                className={`md:col-span-4 border-t md:border-t-0 md:border-l p-6 sm:p-8 flex flex-col justify-between gap-8 ${
                  isLight
                    ? "bg-[#FAFAFA] border-[#171717]/10"
                    : "bg-[#141415] border-[#EDEDED]/10"
                }`}
              >
                <div className="space-y-6">
                  <div>
                    <span className={`font-mono text-xs block mb-3 ${muted}`}>
                      Verified specs
                    </span>
                    <div className={`divide-y border-y ${divideRule} ${rule}`}>
                      {project.stats.map((stat, i) => (
                        <div
                          key={i}
                          className="py-3 flex items-baseline justify-between gap-3"
                        >
                          <span className={`font-mono text-xs ${muted}`}>
                            {stat.label}
                          </span>
                          <span className="font-mono text-sm font-medium tabular-nums">
                            {stat.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className={`font-mono text-xs block mb-2.5 ${muted}`}>
                      Dependencies used
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2 py-1 rounded-md border font-mono text-xs ${
                            isLight
                              ? "border-[#171717]/10 bg-[#FFFFFF] text-[#525252]"
                              : "border-[#EDEDED]/10 bg-[#19191B] text-[#A1A1A6]"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className={`font-mono text-xs leading-relaxed pt-4 border-t ${rule} ${muted}`}
                >
                  Release tag: {project.impactBadge}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
