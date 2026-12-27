import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AlertCircle, Check, Download, Sliders, X } from "lucide-react";
import { SPRING_TACTILE } from "../lib/designTokens";

export type ToastKind = "success" | "download" | "skin" | "error";

export interface ToastMessage {
  id: string;
  text: string;
  kind: ToastKind;
}

interface ToastShelfProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

function ToastIcon({ kind }: { kind: ToastKind }) {
  if (kind === "download") {
    return (
      <Download
        className="w-4 h-4 shrink-0 text-[var(--accent)]"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    );
  }
  if (kind === "skin") {
    return (
      <Sliders
        className="w-4 h-4 shrink-0 text-[var(--accent)]"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    );
  }
  if (kind === "error") {
    return (
      <AlertCircle
        className="w-4 h-4 shrink-0 text-[var(--status-err)]"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    );
  }
  return (
    <Check
      className="w-4 h-4 shrink-0 text-[var(--status-ok)]"
      strokeWidth={1.75}
      aria-hidden="true"
    />
  );
}

export default function ToastShelf({ toasts, onDismiss }: ToastShelfProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className="no-print fixed z-[80] top-20 left-4 right-4 sm:top-auto sm:bottom-6 sm:left-auto sm:right-6 flex flex-col gap-2 sm:w-[384px] pointer-events-none"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout={!prefersReducedMotion}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 16, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8, scale: 0.96 }
            }
            transition={
              prefersReducedMotion ? { duration: 0 } : SPRING_TACTILE
            }
            className="pointer-events-auto relative overflow-hidden rounded-[12px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] p-4 flex items-start gap-3"
          >
            <div className="pt-0.5">
              <ToastIcon kind={toast.kind} />
            </div>
            <p className="text-sm font-medium leading-snug flex-1">
              {toast.text}
            </p>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="p-1 rounded-[12px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>

            {/* Thin Spring Countdown Bar */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: 4.2, ease: "linear" }}
                style={{ transformOrigin: "left center" }}
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent)]"
              />
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
