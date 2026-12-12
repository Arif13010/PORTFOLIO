import { useState, type ReactNode } from "react";
import { motion } from "motion/react";

export interface DockItem {
  id: string;
  label: string;
  icon: ReactNode;
  active?: boolean;
  onClick: () => void;
}

interface FloatingDockProps {
  items: DockItem[];
  isLight: boolean;
  prefersReducedMotion: boolean;
}

export default function FloatingDock({
  items,
  isLight,
  prefersReducedMotion,
}: FloatingDockProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const dockBg = isLight
    ? "bg-[#FAF8F4]/92 border-[#0D0D0C]/12 shadow-[0_8px_28px_rgba(13,13,12,0.08)]"
    : "bg-[#161614]/92 border-[#F4F1EA]/12 shadow-[0_12px_32px_rgba(0,0,0,0.45)]";
  const itemBase = isLight
    ? "text-[#5A554E] hover:text-[#0D0D0C] hover:bg-[#EAE5DC]"
    : "text-[#A8A298] hover:text-[#F4F1EA] hover:bg-[#21201D]";
  const activeClass = isLight
    ? "bg-[#0D0D0C] text-[#F4F1EA]"
    : "bg-[#F4F1EA] text-[#0D0D0C]";
  const tooltipBg = isLight
    ? "bg-[#0D0D0C] text-[#F4F1EA]"
    : "bg-[#F4F1EA] text-[#0D0D0C]";

  return (
    <nav
      aria-label="Quick dock navigation"
      className={`no-print hidden lg:flex fixed bottom-5 left-1/2 -translate-x-1/2 z-40 items-center gap-1.5 px-2.5 py-2 rounded-2xl border backdrop-blur-md ${dockBg}`}
    >
      {items.map((item, idx) => {
        const isHovered = hoveredIndex === idx;
        const isNeighbor =
          hoveredIndex !== null && Math.abs(hoveredIndex - idx) === 1;
        const scale = prefersReducedMotion
          ? 1
          : isHovered
            ? 1.16
            : isNeighbor
              ? 1.06
              : 1;

        return (
          <div key={item.id} className="relative flex flex-col items-center">
            {isHovered && (
              <span
                role="tooltip"
                className={`pointer-events-none absolute -top-9 px-2.5 py-1 rounded-md font-mono text-xs whitespace-nowrap ${tooltipBg}`}
              >
                {item.label}
              </span>
            )}
            <motion.button
              type="button"
              onClick={item.onClick}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              onFocus={() => setHoveredIndex(idx)}
              onBlur={() => setHoveredIndex(null)}
              aria-label={item.label}
              aria-current={item.active ? "page" : undefined}
              animate={{ scale }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className={`h-10 w-10 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                item.active ? activeClass : itemBase
              }`}
            >
              {item.icon}
            </motion.button>
          </div>
        );
      })}
    </nav>
  );
}
