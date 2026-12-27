import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Copy,
  FileText,
  Palette,
  Search,
  X,
} from "lucide-react";
import { SPRING_TACTILE, type SkinId } from "../lib/designTokens";
import { useDialogFocus } from "../lib/useDialogFocus";

export interface CommandAction {
  id: string;
  label: string;
  group: "Jump" | "Inspect" | "Action";
  hint: string;
  keywords: string;
  kind: "jump" | "inspect" | "copy" | "resume" | "skin";
  onSelect: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  skin: SkinId;
  onClose: () => void;
  onJumpToSection: (sectionId: string) => void;
  onInspectProjectById: (projectId: string) => void;
  onOpenResume: () => void;
  onCopyEmail: () => void;
  onToggleSkin: () => void;
}

function ActionIcon({ kind }: { kind: CommandAction["kind"] }) {
  if (kind === "copy") {
    return <Copy className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />;
  }
  if (kind === "resume") {
    return <FileText className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />;
  }
  if (kind === "skin") {
    return <Palette className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />;
  }
  return <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />;
}

export default function CommandPalette({
  isOpen,
  skin,
  onClose,
  onJumpToSection,
  onInspectProjectById,
  onOpenResume,
  onCopyEmail,
  onToggleSkin,
}: CommandPaletteProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  useDialogFocus(isOpen, dialogRef, onClose, inputRef);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setActiveIndex(0);
    }
  }, [isOpen]);

  const actions: CommandAction[] = useMemo(
    () => [
      {
        id: "jump-rigforge",
        label: "Jump to RigForge AI",
        group: "Jump",
        hint: "Stage 01",
        keywords: "rigforge pc builder compatibility stage work",
        kind: "jump",
        onSelect: () => {
          onClose();
          onJumpToSection("stage-rigforge");
        },
      },
      {
        id: "jump-pillsync",
        label: "Jump to PillSync",
        group: "Jump",
        hint: "Stage 02",
        keywords: "pillsync android ocr prescriptions stage work",
        kind: "jump",
        onSelect: () => {
          onClose();
          onJumpToSection("stage-pillsync");
        },
      },
      {
        id: "jump-stack",
        label: "Jump to Engineering Stack",
        group: "Jump",
        hint: "Stack",
        keywords: "stack skills typescript react node capacitor",
        kind: "jump",
        onSelect: () => {
          onClose();
          onJumpToSection("tech");
        },
      },
      {
        id: "jump-modules",
        label: "Jump to Core Modules",
        group: "Jump",
        hint: "GitHub",
        keywords: "modules sandbox compatibilityEngine partComparison proxy crypto",
        kind: "jump",
        onSelect: () => {
          onClose();
          onJumpToSection("modules");
        },
      },
      {
        id: "jump-timeline",
        label: "Jump to Timeline",
        group: "Jump",
        hint: "History",
        keywords: "timeline milestones education mcet releases",
        kind: "jump",
        onSelect: () => {
          onClose();
          onJumpToSection("milestones");
        },
      },
      {
        id: "jump-contact",
        label: "Jump to Contact",
        group: "Jump",
        hint: "Hire / Email",
        keywords: "contact email github internship footer",
        kind: "jump",
        onSelect: () => {
          onClose();
          onJumpToSection("contact");
        },
      },
      {
        id: "inspect-rigforge",
        label: "Inspect RigForge AI Case Study",
        group: "Inspect",
        hint: "?project=rigforge-ai",
        keywords: "case study modal rigforge inspect",
        kind: "inspect",
        onSelect: () => {
          onClose();
          onInspectProjectById("rigforge-ai");
        },
      },
      {
        id: "inspect-pillsync",
        label: "Inspect PillSync Case Study",
        group: "Inspect",
        hint: "?project=pillsync",
        keywords: "case study modal pillsync inspect",
        kind: "inspect",
        onSelect: () => {
          onClose();
          onInspectProjectById("pillsync");
        },
      },
      {
        id: "open-resume",
        label: "Open Resume",
        group: "Action",
        hint: "?resume=1",
        keywords: "resume cv pdf print ats",
        kind: "resume",
        onSelect: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: "copy-email",
        label: "Copy Email",
        group: "Action",
        hint: "syedaafaqarif2021@gmail.com",
        keywords: "copy email clipboard contact",
        kind: "copy",
        onSelect: () => {
          onClose();
          onCopyEmail();
        },
      },
      {
        id: "toggle-skin",
        label: `Toggle Skin (${skin === "industrial" ? "Switch to Hardware" : "Switch to Industrial"})`,
        group: "Action",
        hint: skin === "industrial" ? "Hardware" : "Industrial",
        keywords: "theme skin dark light industrial hardware",
        kind: "skin",
        onSelect: () => {
          onClose();
          onToggleSkin();
        },
      },
    ],
    [
      skin,
      onClose,
      onJumpToSection,
      onInspectProjectById,
      onOpenResume,
      onCopyEmail,
      onToggleSkin,
    ]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (activeIndex >= filtered.length) {
      setActiveIndex(0);
    }
  }, [filtered.length, activeIndex]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIndex]?.onSelect();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="no-print fixed inset-0 z-[85] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60">
          <div className="fixed inset-0" onClick={onClose} />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Quick jump command palette"
            tabIndex={-1}
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: -12, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -8, scale: 0.98 }
            }
            transition={prefersReducedMotion ? { duration: 0 } : SPRING_TACTILE}
            className="relative w-full max-w-xl rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] overflow-hidden"
          >
            {/* Search Input Header */}
            <div className="px-4 py-3 bg-[var(--surface)] border-b-[1.5px] border-[var(--border)] flex items-center gap-3">
              <Search
                className="w-4 h-4 shrink-0 text-[var(--ink-muted)]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to section, open case study, or run action..."
                aria-label="Filter quick actions"
                className="w-full bg-transparent text-sm font-medium text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick jump dialog"
                className="p-1 rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            {/* Action List */}
            <div
              role="listbox"
              aria-label="Quick jump commands"
              className="max-h-[60vh] overflow-y-auto divide-y-[1.5px] divide-[var(--border)]"
            >
              {filtered.length === 0 ? (
                <div className="p-6 text-sm text-[var(--ink-muted)]">
                  No matching route or command. Clear the filter or press Esc.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.onSelect}
                      className={`w-full px-4 py-3 flex items-center justify-between gap-4 text-left text-sm cursor-pointer transition-colors ${
                        active
                          ? "bg-[var(--accent)] text-[var(--on-accent)] font-bold"
                          : "bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--surface)]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-3 min-w-0">
                        <ActionIcon kind={item.kind} />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span
                        className={`text-xs tabular-nums shrink-0 ${
                          active
                            ? "text-[var(--on-accent)]"
                            : "text-[var(--ink-muted)]"
                        }`}
                      >
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2 bg-[var(--surface)] border-t-[1.5px] border-[var(--border)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)] tabular-nums">
              <span>Ctrl/Cmd+K or / to open · Enter to run</span>
              <span>Esc to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
