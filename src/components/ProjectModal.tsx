import { AnimatePresence, motion } from "motion/react";
import { X, Download, Github, ArrowUpRight } from "lucide-react";
import { Project, ProjectLink } from "../types";
import ProjectMediaFrame from "./ProjectMediaFrame";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  theme: "light" | "dark";
}

function LinkIcon({ kind }: { kind: ProjectLink["kind"] }) {
  if (kind === "apk") return <Download className="h-3.5 w-3.5" />;
  if (kind === "github") return <Github className="h-3.5 w-3.5" />;
  return <ArrowUpRight className="h-3.5 w-3.5" />;
}

/** Architectural case-study sheet without rounded glassmorphic boilerplate. */
export default function ProjectModal({
  project,
  onClose,
  theme,
}: ProjectModalProps) {
  const isLight = theme === "light";

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className={`fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8 pointer-events-auto overflow-y-auto ${
            isLight
              ? "bg-[#111110]/55 backdrop-blur-xs"
              : "bg-black/75 backdrop-blur-xs"
          }`}
        >
          <div className="fixed inset-0 cursor-default" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
            className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto border ${
              isLight
                ? "bg-[#F4F1EA] text-[#111110] border-[#111110]"
                : "bg-[#141412] text-[#F4F1EA] border-[#F4F1EA]/25"
            }`}
          >
            {/* Top rule strip */}
            <div
              className={`flex items-center justify-between px-6 py-4 border-b ${
                isLight ? "border-[#111110]/15" : "border-[#F4F1EA]/15"
              }`}
            >
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="inline-block w-2 h-2 bg-[#FF4D1F]" />
                <span>{project.category}</span>
                <span className="opacity-40">//</span>
                <span>{project.year}</span>
              </div>

              <button
                onClick={onClose}
                aria-label="Close case study"
                data-cursor="CLOSE"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 border font-mono text-[10px] uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                  isLight
                    ? "border-[#111110]/20 hover:bg-[#111110] hover:text-[#F4F1EA]"
                    : "border-[#F4F1EA]/20 hover:bg-[#F4F1EA] hover:text-[#111110]"
                }`}
              >
                <span>ESC</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Main Narrative Column */}
              <div className="md:col-span-8 p-6 sm:p-9 space-y-6">
                <ProjectMediaFrame project={project} isLight={isLight} />

                <div className="space-y-2.5">
                  <h3
                    id="project-modal-title"
                    className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[0.98]"
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base font-medium leading-relaxed">
                    {project.plainSummary}
                  </p>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isLight ? "text-[#676259]" : "text-[#9C968C]"
                    }`}
                  >
                    {project.tagline}
                  </p>
                </div>

                {/* Problem / Challenge */}
                <div
                  className={`p-4 border-l-2 border-[#FF4D1F] ${
                    isLight ? "bg-[#EBE6DC]" : "bg-[#1C1C19]"
                  }`}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF4D1F] block mb-1">
                    Problem Framed
                  </span>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                {/* Architecture Execution */}
                <div className="space-y-2">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.18em] block ${
                      isLight ? "text-[#676259]" : "text-[#9C968C]"
                    }`}
                  >
                    System Overview
                  </span>
                  <p className="text-sm leading-relaxed">
                    {project.longDescription}
                  </p>
                </div>

                {/* Highlights */}
                {project.highlights.length > 0 && (
                  <div className="space-y-2.5">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.18em] block ${
                        isLight ? "text-[#676259]" : "text-[#9C968C]"
                      }`}
                    >
                      Implementation Notes
                    </span>
                    <ul
                      className={`divide-y border-y ${
                        isLight
                          ? "divide-[#111110]/12 border-[#111110]/12"
                          : "divide-[#F4F1EA]/12 border-[#F4F1EA]/12"
                      }`}
                    >
                      {project.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="py-2.5 flex items-start gap-3 text-xs sm:text-sm leading-relaxed"
                        >
                          <span className="font-mono text-[11px] text-[#FF4D1F] pt-0.5 shrink-0">
                            0{idx + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.links && project.links.length > 0 && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {project.links.map((link) => {
                      const isPrimary =
                        link.kind === "apk" || link.kind === "live";
                      return (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="OPEN"
                          className={`inline-flex items-center gap-2 px-4 py-2.5 border text-xs font-mono uppercase tracking-[0.12em] transition-colors ${
                            isPrimary
                              ? "bg-[#FF4D1F] border-[#FF4D1F] text-[#F4F1EA] hover:bg-[#e03e12]"
                              : isLight
                              ? "border-[#111110]/25 hover:bg-[#111110] hover:text-[#F4F1EA]"
                              : "border-[#F4F1EA]/25 hover:bg-[#F4F1EA] hover:text-[#111110]"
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
                    ? "bg-[#EBE6DC] border-[#111110]/15"
                    : "bg-[#1A1A17] border-[#F4F1EA]/15"
                }`}
              >
                <div className="space-y-6">
                  <div>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.18em] block mb-3 ${
                        isLight ? "text-[#676259]" : "text-[#9C968C]"
                      }`}
                    >
                      Verified Specs
                    </span>
                    <div
                      className={`divide-y border-y ${
                        isLight
                          ? "divide-[#111110]/12 border-[#111110]/12"
                          : "divide-[#F4F1EA]/12 border-[#F4F1EA]/12"
                      }`}
                    >
                      {project.stats.map((stat, i) => (
                        <div
                          key={i}
                          className="py-3 flex items-baseline justify-between gap-3"
                        >
                          <span
                            className={`font-mono text-[10px] uppercase tracking-wider ${
                              isLight ? "text-[#676259]" : "text-[#9C968C]"
                            }`}
                          >
                            {stat.label}
                          </span>
                          <span className="font-mono text-sm font-semibold">
                            {stat.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.18em] block mb-2.5 ${
                        isLight ? "text-[#676259]" : "text-[#9C968C]"
                      }`}
                    >
                      Dependencies Used
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2 py-1 border font-mono text-[10px] ${
                            isLight
                              ? "border-[#111110]/18 bg-[#F4F1EA]"
                              : "border-[#F4F1EA]/18 bg-[#0D0D0C]"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className={`font-mono text-[10px] leading-relaxed pt-4 border-t ${
                    isLight
                      ? "border-[#111110]/12 text-[#676259]"
                      : "border-[#F4F1EA]/12 text-[#9C968C]"
                  }`}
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
