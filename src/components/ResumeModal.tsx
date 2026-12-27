import { useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ExternalLink, Printer, X } from "lucide-react";
import { PROFILE, PROJECTS, SKILL_PILLARS } from "../data";
import { useDialogFocus } from "../lib/useDialogFocus";
import { SPRING_TACTILE } from "../lib/designTokens";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/** Accessible single-sheet ATS resume modal styled strictly with DESIGN.md tokens. */
export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useDialogFocus(isOpen, dialogRef, onClose, closeBtnRef);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8 bg-black/60 overflow-y-auto">
          <div className="fixed inset-0 no-print" onClick={onClose} />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            tabIndex={-1}
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8, scale: 0.98 }
            }
            transition={prefersReducedMotion ? { duration: 0 } : SPRING_TACTILE}
            className="print-only-sheet relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[12px] bg-[#FFFFFF] text-[#111110] border-[1.5px] border-[#111110]"
          >
            {/* Top Toolbar (Hidden when printing) */}
            <div className="no-print sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-[#F2EFE9] border-b-[1.5px] border-[#111110]">
              <span className="text-xs font-bold uppercase tracking-[0.04em] text-[#111110]">
                Resume Sheet · Print or Save PDF
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-[12px] border-[1.5px] border-[#111110] bg-[#111110] text-[#FAF9F7] text-xs font-bold cursor-pointer"
                >
                  <Printer className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="p-2 rounded-[12px] border-[1.5px] border-[#111110] bg-[#FFFFFF] text-[#111110] cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Resume Sheet Content */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-[1.5px] border-[#111110] pb-4">
                <div>
                  <h2
                    id="resume-modal-title"
                    className="text-2xl sm:text-3xl font-bold tracking-[-0.02em]"
                  >
                    {PROFILE.name}
                  </h2>
                  <p className="text-sm font-medium text-[#57544E] mt-1">
                    {PROFILE.headlineRole}
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-col sm:items-end gap-x-4 gap-y-1 text-xs font-medium tabular-nums">
                  <span>{PROFILE.location}</span>
                  <a href={`mailto:${PROFILE.email}`} className="underline">
                    {PROFILE.email}
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    github.com/{PROFILE.handle}
                  </a>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.04em] text-[#57544E]">
                  Profile
                </h3>
                <p className="text-sm leading-relaxed">
                  B.E. Computer Science &amp; Engineering student building
                  full-stack TypeScript web applications, Capacitor Android
                  utilities, and practical software tools verified by automated
                  unit tests.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.04em] text-[#57544E]">
                  Technical Stack
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 rounded-[12px] overflow-hidden border-[1.5px] border-[#111110]">
                  {SKILL_PILLARS.map((pillar, idx) => (
                    <div
                      key={pillar.id}
                      className={`p-4 ${idx % 2 === 0 ? "sm:border-r-[1.5px]" : ""} ${
                        idx < 2
                          ? "border-b-[1.5px]"
                          : idx === 2
                            ? "border-b-[1.5px] sm:border-b-0"
                            : ""
                      } border-[#111110]`}
                    >
                      <div className="text-xs font-bold mb-1">
                        {pillar.title.replace(/^\d+\s*\/\s*/, "")}
                      </div>
                      <div className="text-xs text-[#57544E]">
                        {pillar.tags.join(" · ")}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-[0.04em] text-[#57544E]">
                  Projects
                </h3>
                <div className="divide-y-[1.5px] divide-[#111110] border-y-[1.5px] border-[#111110]">
                  {PROJECTS.map((proj) => (
                    <div key={proj.id} className="py-4 space-y-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <span className="text-sm font-bold">{proj.title}</span>
                          <span className="text-xs font-bold text-[#B82E00]">
                            {proj.impactBadge}
                          </span>
                        </div>
                        <span className="text-xs text-[#57544E] tabular-nums">
                          {proj.tech.slice(0, 5).join(" · ")}
                        </span>
                      </div>

                      <p className="text-xs leading-relaxed text-[#57544E]">
                        {proj.description}
                      </p>

                      {proj.links && proj.links.length > 0 && (
                        <div className="flex flex-wrap gap-4 pt-1 text-xs font-medium">
                          {proj.links.map((l) => (
                            <a
                              key={l.url}
                              href={l.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 underline"
                            >
                              <span>{l.label}</span>
                              <ExternalLink
                                className="w-4 h-4"
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-medium tabular-nums">
                <div>
                  <span className="font-bold">{PROFILE.institution}</span> ·{" "}
                  {PROFILE.degree}
                </div>
                <div className="text-[#57544E]">
                  2024 – {PROFILE.graduationYear}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
