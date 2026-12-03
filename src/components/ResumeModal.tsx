import { AnimatePresence, motion } from "motion/react";
import { X, Printer, ExternalLink } from "lucide-react";
import { PROFILE, PROJECTS, SKILL_PILLARS } from "../data";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/** Clean ATS-friendly single-sheet resume modal styled in archival ink/paper. */
export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 pointer-events-auto bg-[#111110]/65 backdrop-blur-xs overflow-y-auto"
        >
          <div className="fixed inset-0 no-print" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
            className="print-only-sheet relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#FFFFFF] text-[#111110] border border-[#111110] shadow-2xl"
          >
            {/* Top Toolbar (Hidden when printing) */}
            <div className="no-print sticky top-0 z-20 flex items-center justify-between px-6 py-3.5 bg-[#F4F1EA] border-b border-[#111110]/15">
              <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.15em]">
                <span className="h-2 w-2 bg-[#FF4D1F]" />
                <span>Resume Sheet · Print / Save as PDF</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#111110] hover:bg-[#FF4D1F] text-[#F4F1EA] font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print PDF</span>
                </button>
                <button
                  onClick={onClose}
                  aria-label="Close resume"
                  className="h-8 w-8 border border-[#111110]/20 bg-white hover:bg-[#111110] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Resume Sheet Content */}
            <div className="p-6 sm:p-10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#111110] pb-5">
                <div>
                  <h2
                    id="resume-modal-title"
                    className="text-3xl sm:text-4xl font-bold tracking-[-0.03em]"
                  >
                    {PROFILE.name}
                  </h2>
                  <p className="text-sm font-medium text-[#676259] mt-1">
                    {PROFILE.headlineRole}
                  </p>
                </div>

                <div className="flex flex-wrap sm:flex-col sm:items-end gap-x-4 gap-y-1 text-xs font-mono text-[#111110]">
                  <span>{PROFILE.location}</span>
                  <a href={`mailto:${PROFILE.email}`} className="hover:text-[#FF4D1F]">
                    {PROFILE.email}
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FF4D1F]"
                  >
                    github.com/{PROFILE.handle}
                  </a>
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#676259]">
                  Profile
                </h3>
                <p className="text-sm leading-relaxed text-[#111110]">
                  B.E. Computer Science &amp; Engineering student building full-stack TypeScript web
                  applications, Capacitor Android utilities, and grounded AI integrations. Focused on
                  deterministic domain logic paired with verifiable tests.
                </p>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#676259]">
                  Technical Stack
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#111110]/15">
                  {SKILL_PILLARS.map((pillar) => (
                    <div
                      key={pillar.id}
                      className="p-3.5 border-r border-b border-[#111110]/15"
                    >
                      <div className="text-xs font-bold mb-1">{pillar.title}</div>
                      <div className="text-[11px] text-[#676259] font-mono">
                        {pillar.tags.join(" · ")}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#676259]">
                  Projects
                </h3>
                <div className="divide-y divide-[#111110]/15 border-y border-[#111110]/15">
                  {PROJECTS.map((proj) => (
                    <div key={proj.id} className="py-4 space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2.5">
                          <span className="text-sm font-bold">{proj.title}</span>
                          <span className="font-mono text-[11px] text-[#FF4D1F]">
                            {proj.impactBadge}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-[#676259]">
                          {proj.category} · {proj.year}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[#111110]">
                        {proj.longDescription}
                      </p>
                      <ul className="space-y-1 pt-1">
                        {proj.highlights.map((h, i) => (
                          <li
                            key={i}
                            className="text-xs text-[#423F39] flex items-start gap-2"
                          >
                            <span className="font-mono text-[#FF4D1F]">-</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5">
                        <span className="font-mono text-[10px] text-[#676259]">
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
                                className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#111110] hover:text-[#FF4D1F]"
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#111110]">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#676259] block">
                    Education
                  </span>
                  <div className="text-sm font-bold mt-0.5">{PROFILE.degree}</div>
                  <div className="text-xs text-[#676259]">{PROFILE.institution}</div>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#676259] block">
                    Status &amp; Contact
                  </span>
                  <div className="text-sm font-bold mt-0.5">{PROFILE.statusText}</div>
                  <div className="text-xs font-mono text-[#676259]">
                    {PROFILE.academicEmail}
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
