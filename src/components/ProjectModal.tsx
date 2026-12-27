import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  X,
} from "lucide-react";
import { Project, ProjectLink } from "../types";
import { SPRING_TACTILE } from "../lib/designTokens";
import { buildShareableProjectUrl } from "../lib/deepLinks";
import type { ToastKind } from "./ToastShelf";

interface ProjectModalProps {
  project: Project | null;
  projects: Project[];
  onSelectProject: (project: Project) => void;
  onClose: () => void;
  onNotify?: (text: string, kind: ToastKind) => void;
}

function getActionLabel(link: ProjectLink): string {
  if (link.kind === "github") return "View Repo on GitHub";
  if (link.kind === "live") return "Open Live Demo";
  if (link.kind === "apk") return "GitHub Release APK";
  return link.label;
}

function LinkIcon({ kind }: { kind: ProjectLink["kind"] }) {
  if (kind === "apk") {
    return <Download className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />;
  }
  if (kind === "github") {
    return <Github className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />;
  }
  return <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />;
}

function ArchitectureFlowSvg({ projectId }: { projectId: string }) {
  const nodes =
    projectId === "pillsync"
      ? [
          { step: "01", title: "Camera / HEIC / PDF", sub: "Pre-OCR blur check" },
          { step: "02", title: "Worker + Gemini 3", sub: "18s failover chain" },
          { step: "03", title: "7-Script Templates", sub: "Number-lock check" },
          { step: "04", title: "IndexedDB + Alarms", sub: "Capacitor 8 APK" },
        ]
      : [
          { step: "01", title: "8-Slot Part Pick", sub: "105-SKU JSON catalog" },
          { step: "02", title: "compatibilityEngine", sub: "Socket / DDR / PSU" },
          { step: "03", title: "partComparison.ts", sub: "4-way INR / USD" },
          { step: "04", title: "Verified Build", sub: "11 node:test suites" },
        ];

  return (
    <svg
      viewBox="0 0 760 150"
      role="img"
      aria-label={`${projectId} architecture flow diagram`}
      className="w-full h-auto block"
    >
      {nodes.map((node, idx) => {
        const x = 10 + idx * 188;
        return (
          <g key={node.step}>
            <rect
              x={x}
              y={24}
              width={168}
              height={102}
              rx={12}
              fill="var(--surface)"
              stroke="var(--border)"
              strokeWidth="1.5"
            />
            <text
              x={x + 14}
              y={48}
              fill="var(--accent)"
              fontSize="11"
              fontWeight="700"
              fontFamily="Space Grotesk, sans-serif"
            >
              {node.step}
            </text>
            <text
              x={x + 14}
              y={74}
              fill="var(--ink)"
              fontSize="13"
              fontWeight="700"
              fontFamily="Space Grotesk, sans-serif"
            >
              {node.title}
            </text>
            <text
              x={x + 14}
              y={96}
              fill="var(--ink-muted)"
              fontSize="11"
              fontFamily="Space Grotesk, sans-serif"
            >
              {node.sub}
            </text>
            {idx < nodes.length - 1 && (
              <path
                d={`M ${x + 170} 75 H ${x + 186}`}
                stroke="var(--border)"
                strokeWidth="1.5"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Reusable native <dialog> case-study modal adhering strictly to DESIGN.md. */
export default function ProjectModal({
  project,
  projects,
  onSelectProject,
  onClose,
  onNotify,
}: ProjectModalProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [mediaMode, setMediaMode] = useState<"screenshot" | "flow">("screenshot");
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const gallery =
    project?.gallery && project.gallery.length > 0
      ? project.gallery
      : project?.image
        ? [
            {
              label: "Overview",
              src: project.image,
              alt: project.imageAlt || project.title,
            },
          ]
        : [];
  const activeMedia = gallery[galleryIndex] || gallery[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      setMediaMode("screenshot");
      setGalleryIndex(0);
      setCopiedLink(false);
      if (!dialog.open) {
        previousFocusRef.current = document.activeElement as HTMLElement | null;
        document.body.style.overflow = "hidden";
        dialog.showModal();
        window.requestAnimationFrame(() => {
          closeBtnRef.current?.focus();
        });
      }
    } else if (dialog.open) {
      dialog.close();
      document.body.style.overflow = "";
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  useEffect(() => {
    if (!project || mediaMode !== "screenshot" || gallery.length < 2) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setGalleryIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setGalleryIndex((prev) => (prev + 1) % gallery.length);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, mediaMode, gallery.length]);

  const currentIndex = project
    ? Math.max(
        0,
        projects.findIndex((p) => p.id === project.id)
      )
    : 0;
  const totalProjects = projects.length;

  const stepProject = (delta: number) => {
    if (totalProjects < 2) return;
    const nextIdx = (currentIndex + delta + totalProjects) % totalProjects;
    const next = projects[nextIdx];
    if (next) onSelectProject(next);
  };

  const hasWriteup = Boolean(
    project &&
      project.longDescription.trim().length > 0 &&
      project.highlights.length > 0
  );

  const handleCopyProjectLink = async () => {
    if (!project) return;
    const url = buildShareableProjectUrl(window.location.origin, project.id);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      onNotify?.(
        `Copied direct link to ${project.title} — share it right to this case study.`,
        "success"
      );
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      onNotify?.(
        "Clipboard blocked here — the browser URL bar already holds this case study link.",
        "error"
      );
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="case-study-dialog m-auto w-[calc(100%-24px)] sm:w-full max-w-3xl max-h-[90vh] p-0 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] shadow-none overflow-y-auto"
    >
      {project && (
        <motion.div
          key={project.id}
          initial={
            prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.99 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={prefersReducedMotion ? { duration: 0 } : SPRING_TACTILE}
          className="flex flex-col"
        >
          {/* Sticky Header Bar with Prev / Next Stepper, Copy Link & Close */}
          <div className="sticky top-0 z-10 px-6 py-4 bg-[var(--surface)] border-b-[1.5px] border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepProject(-1)}
                disabled={totalProjects < 2}
                aria-label="Previous project case study"
                className="inline-flex items-center gap-1 px-3 py-1 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-xs font-bold text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors cursor-pointer disabled:opacity-40"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Prev</span>
              </button>

              <span className="px-2 text-xs font-bold tabular-nums text-[var(--ink-muted)]">
                0{currentIndex + 1} / 0{totalProjects}
              </span>

              <button
                type="button"
                onClick={() => stepProject(1)}
                disabled={totalProjects < 2}
                aria-label="Next project case study"
                className="inline-flex items-center gap-1 px-3 py-1 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-xs font-bold text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors cursor-pointer disabled:opacity-40"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyProjectLink}
                aria-label={`Copy direct link to ${project.title}`}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-xs font-bold text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors cursor-pointer"
              >
                {copiedLink ? (
                  <Check className="w-4 h-4 text-[var(--status-ok)]" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                )}
                <span>{copiedLink ? "Copied!" : "Copy Link"}</span>
              </button>

              <button
                ref={closeBtnRef}
                type="button"
                autoFocus
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center gap-2 px-3 py-1 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-xs font-bold text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors cursor-pointer"
              >
                <span>Esc</span>
                <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Title, Role/Year Metadata & Stack Tags */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[var(--ink-muted)] tabular-nums">
                <span>{project.category}</span>
                <span>Sole Engineer · {project.year}</span>
              </div>

              <h3
                id="project-modal-title"
                className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[var(--ink)]"
              >
                {project.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-1 rounded-[12px] border border-[var(--ink-muted)]/30 bg-[var(--surface)]/70 text-xs font-normal text-[var(--ink-muted)] tabular-nums"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Screenshot / Inline SVG Flow Toggle */}
            <div className="rounded-[12px] border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
              <div className="px-4 py-2 border-b border-[var(--border)] flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[var(--ink-muted)]">
                  System Artifact
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMediaMode("screenshot")}
                    aria-pressed={mediaMode === "screenshot"}
                    className={`px-3 py-1 rounded-[12px] border text-xs font-bold cursor-pointer transition-colors ${
                      mediaMode === "screenshot"
                        ? "border-[var(--border)] bg-[var(--accent)] text-[var(--on-accent)]"
                        : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)]"
                    }`}
                  >
                    Screenshot
                  </button>
                  <button
                    type="button"
                    onClick={() => setMediaMode("flow")}
                    aria-pressed={mediaMode === "flow"}
                    className={`px-3 py-1 rounded-[12px] border text-xs font-bold cursor-pointer transition-colors ${
                      mediaMode === "flow"
                        ? "border-[var(--border)] bg-[var(--accent)] text-[var(--on-accent)]"
                        : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)]"
                    }`}
                  >
                    Flow Diagram
                  </button>
                </div>
              </div>

              {mediaMode === "screenshot" && activeMedia ? (
                <div className="p-4 bg-[#0C0D0C] space-y-3">
                  {gallery.length > 1 && (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div
                        role="tablist"
                        aria-label={`${project.title} screenshots`}
                        className="flex flex-wrap gap-2"
                      >
                        {gallery.map((item, idx) => (
                          <button
                            key={item.src}
                            type="button"
                            role="tab"
                            aria-selected={idx === galleryIndex}
                            onClick={() => setGalleryIndex(idx)}
                            className={`px-3 py-1 rounded-[12px] border text-xs font-bold cursor-pointer transition-colors ${
                              idx === galleryIndex
                                ? "border-[#FAF9F7] bg-[var(--accent)] text-[var(--on-accent)]"
                                : "border-[#2A2E2A] bg-[#161816] text-[#929690] hover:text-[#F4F3EE]"
                            }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#929690] tabular-nums">
                          {galleryIndex + 1} / {gallery.length}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setGalleryIndex(
                              (prev) => (prev - 1 + gallery.length) % gallery.length
                            )
                          }
                          aria-label="Previous screenshot"
                          className="p-1 rounded-[12px] border border-[#2A2E2A] bg-[#161816] text-[#F4F3EE] hover:border-[var(--accent)] cursor-pointer transition-colors"
                        >
                          <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setGalleryIndex((prev) => (prev + 1) % gallery.length)
                          }
                          aria-label="Next screenshot"
                          className="p-1 rounded-[12px] border border-[#2A2E2A] bg-[#161816] text-[#F4F3EE] hover:border-[var(--accent)] cursor-pointer transition-colors"
                        >
                          <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="aspect-[16/10] w-full rounded-[12px] overflow-hidden border border-[#2A2E2A]">
                    <img
                      src={activeMedia.src}
                      alt={activeMedia.alt}
                      width={1600}
                      height={1000}
                      className="w-full h-full object-contain object-center block"
                    />
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-[var(--bg)]">
                  <ArchitectureFlowSvg projectId={project.id} />
                </div>
              )}
            </div>

            {hasWriteup ? (
              /* Concise Problem -> Architecture -> Trade-offs -> Verification */
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-[0.04em] text-[var(--accent)]">
                    Problem
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                    {project.challenge}
                  </p>
                </div>

                <div className="p-4 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-[0.04em] text-[var(--accent)]">
                    Architecture
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                    {project.longDescription}
                  </p>
                </div>

                <div className="p-4 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-[0.04em] text-[var(--accent)]">
                    Trade-offs
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                    {project.tradeOffs || project.highlights[0]}
                  </p>
                </div>

                <div className="p-4 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-[0.04em] text-[var(--accent)]">
                    Verification
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--ink-muted)] tabular-nums">
                    {project.verification || project.impactBadge}
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-6 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] text-sm leading-relaxed text-[var(--ink)]">
                This write-up is still on the workbench. Hit the live build or
                email me and I&apos;ll walk you through the code in two minutes.
              </div>
            )}
          </div>

          {/* Footer Direct Action Links */}
          {project.links && project.links.length > 0 && (
            <div className="px-6 py-4 border-t border-[var(--border)] bg-[var(--surface)] flex flex-wrap gap-2">
              {project.links.map((link) => {
                const isPrimary = link.kind === "live" || link.kind === "apk";
                return (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-[12px] border border-[var(--border)] text-xs font-bold transition-colors ${
                      isPrimary
                        ? "bg-[var(--accent)] text-[var(--on-accent)]"
                        : "bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)]"
                    }`}
                  >
                    <LinkIcon kind={link.kind} />
                    <span>{getActionLabel(link)}</span>
                  </a>
                );
              })}
            </div>
          )}
        </motion.div>
      )}
    </dialog>
  );
}
