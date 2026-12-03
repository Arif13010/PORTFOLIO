import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/** Desktop-only precision magnetic cursor inspired by Awwwards motion portfolios. */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const springX = useSpring(rawX, { stiffness: 460, damping: 34, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 460, damping: 34, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest("[data-cursor]") as HTMLElement | null;
      setCursorLabel(cursorTarget?.getAttribute("data-cursor") || null);
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [rawX, rawY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="no-print fixed top-0 left-0 z-[90] pointer-events-none select-none hidden lg:flex items-center justify-center"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      {cursorLabel ? (
        <motion.div
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: isPressed ? 0.92 : 1, opacity: 1 }}
          transition={{ duration: 0.16, ease: [0.19, 1, 0.22, 1] }}
          className="px-2.5 py-1 bg-[#FF4D1F] text-[#F4F1EA] font-mono text-[10px] font-medium uppercase tracking-[0.14em] whitespace-nowrap shadow-md"
        >
          {cursorLabel}
        </motion.div>
      ) : (
        <motion.div
          animate={{
            scale: isPressed ? 0.75 : 1,
          }}
          transition={{ duration: 0.14 }}
          className="flex items-center justify-center w-6 h-6 border border-[#FF4D1F]/70 rounded-full"
        >
          <span className="w-1.5 h-1.5 bg-[#FF4D1F] rounded-full" />
        </motion.div>
      )}
    </motion.div>
  );
}
