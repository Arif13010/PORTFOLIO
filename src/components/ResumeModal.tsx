import { useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X, Printer, ExternalLink } from "lucide-react";
import { PROFILE, PROJECTS, SKILL_PILLARS } from "../data";
import { useDialogFocus } from "../lib/useDialogFocus";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/** Accessible single-sheet ATS resume modal styled in high-contrast ink/paper. */
export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useDialogFocus(isOpen, dialogRef, onClose, closeBtnRef);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 pointer-events-auto bg-[#1A1A1A]/60 overflow-y-auto">
          <div className="fixed inset-0 no-print" onClick={onClose} />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            tabIndex={-1}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="print-only-sheet relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#FFFFFF] text-[#1A1A1A] border border-[#1A1A1A]/25"
          >
            {/* Top Toolbar (Hidden when printing) */}
            <div className="no-print sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#F5EFEB] border-b border-[#1A1A1A]/16">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] min-w-0">
                <span className="h-2 w-2 bg-[#B59A73] shrink-0" aria-hidden="true" />
                <span className="truncate">
                  Resume Sheet<span className="hidden sm:inline"> · Print / Save as PDF</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1A1A1A] hover:bg-[#B59A73] hover:text-[#1A1A1A] text-[#F5EFEB] font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download / Print</span>
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="h-9 w-9 border border-[#1A1A1A]/25 bg-white hover:bg-[#1A1A1A] hover:text-[#F5EFEB] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Resume Sheet Content */}
            <div className="p-6 sm:p-10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#1A1A1A] pb-5">
                <div>
                  <h2
                    id="resume-modal-title"
                    className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em]"
                  >
                    {PROFILE.name}
                  </h2>
                  <p className="text-sm font-medium text-[#524E48] mt-1">
                    {PROFILE.headlineRole}
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-col sm:items-end gap-x-4 gap-y-1 text-xs font-mono text-[#1A1A1A]">
                  <span>{PROFILE.location}</span>
                  <a href={`mailto:${PROFILE.email}`} className="hover:text-[#7A613E]">
                    {PROFILE.email}
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#7A613E]"
                  >
                    github.com/{PROFILE.handle}
                  </a>
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-mono text-xs text-[#524E48]">
                  Profile
                </h3>
                <p className="text-sm leading-relaxed text-[#1A1A1A]">
                  B.E. Computer Science &amp; Engineering student building full-stack TypeScript web
                  applications, Capacitor Android utilities, and practical software tools verified by
                  automated unit tests.
                </p>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-mono text-xs text-[#524E48]">
                  Technical stack
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#1A1A1A]/16">
                  {SKILL_PILLARS.map((pillar) => (
                    <div
                      key={pillar.id}
                      className="p-3.5 border-r border-b border-[#1A1A1A]/16"
                    >
                      <div className="text-xs font-semibold mb-1">{pillar.title}</div>
                      <div className="text-xs text-[#524E48] font-mono">
                        {pillar.tags.join(" · ")}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-mono text-xs text-[#524E48]">
                  Projects
                </h3>
                <div className="divide-y divide-[#1A1A1A]/16 border-y border-[#1A1A1A]/16">
                  {PROJECTS.map((proj) => (
                    <div key={proj.id} className="py-4 space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2.5">
                          <span className="text-sm font-semibold">{proj.title}</span>
                          <span className="font-mono text-xs font-semibold text-[#7A613E]">
                            {proj.impactBadge}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-[#524E48]">
                          {proj.category} · {proj.year}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[#1A1A1A]">
                        {proj.longDescription}
                      </p>
                      <ul className="space-y-1 pt-1">
                        {proj.highlights.map((h, i) => (
                          <li
                            key={i}
                            className="text-xs text-[#3B3833] flex items-start gap-2"
                          >
                            <span className="font-mono text-[#7A613E]" aria-hidden="true">-</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5">
                        <span className="font-mono text-xs text-[#524E48]">
                          {proj.tech.join(" · ")}
                        </span>
                        {proj.links && proj.links.length > 0 && (
                          <div className="flex items-center gap-3 no-print">
                            {proj.links.map((l) => (
                              <a
                                key={l.url}
                                href={l.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-mono text-xs text-[#1A1A1A] hover:text-[#7A613E]"
                              >
                                <span>{l.label}</span>
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#1A1A1A]">
                <div>
                  <span className="font-mono text-xs text-[#524E48] block">
                    Education
                  </span>
                  <div className="text-sm font-semibold mt-0.5">
                    {PROFILE.degree}
                    {PROFILE.graduationYear ? ` (${PROFILE.graduationYear})` : ""}
                  </div>
                  <div className="text-xs text-[#524E48]">{PROFILE.institution}</div>
                </div>
                <div>
                  <span className="font-mono text-xs text-[#524E48] block">
                    Status &amp; contact
                  </span>
                  <div className="text-sm font-semibold mt-0.5">{PROFILE.statusText}</div>
                  <div className="text-xs font-mono text-[#524E48]">
                    {PROFILE.location}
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
