import { useState, useEffect, useRef, useCallback, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { Project } from "../types";

export interface ArcSlideCard {
  id: string;
  projectId: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  tag: string;
  image?: string;
  imageAlt?: string;
  kind: "image" | "pillsync-ocr" | "pillsync-offline";
}

export const SHIPPED_ARC_CARDS: ArcSlideCard[] = [
  {
    id: "rigforge-overview",
    projectId: "rigforge-ai",
    indexLabel: "01",
    title: "RigForge AI",
    subtitle: "Deterministic PC rules engine & ledger",
    tag: "Overview",
    image: "/projects/rigforge-ai.png",
    imageAlt: "RigForge AI landing hero and validation sequence",
    kind: "image",
  },
  {
    id: "rigforge-builder",
    projectId: "rigforge-ai",
    indexLabel: "02",
    title: "System Builder 8/8",
    subtitle: "Socket, clearance & PSU wattage check",
    tag: "Live Demo",
    image: "/projects/rigforge-demo.png",
    imageAlt: "RigForge AI 8-slot System Builder verified build view",
    kind: "image",
  },
  {
    id: "rigforge-catalog",
    projectId: "rigforge-ai",
    indexLabel: "03",
    title: "Compat Catalog",
    subtitle: "105 SKUs with compatibility filtering",
    tag: "Audit 100%",
    image: "/projects/rigforge-catalog.png",
    imageAlt: "RigForge AI parts catalog and build health meter",
    kind: "image",
  },
  {
    id: "pillsync-ocr",
    projectId: "pillsync",
    indexLabel: "04",
    title: "PillSync OCR",
    subtitle: "Gemini Vision + Tesseract.js fallback",
    tag: "7 Scripts",
    kind: "pillsync-ocr",
  },
  {
    id: "pillsync-offline",
    projectId: "pillsync",
    indexLabel: "05",
    title: "PillSync v1.6 APK",
    subtitle: "IndexedDB store & Capacitor local alarms",
    tag: "Android",
    kind: "pillsync-offline",
  },
];

interface ShippedCardsArcProps {
  isLight: boolean;
  prefersReducedMotion: boolean;
  activeProjectId: string;
  onActiveProjectChange: (projectId: string) => void;
  onInspectProject: (project: Project) => void;
  projects: Project[];
}

const CARD_COUNT = SHIPPED_ARC_CARDS.length;
const INITIAL_SLOT = 1;
const SLOT_RADIUS_WINDOW = 3; // Renders 7 continuous virtual slots (-3..+3 around center)
const AUTO_GLIDE_SPEED = 0.24; // Cards per second along the coastal arc

function wrapCardIndex(slot: number): number {
  return ((slot % CARD_COUNT) + CARD_COUNT) % CARD_COUNT;
}

function getArcMetrics(stageWidth: number) {
  if (stageWidth < 640) {
    return { cardWidth: 232, radius: 1050, stepDeg: 12.6 };
  }
  if (stageWidth < 1024) {
    return { cardWidth: 270, radius: 1380, stepDeg: 11.6 };
  }
  return { cardWidth: 300, radius: 1680, stepDeg: 11.0 };
}

export default function ShippedCardsArc({
  isLight,
  prefersReducedMotion,
  activeProjectId,
  onActiveProjectChange,
  onInspectProject,
  projects,
}: ShippedCardsArcProps) {
  const [baseSlot, setBaseSlot] = useState(INITIAL_SLOT);
  const [isPaused, setIsPaused] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const slotRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const stageWidthRef = useRef<number>(1080);

  // Continuous virtual arc state (never wraps DOM nodes across the center)
  const posRef = useRef<number>(prefersReducedMotion ? INITIAL_SLOT : INITIAL_SLOT - 1.15);
  const snapTargetRef = useRef<number | null>(prefersReducedMotion ? null : INITIAL_SLOT);
  const glideVelocityRef = useRef<number>(0);
  const isInViewRef = useRef<boolean>(false);
  const hasSweptInRef = useRef<boolean>(prefersReducedMotion);
  const isHoveredRef = useRef<boolean>(false);
  const isFocusedRef = useRef<boolean>(false);
  const pauseUntilRef = useRef<number>(0);

  // Pointer drag state
  const isDraggingRef = useRef<boolean>(false);
  const dragPointerIdRef = useRef<number | null>(null);
  const dragStartXRef = useRef<number>(0);
  const dragStartPosRef = useRef<number>(INITIAL_SLOT);
  const dragDistanceRef = useRef<number>(0);
  const lastMoveXRef = useRef<number>(0);
  const lastMoveTimeRef = useRef<number>(0);
  const dragReleaseVelocityRef = useRef<number>(0);

  const prevPropProjectIdRef = useRef<string>(activeProjectId);

  const applySlotToElement = useCallback(
    (el: HTMLButtonElement, slot: number, pos: number) => {
      const { radius, stepDeg } = getArcMetrics(stageWidthRef.current);
      const offset = slot - pos;
      const absOffset = Math.abs(offset);
      const angleDeg = offset * stepDeg;
      const angleRad = (angleDeg * Math.PI) / 180;

      // Circular coastal horizon arc: apex at center (0, 0), curving gently downward on flanks
      const x = radius * Math.sin(angleRad);
      const y = radius * (1 - Math.cos(angleRad));
      const scale = Math.max(0.84, 1 - absOffset * 0.036);

      let opacity: number;
      if (absOffset <= 1.85) {
        opacity = 1 - absOffset * 0.07;
      } else if (absOffset < 2.85) {
        opacity = (1 - 1.85 * 0.07) * Math.max(0, 1 - (absOffset - 1.85));
      } else {
        opacity = 0;
      }

      const zIndex = 40 - Math.round(absOffset * 10);

      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${angleDeg.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(zIndex);
      el.style.pointerEvents = opacity > 0.08 ? "auto" : "none";
    },
    []
  );

  const applySlotTransforms = useCallback(
    (pos: number) => {
      slotRefs.current.forEach((el, slot) => {
        applySlotToElement(el, slot, pos);
      });
    },
    [applySlotToElement]
  );

  // Track responsive stage width so arc radius and spacing adapt cleanly on mobile/tablet/desktop
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateWidth = () => {
      stageWidthRef.current = stage.clientWidth || 1080;
      applySlotTransforms(posRef.current);
    };
    updateWidth();

    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(updateWidth);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [applySlotTransforms]);

  // Trigger initial coastal entrance sweep when section enters viewport
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    if (prefersReducedMotion) {
      isInViewRef.current = true;
      hasSweptInRef.current = true;
      posRef.current = INITIAL_SLOT;
      snapTargetRef.current = null;
      applySlotTransforms(INITIAL_SLOT);
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      isInViewRef.current = true;
      hasSweptInRef.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !hasSweptInRef.current) {
          hasSweptInRef.current = true;
          posRef.current = INITIAL_SLOT - 1.15;
          snapTargetRef.current = INITIAL_SLOT;
          pauseUntilRef.current = performance.now() + 1800;
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, [prefersReducedMotion, applySlotTransforms]);

  // Main 60/120fps coastal conveyor & easing loop (zero React re-renders between cards)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (prefersReducedMotion) {
        if (snapTargetRef.current !== null) {
          posRef.current = snapTargetRef.current;
          snapTargetRef.current = null;
        }
      } else if (!isDraggingRef.current) {
        if (snapTargetRef.current !== null) {
          const diff = snapTargetRef.current - posRef.current;
          // Smooth exponential arrival matching cubic-bezier(0.16, 1, 0.3, 1) settle feel
          const step = diff * (1 - Math.exp(-9.5 * dt));
          posRef.current += step;
          if (Math.abs(diff) < 0.0015) {
            posRef.current = snapTargetRef.current;
            snapTargetRef.current = null;
          }
          glideVelocityRef.current = 0;
        } else {
          const shouldGlide =
            hasSweptInRef.current &&
            isInViewRef.current &&
            !isPaused &&
            !isHoveredRef.current &&
            !isFocusedRef.current &&
            now >= pauseUntilRef.current;

          const targetSpeed = shouldGlide ? AUTO_GLIDE_SPEED : 0;
          glideVelocityRef.current +=
            (targetSpeed - glideVelocityRef.current) * (1 - Math.exp(-5 * dt));

          if (Math.abs(glideVelocityRef.current) > 0.0005) {
            posRef.current += glideVelocityRef.current * dt;
          }
        }
      }

      applySlotTransforms(posRef.current);

      const nearest = Math.round(posRef.current);
      setBaseSlot((prev) => (prev === nearest ? prev : nearest));

      rafId = requestAnimationFrame(tick);
    };

    applySlotTransforms(posRef.current);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, isPaused, applySlotTransforms]);

  const glideToSlot = useCallback(
    (targetSlot: number, syncProject = true) => {
      pauseUntilRef.current = performance.now() + 2800;
      if (prefersReducedMotion) {
        posRef.current = targetSlot;
        snapTargetRef.current = null;
        setBaseSlot(targetSlot);
        applySlotTransforms(targetSlot);
      } else {
        snapTargetRef.current = targetSlot;
      }

      if (syncProject) {
        const card = SHIPPED_ARC_CARDS[wrapCardIndex(targetSlot)];
        prevPropProjectIdRef.current = card.projectId;
        onActiveProjectChange(card.projectId);
      }
    },
    [prefersReducedMotion, applySlotTransforms, onActiveProjectChange]
  );

  // Sync smoothly if user hovers/focuses a project row below
  useEffect(() => {
    if (activeProjectId === prevPropProjectIdRef.current) return;
    prevPropProjectIdRef.current = activeProjectId;

    const currentSlot = snapTargetRef.current ?? Math.round(posRef.current);
    const currentCard = SHIPPED_ARC_CARDS[wrapCardIndex(currentSlot)];
    if (currentCard.projectId === activeProjectId) return;

    // Find closest virtual slot matching the newly hovered project
    let bestSlot = currentSlot;
    let bestDist = Infinity;
    for (let d = -CARD_COUNT; d <= CARD_COUNT; d++) {
      const candidate = currentSlot + d;
      if (SHIPPED_ARC_CARDS[wrapCardIndex(candidate)].projectId === activeProjectId) {
        if (Math.abs(d) < bestDist) {
          bestDist = Math.abs(d);
          bestSlot = candidate;
        }
      }
    }
    if (bestSlot !== currentSlot) {
      glideToSlot(bestSlot, false);
    }
  }, [activeProjectId, glideToSlot]);

  const activeCardIndex = wrapCardIndex(baseSlot);
  const activeCard = SHIPPED_ARC_CARDS[activeCardIndex];
  const activeProject = projects.find((p) => p.id === activeCard.projectId) || projects[0];

  const rule = isLight ? "border-[#1A1A1A]/16" : "border-[#F5EFEB]/16";
  const surface = isLight ? "bg-[#ECE5DD]" : "bg-[#121214]";
  const cardBg = isLight ? "bg-[#F5EFEB]" : "bg-[#161619]";
  const muted = isLight ? "text-[#1A1A1A]/65" : "text-[#F5EFEB]/62";
  const accentText = isLight ? "text-[#7A613E]" : "text-[#B59A73]";

  const jumpToCardIndex = (cardIdx: number) => {
    const currentNearest = snapTargetRef.current ?? Math.round(posRef.current);
    const currentWrapped = wrapCardIndex(currentNearest);
    let delta = cardIdx - currentWrapped;
    const half = Math.floor(CARD_COUNT / 2);
    if (delta > half) delta -= CARD_COUNT;
    if (delta < -half) delta += CARD_COUNT;
    glideToSlot(currentNearest + delta, true);
  };

  const stepBy = (delta: number) => {
    const anchor = snapTargetRef.current ?? Math.round(posRef.current);
    glideToSlot(anchor + delta, true);
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    isDraggingRef.current = false;
    dragPointerIdRef.current = e.pointerId;
    dragStartXRef.current = e.clientX;
    dragStartPosRef.current = posRef.current;
    dragDistanceRef.current = 0;
    lastMoveXRef.current = e.clientX;
    lastMoveTimeRef.current = performance.now();
    dragReleaseVelocityRef.current = 0;
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragPointerIdRef.current !== e.pointerId) return;
    const dx = e.clientX - dragStartXRef.current;
    dragDistanceRef.current = Math.max(dragDistanceRef.current, Math.abs(dx));

    if (!isDraggingRef.current && Math.abs(dx) > 6) {
      isDraggingRef.current = true;
      snapTargetRef.current = null;
      e.currentTarget.setPointerCapture(e.pointerId);
    }

    if (isDraggingRef.current) {
      const { cardWidth } = getArcMetrics(stageWidthRef.current);
      const pxPerCard = cardWidth * 1.04;
      posRef.current = dragStartPosRef.current - dx / pxPerCard;

      const now = performance.now();
      const dtMs = Math.max(8, now - lastMoveTimeRef.current);
      dragReleaseVelocityRef.current = -(e.clientX - lastMoveXRef.current) / pxPerCard / (dtMs / 1000);
      lastMoveXRef.current = e.clientX;
      lastMoveTimeRef.current = now;
    }
  };

  const handlePointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragPointerIdRef.current !== e.pointerId) return;
    const wasDragging = isDraggingRef.current;
    dragPointerIdRef.current = null;
    isDraggingRef.current = false;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (wasDragging) {
      const projected = posRef.current + Math.max(-0.85, Math.min(0.85, dragReleaseVelocityRef.current * 0.16));
      glideToSlot(Math.round(projected), true);
    }
    setTimeout(() => {
      dragDistanceRef.current = 0;
    }, 0);
  };

  const visibleSlots = Array.from(
    { length: SLOT_RADIUS_WINDOW * 2 + 1 },
    (_, i) => baseSlot - SLOT_RADIUS_WINDOW + i
  );

  return (
    <div
      className={`border ${rule} ${surface} p-5 sm:p-8 overflow-hidden`}
      onFocusCapture={() => {
        isFocusedRef.current = true;
      }}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          isFocusedRef.current = false;
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepBy(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          stepBy(1);
        }
      }}
    >
      {/* Top deck control bar */}
      <div className={`flex flex-wrap items-center justify-between gap-3 pb-4 border-b ${rule}`}>
        <div className="flex items-center gap-3 min-w-0">
          <span className="h-2 w-2 bg-[#B59A73] shrink-0" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold tabular-nums">
            {activeCard.indexLabel} / 0{CARD_COUNT} — {activeCard.title}
          </span>
          <span className={`hidden sm:inline font-mono text-xs ${muted}`}>
            · {activeCard.subtitle}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {!prefersReducedMotion && (
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Resume sliding arc" : "Pause sliding arc"}
              aria-pressed={isPaused}
              className={`h-8 w-8 border ${rule} flex items-center justify-center transition-colors cursor-pointer hover:border-[#B59A73]`}
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Previous system snapshot"
            className={`h-8 w-8 border ${rule} flex items-center justify-center transition-colors cursor-pointer hover:border-[#B59A73]`}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next system snapshot"
            className={`h-8 w-8 border ${rule} flex items-center justify-center transition-colors cursor-pointer hover:border-[#B59A73]`}
          >
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onInspectProject(activeProject)}
            className="ml-1 inline-flex items-center gap-1.5 px-3 h-8 bg-[#B59A73] hover:bg-[#c5ab85] text-[#1A1A1A] font-mono text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>Inspect</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Coastal-Cards Continuous Curved Arc Stage */}
      <div
        ref={stageRef}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        className="relative h-[265px] sm:h-[325px] lg:h-[365px] w-full flex items-start justify-center pt-7 sm:pt-9 overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
      >
        {/* Center Apex Hairline Marker */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10"
        >
          <span className="w-px h-3 bg-[#B59A73]/70" />
        </div>

        {visibleSlots.map((slot) => {
          const cardIdx = wrapCardIndex(slot);
          const card = SHIPPED_ARC_CARDS[cardIdx];
          const isCenter = slot === baseSlot;

          return (
            <button
              key={slot}
              ref={(node) => {
                if (node) {
                  slotRefs.current.set(slot, node);
                  applySlotToElement(node, slot, posRef.current);
                } else {
                  slotRefs.current.delete(slot);
                }
              }}
              type="button"
              onClick={(e) => {
                if (e.detail > 0 && dragDistanceRef.current > 8) {
                  e.preventDefault();
                  return;
                }
                if (isCenter) {
                  const proj = projects.find((p) => p.id === card.projectId);
                  if (proj) onInspectProject(proj);
                } else {
                  glideToSlot(slot, true);
                }
              }}
              aria-label={
                isCenter
                  ? `Inspect ${card.title} case study`
                  : `Slide to ${card.title} (${card.tag})`
              }
              aria-current={isCenter ? "true" : undefined}
              style={{ willChange: "transform, opacity" }}
              className="group absolute top-7 sm:top-9 w-[232px] sm:w-[270px] lg:w-[300px] text-left cursor-pointer focus-visible:outline-none"
            >
              <div
                className={`border ${cardBg} transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-focus-visible:-translate-y-2 ${
                  isCenter
                    ? "border-[#B59A73]"
                    : `${rule} group-hover:border-[#B59A73]/75`
                }`}
              >
                {/* Card Header Strip */}
                <div className={`px-3 py-1.5 sm:py-2 border-b flex items-center justify-between gap-2 font-mono text-[11px] sm:text-xs ${rule}`}>
                  <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                    <span className={`font-semibold tabular-nums ${accentText}`}>
                      {card.indexLabel}
                    </span>
                    <span className="font-semibold truncate">{card.title}</span>
                  </div>
                  <span className={`shrink-0 ${muted}`}>{card.tag}</span>
                </div>

                {/* Card Visual Surface */}
                <div className="aspect-[16/10] w-full overflow-hidden">
                  {card.kind === "image" && card.image ? (
                    <img
                      src={card.image}
                      alt={card.imageAlt || card.title}
                      width={1600}
                      height={1000}
                      loading="lazy"
                      draggable={false}
                      className="w-full h-full object-cover object-top block pointer-events-none"
                    />
                  ) : card.kind === "pillsync-ocr" ? (
                    <div className="w-full h-full p-2.5 sm:p-3.5 flex flex-col justify-between">
                      <div className={`flex items-center justify-between pb-1.5 border-b font-mono text-[10px] sm:text-xs ${rule}`}>
                        <span className={muted}>Rx Vision Scan</span>
                        <span className={`font-semibold ${accentText}`}>Numeric lock</span>
                      </div>
                      <div className={`p-2 sm:p-2.5 border ${rule} ${surface} font-mono text-[10px] sm:text-xs space-y-1`}>
                        <div className="flex justify-between tabular-nums gap-1">
                          <span className="font-semibold truncate">Amoxicillin 500 mg</span>
                          <span className={`shrink-0 ${accentText}`}>1 - 0 - 1</span>
                        </div>
                        <div className={`${muted} truncate`}>Translated across 7 Indian scripts</div>
                      </div>
                      <div className="flex flex-wrap gap-1 font-mono text-[10px] sm:text-xs">
                        {["EN", "HI", "UR (RTL)", "TE", "BN", "MR", "TA"].map((s) => (
                          <span key={s} className={`px-1 sm:px-1.5 py-0.5 border ${rule} ${muted}`}>
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full p-2.5 sm:p-3.5 flex flex-col justify-between">
                      <div className={`flex items-center justify-between pb-1.5 border-b font-mono text-[10px] sm:text-xs ${rule}`}>
                        <span className={muted}>Offline Runtime</span>
                        <span className={`font-semibold ${accentText}`}>v1.6 Signed APK</span>
                      </div>
                      <div className="space-y-1 sm:space-y-1.5 font-mono text-[10px] sm:text-xs">
                        <div className={`px-2 sm:px-2.5 py-1.5 border ${rule} ${surface} flex justify-between gap-2`}>
                          <span className="truncate">IndexedDB store</span>
                          <span className={accentText}>Active</span>
                        </div>
                        <div className={`px-2 sm:px-2.5 py-1.5 border ${rule} flex justify-between gap-2`}>
                          <span className="truncate">Capacitor 8 alarms</span>
                          <span className={muted}>Local</span>
                        </div>
                      </div>
                      <div className={`pt-1.5 border-t font-mono text-[10px] sm:text-xs flex justify-between ${rule} ${muted}`}>
                        <span>com.pillsync.app</span>
                        <span>HEIC / PDF</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </button>
          );
        })}

        {/* Subtle perimeter edge fades matching surface */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-4 sm:w-14 z-50"
          style={{
            background: isLight
              ? "linear-gradient(to right, #ECE5DD, transparent)"
              : "linear-gradient(to right, #121214, transparent)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-4 sm:w-14 z-50"
          style={{
            background: isLight
              ? "linear-gradient(to left, #ECE5DD, transparent)"
              : "linear-gradient(to left, #121214, transparent)",
          }}
        />
      </div>

      {/* Bottom card rail selector */}
      <div className={`flex flex-wrap items-center justify-between gap-2 pt-3 border-t ${rule}`}>
        <div className="flex flex-wrap items-center gap-1.5">
          {SHIPPED_ARC_CARDS.map((card, idx) => {
            const selected = idx === activeCardIndex;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => jumpToCardIndex(idx)}
                aria-pressed={selected}
                className={`px-2.5 py-1 border font-mono text-xs transition-colors cursor-pointer ${
                  selected
                    ? "border-[#B59A73] bg-[#B59A73] text-[#1A1A1A] font-semibold"
                    : `${rule} ${muted} hover:text-current`
                }`}
              >
                {card.indexLabel} {card.tag}
              </button>
            );
          })}
        </div>
        <span className={`font-mono text-xs ${muted}`}>
          Drag arc, hover to pause, or click any card
        </span>
      </div>
    </div>
  );
}
