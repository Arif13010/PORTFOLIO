interface PortfolioBackgroundProps {
  isLight: boolean;
  scrollProgress: number;
  prefersReducedMotion: boolean;
}

/**
 * Monochrome geometric topographic & wireframe relief inspired by minimalist
 * dark editorial graphics, subtly scaling with scroll progress.
 */
export default function PortfolioBackground({
  isLight,
  scrollProgress,
  prefersReducedMotion,
}: PortfolioBackgroundProps) {
  const scale = prefersReducedMotion ? 1 : 1 + scrollProgress * 0.12;
  const strokeColor = isLight ? "rgba(24, 24, 27, 0.06)" : "rgba(244, 244, 245, 0.055)";
  const accentGlow = isLight
    ? "radial-gradient(60% 45% at 50% 10%, rgba(255, 77, 31, 0.05), transparent 72%)"
    : "radial-gradient(60% 45% at 50% 10%, rgba(255, 77, 31, 0.08), transparent 72%)";

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle Top Atmospheric Radial Wash */}
      <div
        className="absolute inset-0"
        style={{ background: accentGlow }}
      />

      {/* Monochrome Geometric Wireframe / Topographic Contours */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full will-change-transform transition-transform duration-150 ease-out"
        style={{ transform: `scale(${scale.toFixed(4)})` }}
      >
        <g fill="none" stroke={strokeColor} strokeWidth="1">
          {/* Concentric isometric ellipses */}
          <ellipse cx="1140" cy="220" rx="520" ry="280" transform="rotate(-14 1140 220)" />
          <ellipse cx="1140" cy="220" rx="420" ry="220" transform="rotate(-14 1140 220)" />
          <ellipse cx="1140" cy="220" rx="320" ry="160" transform="rotate(-14 1140 220)" />
          <ellipse cx="1140" cy="220" rx="220" ry="105" transform="rotate(-14 1140 220)" />

          {/* Lower-left geometric contour relief */}
          <ellipse cx="220" cy="760" rx="460" ry="230" transform="rotate(12 220 760)" />
          <ellipse cx="220" cy="760" rx="350" ry="170" transform="rotate(12 220 760)" />
          <ellipse cx="220" cy="760" rx="240" ry="110" transform="rotate(12 220 760)" />

          {/* Architectural hairline diagonals */}
          <line x1="0" y1="680" x2="1440" y2="180" strokeDasharray="4 8" />
          <line x1="0" y1="740" x2="1440" y2="240" strokeDasharray="2 10" />
        </g>
      </svg>
    </div>
  );
}
