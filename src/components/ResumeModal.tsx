import { useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X, Printer, ExternalLink } from "lucide-react";
import { PROFILE, PROJECTS, SKILL_PILLARS } from "../data";
import { useDialogFocus } from "../lib/useDialogFocus";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/** Accessible single-sheet ATS resume modal styled in crisp paper/ink. */
export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useDialogFocus(isOpen, dialogRef, onClose, closeBtnRef);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 pointer-events-auto bg-[#171717]/50 backdrop-blur-[2px] overflow-y-auto">
          <div className="fixed inset-0 no-print" onClick={onClose} />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            tabIndex={-1}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="print-only-sheet relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FFFFFF] text-[#171717] border border-[#171717]/15 shadow-[0_16px_48px_rgba(0,0,0,0.12)]"
          >
            {/* Top Toolbar (Hidden when printing) */}
            <div className="no-print sticky top-0 z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#FAFAFA] border-b border-[#171717]/10">
              <div className="flex items-center gap-2 font-mono text-xs min-w-0">
                <span
                  className="h-2 w-2 rounded-full bg-[#2563EB] shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate text-[#525252]">
                  Resume sheet
                  <span className="hidden sm:inline"> · Print or save PDF</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#171717] hover:bg-[#2E2E2E] text-[#FFFFFF] text-xs font-medium transition-colors cursor-pointer"
                >
                  <Printer className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="h-9 w-9 rounded-lg border border-[#171717]/15 bg-white hover:bg-[#F4F4F5] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Resume Sheet Content */}
            <div className="p-6 sm:p-10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#171717]/15 pb-5">
                <div>
                  <h2
                    id="resume-modal-title"
                    className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em]"
                  >
                    {PROFILE.name}
                  </h2>
                  <p className="text-sm font-medium text-[#525252] mt-1">
                    {PROFILE.headlineRole}
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-col sm:items-end gap-x-4 gap-y-1 text-xs font-mono text-[#171717]">
                  <span>{PROFILE.location}</span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="hover:text-[#2563EB]"
                  >
                    {PROFILE.email}
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#2563EB]"
                  >
                    github.com/{PROFILE.handle}
                  </a>
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-mono text-xs text-[#737373]">Profile</h3>
                <p className="text-sm leading-relaxed text-[#171717]">
                  B.E. Computer Science &amp; Engineering student building full-stack
                  TypeScript web applications, Capacitor Android utilities, and
                  practical software tools verified by automated unit tests.
                </p>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-mono text-xs text-[#737373]">
                  Technical stack
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 rounded-xl overflow-hidden border border-[#171717]/10">
                  {SKILL_PILLARS.map((pillar, idx) => (
                    <div
                      key={pillar.id}
                      className={`p-3.5 ${
                        idx % 2 === 0 ? "sm:border-r" : ""
                      } ${
                        idx < 2 ? "border-b" : idx === 2 ? "border-b sm:border-b-0" : ""
                      } border-[#171717]/10`}
                    >
                      <div className="text-xs font-semibold mb-1">
                        {pillar.title}
                      </div>
                      <div className="text-xs text-[#525252] font-mono">
                        {pillar.tags.join(" · ")}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-mono text-xs text-[#737373]">Projects</h3>
                <div className="divide-y divide-[#171717]/10 border-y border-[#171717]/10">
                  {PROJECTS.map((proj) => (
                    <div key={proj.id} className="py-4 space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2.5">
                          <span className="text-sm font-semibold">
                            {proj.title}
                          </span>
                          <span className="font-mono text-xs font-medium text-[#2563EB]">
                            {proj.impactBadge}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-[#525252]">
                          {proj.category} · {proj.year}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[#171717]">
                        {proj.longDescription}
                      </p>
                      <ul className="space-y-1 pt-1">
                        {proj.highlights.map((h, i) => (
                          <li
                            key={i}
                            className="text-xs text-[#525252] flex items-start gap-2"
                          >
                            <span
                              className="font-mono text-[#2563EB]"
                              aria-hidden="true"
                            >
                              -
                            </span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5">
                        <span className="font-mono text-xs text-[#737373]">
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
                                className="inline-flex items-center gap-1 font-mono text-xs text-[#171717] hover:text-[#2563EB]"
                              >
                                <span>{l.label}</span>
                                <ExternalLink
                                  className="h-3.5 w-3.5"
                                  strokeWidth={1.5}
                                  aria-hidden="true"
                                />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#171717]/15">
                <div>
                  <span className="font-mono text-xs text-[#737373] block">
                    Education
                  </span>
                  <div className="text-sm font-semibold mt-0.5">
                    {PROFILE.degree}
                    {PROFILE.graduationYear ? ` (${PROFILE.graduationYear})` : ""}
                  </div>
                  <div className="text-xs text-[#525252]">
                    {PROFILE.institution}
                  </div>
                </div>
                <div>
                  <span className="font-mono text-xs text-[#737373] block">
                    Status &amp; location
                  </span>
                  <div className="text-sm font-semibold mt-0.5">
                    {PROFILE.statusText}
                  </div>
                  <div className="text-xs font-mono text-[#525252]">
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
