import { useEffect, useRef, useState } from "react";

interface AnimatedCursorProps {
  prefersReducedMotion: boolean;
}

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, h1, h2';

/**
 * Viewport-tracked diamond-to-square cursor with mix-blend-mode: difference,
 * active only on desktop fine-pointer devices when reduced motion is off.
 */
export default function AnimatedCursor({
  prefersReducedMotion,
}: AnimatedCursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") {
      setEnabled(false);
      return;
    }

    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const hovering = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      setIsHovering(hovering);
    };

    const onMouseLeave = () => setIsVisible(false);

    const tick = () => {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;

      const el = cursorRef.current;
      if (el) {
        el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="no-print pointer-events-none fixed top-0 left-0 z-[90] mix-blend-difference"
      style={{
        opacity: isVisible ? 1 : 0,
        transition: "opacity 160ms ease",
      }}
    >
      <div
        className="w-5 h-5 border-[1.5px] border-white transition-[transform,background-color] duration-200 ease-out"
        style={{
          transform: isHovering
            ? "rotate(0deg) scale(2.1)"
            : "rotate(45deg) scale(1)",
          backgroundColor: isHovering ? "#ffffff" : "transparent",
        }}
      />
    </div>
  );
}
