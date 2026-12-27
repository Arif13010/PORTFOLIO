import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
} from "lucide-react";
import { Project, ProjectLink } from "../types";

export interface SystemSpecimenSlide {
  id: string;
  projectId: string;
  indexLabel: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  kind: "image" | "pillsync-ocr" | "pillsync-offline";
  image?: string;
  imageAlt?: string;
}

export const SYSTEM_SLIDES: SystemSpecimenSlide[] = [
  {
    id: "rigforge-overview",
    projectId: "rigforge-ai",
    indexLabel: "01",
    shortLabel: "Overview",
    title: "RigForge AI",
    subtitle: "Deterministic PC rules engine & ledger",
    kind: "image",
    image: "/projects/rigforge-ai.png",
    imageAlt: "RigForge AI landing hero and validation sequence",
  },
  {
    id: "rigforge-builder",
    projectId: "rigforge-ai",
    indexLabel: "02",
    shortLabel: "Builder 8/8",
    title: "System Builder 8/8",
    subtitle: "Socket, clearance & PSU wattage check",
    kind: "image",
    image: "/projects/rigforge-demo.png",
    imageAlt: "RigForge AI 8-slot System Builder verified build view",
  },
  {
    id: "rigforge-catalog",
    projectId: "rigforge-ai",
    indexLabel: "03",
    shortLabel: "Catalog",
    title: "Compat Catalog",
    subtitle: "105 SKUs with compatibility filtering",
    kind: "image",
    image: "/projects/rigforge-catalog.png",
    imageAlt: "RigForge AI parts catalog and build health meter",
  },
  {
    id: "pillsync-ocr",
    projectId: "pillsync",
    indexLabel: "04",
    shortLabel: "Rx OCR",
    title: "PillSync OCR",
    subtitle: "7-language prescription decoder & routine",
    kind: "image",
    image: "/projects/pillsync.png",
    imageAlt: "PillSync prescription decoder and 7-language dosage routine dashboard",
  },
  {
    id: "pillsync-offline",
    projectId: "pillsync",
    indexLabel: "05",
    shortLabel: "Android APK",
    title: "PillSync v2.9 APK",
    subtitle: "Zero-key Worker proxy & Capacitor alarms",
    kind: "pillsync-offline",
  },
];

const TRANSITION_EASE = [0.22, 1, 0.36, 1] as const;

function ProjectLinkIcon({ kind }: { kind: ProjectLink["kind"] }) {
  if (kind === "apk")
    return <Download className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />;
  if (kind === "github")
    return <Github className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />;
  return (
    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
  );
}

interface ShippedSystemsShowcaseProps {
  projects: Project[];
  isLight: boolean;
  prefersReducedMotion: boolean;
  onInspectProject: (project: Project) => void;
}

export default function ShippedSystemsShowcase({
  projects,
  isLight,
  prefersReducedMotion,
  onInspectProject,
}: ShippedSystemsShowcaseProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const activeSlide = SYSTEM_SLIDES[activeSlideIndex] || SYSTEM_SLIDES[0];
  const activeProject =
    projects.find((p) => p.id === activeSlide.projectId) || projects[0];

  const rule = isLight ? "border-[#0D0D0C]/10" : "border-[#F4F1EA]/10";
  const divideRule = isLight ? "divide-[#0D0D0C]/10" : "divide-[#F4F1EA]/10";
  const cardBg = isLight
    ? "bg-[#FAF8F4] shadow-[0_1px_2px_rgba(13,13,12,0.04)]"
    : "bg-[#161614]";
  const raisedBg = isLight ? "bg-[#EAE5DC]" : "bg-[#21201D]";
  const frameBg = isLight ? "bg-[#F4F1EA]" : "bg-[#0D0D0C]";
  const secondary = isLight ? "text-[#5A554E]" : "text-[#A8A298]";
  const muted = isLight ? "text-[#6E685F]" : "text-[#8C867C]";
  const accentText = isLight ? "text-[#C9340E]" : "text-[#FF4D1F]";
  const accentBg = isLight ? "bg-[#FF4D1F]" : "bg-[#FF4D1F]";
  const primaryBtn = isLight
    ? "bg-[#0D0D0C] hover:bg-[#242320] text-[#F4F1EA]"
    : "bg-[#F4F1EA] hover:bg-[#FFFFFF] text-[#0D0D0C] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]";

  const selectProject = (projectId: string) => {
    if (activeSlide.projectId === projectId) return;
    const firstIndex = SYSTEM_SLIDES.findIndex(
      (s) => s.projectId === projectId
    );
    if (firstIndex !== -1) {
      setActiveSlideIndex(firstIndex);
    }
  };

  const stepSlide = (delta: number) => {
    setActiveSlideIndex(
      (prev) => (prev + delta + SYSTEM_SLIDES.length) % SYSTEM_SLIDES.length
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left 5-col: Project Selector + Active System Brief */}
      <div className="lg:col-span-5 space-y-4">
        <ul
          className={`divide-y rounded-2xl border overflow-hidden ${divideRule} ${rule} ${cardBg}`}
        >
          {projects.map((project, idx) => {
            const isSelected = activeProject.id === project.id;
            const slideCount = SYSTEM_SLIDES.filter(
              (s) => s.projectId === project.id
            ).length;

            return (
              <li key={project.id}>
                <button
                  type="button"
                  onMouseEnter={() => selectProject(project.id)}
                  onFocus={() => selectProject(project.id)}
                  onClick={() => {
                    if (isSelected) {
                      onInspectProject(project);
                    } else {
                      selectProject(project.id);
                    }
                  }}
                  aria-pressed={isSelected}
                  className={`relative w-full text-left p-5 transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? raisedBg
                      : isLight
                      ? "hover:bg-[#F4F4F5]/60"
                      : "hover:bg-[#232325]/60"
                  }`}
                >
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-3 bottom-3 w-[3px] rounded-r ${accentBg}`}
                    />
                  )}

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`font-mono text-xs font-medium tabular-nums ${
                            isSelected ? accentText : muted
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className={`font-mono text-xs ${muted} truncate`}>
                          {project.category}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-medium tabular-nums shrink-0">
                        {project.impactBadge}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em]">
                        {project.title}
                      </h3>
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${muted}`}
                      >
                        {slideCount} views
                      </span>
                    </div>

                    <p className={`text-xs sm:text-sm leading-relaxed ${secondary}`}>
                      {project.tagline}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Active System Brief */}
        <div className={`rounded-2xl border ${rule} ${cardBg} p-5 sm:p-6 space-y-4`}>
          <div
            className={`flex items-center justify-between pb-3 border-b font-mono text-xs ${rule}`}
          >
            <span className={`font-medium ${accentText}`}>
              System brief · {activeProject.title}
            </span>
            <span className={`tabular-nums ${muted}`}>{activeProject.year}</span>
          </div>

          <p className={`text-sm leading-relaxed ${secondary}`}>
            {activeProject.plainSummary}
          </p>

          <div
            className={`grid grid-cols-1 sm:grid-cols-3 rounded-xl border overflow-hidden divide-y sm:divide-y-0 sm:divide-x ${rule} ${divideRule} ${frameBg}`}
          >
            {activeProject.stats.map((st) => (
              <div
                key={st.label}
                className="p-3 flex items-center justify-between sm:block gap-2"
              >
                <span className={`font-mono text-xs block ${muted}`}>
                  {st.label}
                </span>
                <span className="font-mono text-xs font-semibold sm:mt-0.5 block tabular-nums">
                  {st.value}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {activeProject.tech.slice(0, 6).map((tag) => (
              <span
                key={tag}
                className={`px-2.5 py-1 rounded-md border font-mono text-xs ${rule} ${raisedBg} ${secondary}`}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => onInspectProject(activeProject)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${primaryBtn}`}
            >
              Read case study
            </button>
            {activeProject.links?.map((lk) => (
              <a
                key={lk.url}
                href={lk.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${rule} ${
                  isLight ? "hover:bg-[#EAE5DC]" : "hover:bg-[#21201D]"
                }`}
              >
                <ProjectLinkIcon kind={lk.kind} />
                <span>{lk.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Right 7-col: Orthogonal Specimen Frame & 5-Slide Contact Sheet */}
      <div
        className={`lg:col-span-7 rounded-2xl border overflow-hidden ${rule} ${cardBg}`}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            stepSlide(-1);
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            stepSlide(1);
          }
        }}
      >
        {/* Top Specimen Bar */}
        <div
          className={`px-4 sm:px-5 py-3 border-b ${rule} flex flex-wrap items-center justify-between gap-3`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className={`h-2 w-2 rounded-full shrink-0 ${accentBg}`}
              aria-hidden="true"
            />
            <span className="font-mono text-xs font-medium tabular-nums truncate">
              {activeSlide.indexLabel} / 0{SYSTEM_SLIDES.length} —{" "}
              {activeSlide.title}
            </span>
            <span className={`hidden sm:inline text-xs truncate ${muted}`}>
              · {activeSlide.subtitle}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => stepSlide(-1)}
              aria-label="Previous system view"
              className={`h-8 w-8 rounded-lg border ${rule} flex items-center justify-center transition-colors cursor-pointer ${
                isLight ? "hover:bg-[#EAE5DC]" : "hover:bg-[#21201D]"
              }`}
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => stepSlide(1)}
              aria-label="Next system view"
              className={`h-8 w-8 rounded-lg border ${rule} flex items-center justify-center transition-colors cursor-pointer ${
                isLight ? "hover:bg-[#EAE5DC]" : "hover:bg-[#21201D]"
              }`}
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onInspectProject(activeProject)}
              className={`ml-1 inline-flex items-center gap-1.5 px-3 h-8 rounded-lg border ${rule} text-xs font-medium transition-colors cursor-pointer ${
                isLight ? "hover:bg-[#EAE5DC]" : "hover:bg-[#21201D]"
              }`}
            >
              <span>Inspect</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main Specimen Viewport */}
        <div className="p-3 sm:p-4">
          <div
            className={`${
              activeSlide.kind === "image"
                ? "aspect-[16/10]"
                : "min-h-[240px] sm:min-h-0 sm:aspect-[16/10]"
            } w-full rounded-xl border ${rule} ${frameBg} overflow-hidden relative`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.16,
                  ease: TRANSITION_EASE,
                }}
                className="w-full h-full"
              >
                {activeSlide.kind === "image" && activeSlide.image ? (
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.imageAlt || activeSlide.title}
                    width={1600}
                    height={1000}
                    loading="lazy"
                    className="w-full h-full object-cover object-top block"
                  />
                ) : activeSlide.kind === "pillsync-ocr" ? (
                  <div className="w-full h-full p-4 sm:p-6 flex flex-col justify-between gap-3">
                    <div
                      className={`flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b font-mono text-xs ${rule}`}
                    >
                      <span className={muted}>Rx Vision · Blur check</span>
                      <span className={`font-medium tabular-nums ${accentText}`}>
                        Numeric lock · 100%
                      </span>
                    </div>

                    <div className="space-y-2.5 my-auto font-mono text-xs">
                      <div
                        className={`p-3 rounded-lg border ${rule} ${cardBg} flex items-center justify-between gap-3 tabular-nums`}
                      >
                        <div className="min-w-0">
                          <span className="font-semibold block truncate">
                            Amoxicillin 500 mg
                          </span>
                          <span className={`block truncate ${muted}`}>
                            After meals · 5 days
                          </span>
                        </div>
                        <span className={`font-semibold shrink-0 ${accentText}`}>
                          1 - 0 - 1
                        </span>
                      </div>

                      <div
                        className={`hidden sm:flex p-3 rounded-lg border ${rule} items-center justify-between gap-3 tabular-nums`}
                      >
                        <div className="min-w-0">
                          <span className="font-semibold block truncate">
                            Metformin 500 mg
                          </span>
                          <span className={`block truncate ${muted}`}>
                            Zero-key Gemini 3 chain · 18s failover
                          </span>
                        </div>
                        <span className={`shrink-0 ${muted}`}>1 - 0 - 1</span>
                      </div>
                    </div>

                    <div
                      className={`pt-2.5 border-t ${rule} flex flex-wrap items-center justify-between gap-2`}
                    >
                      <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                        {["EN", "HI", "UR (RTL)", "TE", "BN", "MR", "TA"].map(
                          (lang) => (
                            <span
                              key={lang}
                              className={`px-2 py-0.5 rounded-md border ${rule} ${raisedBg} ${secondary}`}
                            >
                              {lang}
                            </span>
                          )
                        )}
                      </div>
                      <span className={`hidden sm:inline font-mono text-xs ${muted}`}>
                        Template-first translation
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full p-4 sm:p-6 flex flex-col justify-between gap-3">
                    <div
                      className={`flex items-center justify-between pb-2.5 border-b font-mono text-xs ${rule}`}
                    >
                      <span className={muted}>Offline Android Runtime</span>
                      <span className={`font-medium tabular-nums ${accentText}`}>
                        v2.9 Signed APK
                      </span>
                    </div>

                    <div className="space-y-2.5 my-auto font-mono text-xs">
                      <div
                        className={`px-3 py-2.5 rounded-lg border ${rule} ${cardBg} flex items-center justify-between gap-3`}
                      >
                        <span>IndexedDB Store</span>
                        <span className={`font-medium ${accentText}`}>
                          Offline-first
                        </span>
                      </div>
                      <div
                        className={`px-3 py-2.5 rounded-lg border ${rule} flex items-center justify-between gap-3 tabular-nums`}
                      >
                        <span>Capacitor 8 Alarms</span>
                        <span className={muted}>08:00 · 20:00</span>
                      </div>
                      <div
                        className={`hidden sm:flex px-3 py-2.5 rounded-lg border ${rule} items-center justify-between gap-3`}
                      >
                        <span>Document Ingestion</span>
                        <span className={muted}>Camera · HEIC · PDF</span>
                      </div>
                    </div>

                    <div
                      className={`pt-2.5 border-t font-mono text-xs flex items-center justify-between ${rule} ${muted}`}
                    >
                      <span>com.pillsync.app</span>
                      <span>HEIC · PDF</span>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom 5-Cell Contact Sheet Selector */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-5 border-t ${rule} ${divideRule} sm:divide-x`}
          role="tablist"
          aria-label="Shipped system snapshots"
        >
          {SYSTEM_SLIDES.map((slide, idx) => {
            const selected = idx === activeSlideIndex;
            const isLast = idx === SYSTEM_SLIDES.length - 1;
            const mobileBorders = isLast
              ? "col-span-2 sm:col-span-1"
              : `${idx % 2 === 0 ? `border-r sm:border-r-0 ${rule}` : ""} border-b sm:border-b-0 ${rule}`;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveSlideIndex(idx)}
                className={`relative p-3 text-left transition-colors cursor-pointer ${mobileBorders} ${
                  selected
                    ? raisedBg
                    : isLight
                    ? "hover:bg-[#F4F4F5]/55"
                    : "hover:bg-[#232325]/55"
                }`}
              >
                {selected && (
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 left-0 right-0 h-[2px] ${accentBg}`}
                  />
                )}
                <span
                  className={`font-mono text-xs block tabular-nums ${
                    selected ? `font-medium ${accentText}` : muted
                  }`}
                >
                  {slide.indexLabel}
                </span>
                <span
                  className={`text-xs block truncate mt-0.5 ${
                    selected ? "font-medium" : secondary
                  }`}
                >
                  {slide.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
