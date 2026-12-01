import { AnimatePresence, motion } from "motion/react";
import {
  X,
  Download,
  Github,
  ExternalLink,
  CheckCircle2,
  Target,
  Cpu,
} from "lucide-react";
import { Project, ProjectLink } from "../types";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  theme: "light" | "dark";
}

function LinkIcon({ kind }: { kind: ProjectLink["kind"] }) {
  if (kind === "apk") return <Download className="h-3.5 w-3.5" />;
  if (kind === "github") return <Github className="h-3.5 w-3.5" />;
  return <ExternalLink className="h-3.5 w-3.5" />;
}

/** Case-study modal displaying problem framing, engineering architecture, metrics, and external links. */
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
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 pointer-events-auto backdrop-blur-md overflow-y-auto ${
            isLight ? "bg-slate-900/45" : "bg-[#040712]/75"
          }`}
        >
          <div className="fixed inset-0 cursor-default" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", damping: 26, stiffness: 220 }}
            className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border flex flex-col md:flex-row ${
              isLight
                ? "border-slate-200 bg-white text-slate-900 shadow-2xl"
                : "border-white/15 bg-[#0c1226]/95 text-white backdrop-blur-2xl"
            }`}
            style={{
              boxShadow: isLight
                ? `0 30px 90px -20px ${project.color}35`
                : `0 30px 100px -15px ${project.color}40`,
            }}
          >
            <div
              className="absolute top-0 left-0 w-full h-1.5"
              style={{ backgroundColor: project.color }}
            />

            <button
              onClick={onClose}
              aria-label="Close project details"
              className={`sticky md:absolute top-4 right-4 self-end z-50 h-8 w-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer shrink-0 m-4 md:m-0 ${
                isLight
                  ? "bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700"
                  : "bg-white/10 border-white/15 hover:bg-white/20 text-white"
              }`}
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-6 sm:p-8 md:p-9 flex-1 space-y-5">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="text-[11px] font-mono uppercase tracking-[0.2em] font-semibold"
                    style={{ color: project.color }}
                  >
                    {project.category} · {project.year}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold ${
                      isLight
                        ? "bg-slate-100 text-slate-700"
                        : "bg-white/10 text-white/85"
                    }`}
                  >
                    {project.impactBadge}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="text-2xl sm:text-3xl font-display font-bold tracking-tight"
                >
                  {project.title}
                </h3>
                <p
                  className={`text-xs sm:text-sm ${
                    isLight ? "text-slate-600" : "text-white/65"
                  }`}
                >
                  {project.tagline}
                </p>
              </div>

              {/* Problem Statement */}
              <div
                className={`p-3.5 rounded-2xl border space-y-1 ${
                  isLight
                    ? "bg-slate-50 border-slate-200/80"
                    : "bg-white/[0.04] border-white/10"
                }`}
              >
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] font-semibold text-slate-400">
                  <Target className="h-3 w-3" style={{ color: project.color }} />
                  <span>Problem Addressed</span>
                </div>
                <p
                  className={`text-xs leading-relaxed ${
                    isLight ? "text-slate-700" : "text-white/80"
                  }`}
                >
                  {project.challenge}
                </p>
              </div>

              {/* Solution */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] font-semibold text-slate-400">
                  <Cpu className="h-3 w-3" style={{ color: project.color }} />
                  <span>Architecture &amp; Execution</span>
                </div>
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    isLight ? "text-slate-700" : "text-white/80"
                  }`}
                >
                  {project.longDescription}
                </p>
              </div>

              {project.highlights.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-[0.2em] font-semibold">
                    Key Engineering Highlights
                  </span>
                  <ul className="space-y-2">
                    {project.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className={`flex items-start gap-2.5 text-xs leading-relaxed ${
                          isLight ? "text-slate-700" : "text-white/75"
                        }`}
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
                <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-[0.2em] font-semibold">
                  Tech Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className={`px-2.5 py-1 rounded-md border font-mono text-[10px] font-medium ${
                        isLight
                          ? "border-slate-200 bg-slate-50 text-slate-700"
                          : "border-white/10 bg-white/5 text-white/80"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {project.links && project.links.length > 0 && (
                <div className="flex flex-wrap gap-2.5 pt-2">
                  {project.links.map((link) => {
                    const isPrimary = link.kind === "apk" || link.kind === "live";
                    return (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                          isPrimary
                            ? isLight
                              ? "bg-slate-900 text-white hover:bg-slate-800 shadow-sm"
                              : "bg-white text-slate-950 hover:bg-white/90"
                            : isLight
                            ? "bg-slate-100 border border-slate-200 text-slate-800 hover:bg-slate-200"
                            : "bg-white/10 border border-white/15 text-white hover:bg-white/15"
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

            <div
              className={`p-6 sm:p-8 border-t md:border-t-0 md:border-l w-full md:w-60 flex flex-col justify-between gap-6 ${
                isLight
                  ? "bg-slate-50/90 border-slate-200"
                  : "bg-white/[0.03] border-white/10"
              }`}
            >
              <div className="space-y-5">
                <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-[0.2em] font-semibold text-center md:text-left">
                  Measured Specs
                </span>

                <div className="grid grid-cols-3 md:grid-cols-1 gap-4">
                  {project.stats.map((stat, i) => (
                    <div key={i} className="text-center md:text-left">
                      <span className="text-[10px] font-mono text-slate-400 block uppercase">
                        {stat.label}
                      </span>
                      <span
                        className="text-lg sm:text-2xl font-display font-bold tracking-tight"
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
                className={`hidden md:block w-full py-2.5 rounded-xl text-center text-xs font-mono font-semibold uppercase tracking-widest border transition-colors cursor-pointer ${
                  isLight
                    ? "border-slate-200 bg-white hover:bg-slate-100 text-slate-700"
                    : "border-white/15 hover:bg-white/10 text-white/75 hover:text-white"
                }`}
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
