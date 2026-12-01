import { AnimatePresence, motion } from "motion/react";
import {
  X,
  Printer,
  Mail,
  MapPin,
  Github,
  ExternalLink,
  GraduationCap,
  Award,
} from "lucide-react";
import { PROFILE, PROJECTS, SKILL_PILLARS } from "../data";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/** Printable ATS-ready Executive Resume / CV modal for HR and hiring managers. */
export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 pointer-events-auto bg-slate-950/60 backdrop-blur-md overflow-y-auto"
        >
          <div className="fixed inset-0 no-print" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", damping: 28, stiffness: 240 }}
            className="print-only-sheet relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white text-slate-900 shadow-2xl border border-slate-200"
          >
            {/* Top Toolbar (Hidden when printing) */}
            <div className="no-print sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-slate-50/95 backdrop-blur-md border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-600">
                  Executive Resume · Print / Save as PDF Ready
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  onClick={onClose}
                  aria-label="Close resume"
                  className="h-8 w-8 rounded-full border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Resume Sheet Content */}
            <div className="p-6 sm:p-10 space-y-7">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
                <div>
                  <h2
                    id="resume-modal-title"
                    className="text-3xl font-display font-bold text-slate-900 tracking-tight"
                  >
                    {PROFILE.name}
                  </h2>
                  <p className="text-base font-medium text-sky-700 mt-1">
                    {PROFILE.headlineRole}
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-col sm:items-end gap-x-4 gap-y-1 text-xs text-slate-600 font-mono">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                    {PROFILE.location}
                  </span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-sky-700"
                  >
                    <Mail className="h-3.5 w-3.5 text-slate-400" />
                    {PROFILE.email}
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-sky-700"
                  >
                    <Github className="h-3.5 w-3.5 text-slate-400" />
                    github.com/{PROFILE.handle}
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div className="space-y-2">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500">
                  Engineering Profile
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Software and AI systems builder focused on taking products from architecture to
                  production deployment. Experienced across React 19, TypeScript, Python multi-agent
                  AI pipelines, Capacitor/Android mobile releases, and WebGL interfaces—delivering
                  practical tools with automated test discipline and cost-efficient hybrid AI design.
                </p>
              </div>

              {/* Technical Skills */}
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500">
                  Core Technical Competencies
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SKILL_PILLARS.map((pillar) => (
                    <div
                      key={pillar.id}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80"
                    >
                      <div className="text-xs font-semibold text-slate-900 mb-1.5">
                        {pillar.title}
                      </div>
                      <div className="text-xs text-slate-600 font-mono">
                        {pillar.tags.join(" · ")}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Flagship Projects */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500">
                  Selected Shipped Projects
                </h3>
                <div className="space-y-4">
                  {PROJECTS.map((proj) => (
                    <div
                      key={proj.id}
                      className="p-4 rounded-2xl border border-slate-200 bg-white space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="text-sm font-display font-bold text-slate-900">
                            {proj.title}
                          </span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                            {proj.impactBadge}
                          </span>
                        </div>
                        <span className="text-xs font-mono text-slate-500">
                          {proj.category} · {proj.year}
                        </span>
                      </div>

                      <p className="text-xs text-slate-700 leading-relaxed">
                        {proj.longDescription}
                      </p>

                      <ul className="space-y-1 pt-1">
                        {proj.highlights.map((h, i) => (
                          <li
                            key={i}
                            className="text-xs text-slate-600 flex items-start gap-2"
                          >
                            <span className="text-sky-600 font-bold">•</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                        <span className="text-[11px] font-mono text-slate-500">
                          {proj.tech.join(", ")}
                        </span>
                        {proj.links && proj.links.length > 0 && (
                          <div className="flex items-center gap-3 no-print">
                            {proj.links.map((l) => (
                              <a
                                key={l.url}
                                href={l.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 hover:underline"
                              >
                                <span>{l.label}</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-700 shrink-0">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
                      Education
                    </div>
                    <div className="text-sm font-semibold text-slate-900">
                      {PROFILE.degree}
                    </div>
                    <div className="text-xs text-slate-600">
                      {PROFILE.institution}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
                      Availability
                    </div>
                    <div className="text-sm font-semibold text-slate-900">
                      {PROFILE.statusText}
                    </div>
                    <div className="text-xs text-slate-600">
                      Academic: {PROFILE.academicEmail}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
