import { type ReactNode } from "react";

interface StaticSpatialFallbackProps {
  isLight: boolean;
}

/** Lightweight decorative SVG grid backdrop shown while 3D loads or when WebGL is unavailable. */
export default function StaticSpatialFallback({
  isLight,
  children,
}: StaticSpatialFallbackProps & { children?: ReactNode }) {
  const strokeColor = isLight ? "rgba(17,17,16,0.06)" : "rgba(244,241,234,0.06)";

  return (
    <div
      aria-hidden="true"
      className="no-print fixed inset-0 w-full h-full z-[1] pointer-events-none overflow-hidden"
    >
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="editorial-coord-grid"
            width="96"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 96 0 L 0 0 0 96"
              fill="none"
              stroke={strokeColor}
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#editorial-coord-grid)" />
      </svg>
      {children}
    </div>
  );
}
