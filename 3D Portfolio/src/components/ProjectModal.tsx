import { AnimatePresence, motion } from "motion/react";
import { X, Download, Github, ExternalLink, CheckCircle2 } from "lucide-react";
import { Project, ProjectLink } from "../types";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

function LinkIcon({ kind }: { kind: ProjectLink["kind"] }) {
  if (kind === "apk") return <Download className="h-3.5 w-3.5" />;
  if (kind === "github") return <Github className="h-3.5 w-3.5" />;
  return <ExternalLink className="h-3.5 w-3.5" />;
}

/** Glassmorphic modal displaying project architecture highlights, metrics, and external links. */
export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 pointer-events-auto bg-[#030307]/75 backdrop-blur-md overflow-y-auto"
        >
          <div className="fixed inset-0 cursor-default" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", damping: 26, stiffness: 220 }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/12 bg-[#0b0c14]/95 backdrop-blur-2xl flex flex-col md:flex-row"
            style={{
              boxShadow: `0 30px 100px -15px ${project.color}30`,
            }}
          >
            <div
              className="absolute top-0 left-0 w-full h-1"
              style={{ backgroundColor: project.color }}
            />

            <button
              onClick={onClose}
              aria-label="Close project details"
              className="sticky md:absolute top-4 right-4 self-end z-50 h-8 w-8 rounded-full bg-white/5 border border-white/15 flex items-center justify-center hover:bg-white/15 text-white transition-colors cursor-pointer shrink-0 m-4 md:m-0"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-6 sm:p-8 md:p-9 flex-1 space-y-5">
              <div className="space-y-1.5">
                <span
                  className="text-[11px] font-mono uppercase tracking-[0.22em] font-semibold block"
                  style={{ color: project.color }}
                >
                  {project.category} · {project.year}
                </span>
                <h3
                  id="project-modal-title"
                  className="text-2xl sm:text-3xl font-display font-semibold text-white tracking-tight"
                >
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/55 font-light">
                  {project.tagline}
                </p>
              </div>

              <p className="text-white/75 text-xs sm:text-sm font-light leading-relaxed">
                {project.longDescription}
              </p>

              {project.highlights.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-white/40 block uppercase tracking-[0.2em] font-semibold">
                    Key Engineering Highlights
                  </span>
                  <ul className="space-y-2">
                    {project.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs text-white/70 leading-relaxed"
                      >
                        <CheckCircle2
                          className="h-3.5 w-3.5 mt-0.5 shrink-0"
                          style={{ color: project.color }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-2">
                <span className="text-[10px] font-mono text-white/40 block uppercase tracking-[0.2em] font-semibold">
                  Tech Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md border border-white/10 bg-white/5 font-mono text-[10px] text-white/75"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {project.links && project.links.length > 0 && (
                <div className="flex flex-wrap gap-2.5 pt-2">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                        link.kind === "apk" || link.kind === "live"
                          ? "bg-white text-[#050508] hover:bg-white/90"
                          : "bg-white/8 border border-white/15 text-white hover:bg-white/15"
                      }`}
                    >
                      <LinkIcon kind={link.kind} />
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8 bg-white/[0.02] border-t md:border-t-0 md:border-l border-white/10 w-full md:w-60 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <span className="text-[10px] font-mono text-white/40 block uppercase tracking-[0.2em] font-semibold text-center md:text-left">
                  Key Specs
                </span>

                <div className="grid grid-cols-3 md:grid-cols-1 gap-4">
                  {project.stats.map((stat, i) => (
                    <div key={i} className="text-center md:text-left">
                      <span className="text-[10px] font-mono text-white/45 block uppercase">
                        {stat.label}
                      </span>
                      <span
                        className="text-lg sm:text-2xl font-display font-semibold tracking-tight"
                        style={{ color: project.color }}
                      >
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={onClose}
                className="hidden md:block w-full py-2.5 rounded-xl text-center text-xs font-mono font-semibold uppercase tracking-widest border border-white/12 hover:bg-white/10 transition-colors cursor-pointer text-white/65 hover:text-white"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
