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
    subtitle: "Gemini Vision + Tesseract.js fallback",
    kind: "pillsync-ocr",
  },
  {
    id: "pillsync-offline",
    projectId: "pillsync",
    indexLabel: "05",
    shortLabel: "Android APK",
    title: "PillSync v1.6 APK",
    subtitle: "IndexedDB store & Capacitor local alarms",
    kind: "pillsync-offline",
  },
];

const TRANSITION_EASE = [0.16, 1, 0.3, 1] as const;

function ProjectLinkIcon({ kind }: { kind: ProjectLink["kind"] }) {
  if (kind === "apk") return <Download className="h-3.5 w-3.5" aria-hidden="true" />;
  if (kind === "github") return <Github className="h-3.5 w-3.5" aria-hidden="true" />;
  return <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />;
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

  const rule = isLight ? "border-[#1A1A1A]/14" : "border-[#F5EFEB]/14";
  const divideRule = isLight ? "divide-[#1A1A1A]/14" : "divide-[#F5EFEB]/14";
  const surface = isLight ? "bg-[#ECE5DD]" : "bg-[#121214]";
  const frameBg = isLight ? "bg-[#F5EFEB]" : "bg-[#09090B]";
  const bodyInk = isLight ? "text-[#1A1A1A]/75" : "text-[#F5EFEB]/76";
  const muted = isLight ? "text-[#1A1A1A]/65" : "text-[#F5EFEB]/62";
  const accentText = isLight ? "text-[#7A613E]" : "text-[#B59A73]";

  const selectProject = (projectId: string) => {
    if (activeSlide.projectId === projectId) return;
    const firstIndex = SYSTEM_SLIDES.findIndex((s) => s.projectId === projectId);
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
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left 5-col: Project Index + Active System Brief */}
      <div className="lg:col-span-5 space-y-5">
        <ul className={`divide-y border ${divideRule} ${rule}`}>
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
                  className={`w-full text-left p-5 transition-colors duration-150 cursor-pointer border-l-2 ${
                    isSelected
                      ? `${surface} border-l-[#B59A73]`
                      : `border-l-transparent ${
                          isLight
                            ? "hover:bg-[#ECE5DD]/55"
                            : "hover:bg-[#121214]/65"
                        }`
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums ${accentText}`}
                        >
                          0{idx + 1}
                        </span>
                        <span className={`font-mono text-xs ${muted} truncate`}>
                          {project.category}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-semibold tabular-nums shrink-0">
                        {project.impactBadge}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em]">
                        {project.title}
                      </h3>
                      <span className={`font-mono text-xs tabular-nums shrink-0 ${muted}`}>
                        {slideCount} views
                      </span>
                    </div>

                    <p className={`text-xs sm:text-sm leading-relaxed ${bodyInk}`}>
                      {project.tagline}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Active System Brief */}
        <div className={`border ${rule} ${surface} p-5 sm:p-6 space-y-4`}>
          <div className={`flex items-center justify-between pb-3 border-b font-mono text-xs ${rule}`}>
            <span className={`font-semibold ${accentText}`}>
              System brief · {activeProject.title}
            </span>
            <span className={`tabular-nums ${muted}`}>{activeProject.year}</span>
          </div>

          <p className={`text-sm leading-relaxed ${bodyInk}`}>
            {activeProject.plainSummary}
          </p>

          <div className={`grid grid-cols-1 sm:grid-cols-3 border divide-y sm:divide-y-0 sm:divide-x ${rule} ${divideRule}`}>
            {activeProject.stats.map((st) => (
              <div key={st.label} className="p-2.5 sm:p-3 flex items-center justify-between sm:block gap-2">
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
                className={`px-2 py-0.5 border font-mono text-xs ${rule} ${muted}`}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => onInspectProject(activeProject)}
              className="px-3.5 py-2 bg-[#B59A73] hover:bg-[#c5ab85] text-[#1A1A1A] font-mono text-xs font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer"
            >
              Read Case Study
            </button>
            {activeProject.links?.map((lk) => (
              <a
                key={lk.url}
                href={lk.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-3 py-2 border font-mono text-xs uppercase tracking-[0.06em] transition-colors ${rule} hover:border-[#B59A73]`}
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
        className={`lg:col-span-7 border ${rule} ${surface}`}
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
            <span className="h-2 w-2 bg-[#B59A73] shrink-0" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold tabular-nums truncate">
              {activeSlide.indexLabel} / 0{SYSTEM_SLIDES.length} — {activeSlide.title}
            </span>
            <span className={`hidden sm:inline font-mono text-xs truncate ${muted}`}>
              · {activeSlide.subtitle}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => stepSlide(-1)}
              aria-label="Previous system view"
              className={`h-8 w-8 border ${rule} flex items-center justify-center transition-colors cursor-pointer hover:border-[#B59A73]`}
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => stepSlide(1)}
              aria-label="Next system view"
              className={`h-8 w-8 border ${rule} flex items-center justify-center transition-colors cursor-pointer hover:border-[#B59A73]`}
            >
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onInspectProject(activeProject)}
              className={`ml-1 inline-flex items-center gap-1.5 px-3 h-8 border ${rule} hover:border-[#B59A73] font-mono text-xs font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer`}
            >
              <span>Inspect</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main Specimen Viewport */}
        <div className="p-3 sm:p-4">
          <div
            className={`${
              activeSlide.kind === "image"
                ? "aspect-[16/10]"
                : "min-h-[236px] sm:min-h-0 sm:aspect-[16/10]"
            } w-full border ${rule} ${frameBg} overflow-hidden relative`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.18,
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
                  <div className="w-full h-full p-3.5 sm:p-7 flex flex-col justify-between gap-3">
                    <div
                      className={`flex flex-wrap items-center justify-between gap-2 pb-2 border-b font-mono text-xs ${rule}`}
                    >
                      <span className={muted}>
                        Rx Vision · Blur check
                      </span>
                      <span className={`font-semibold tabular-nums ${accentText}`}>
                        Numeric lock · 100%
                      </span>
                    </div>

                    <div className="space-y-2 my-auto font-mono text-xs">
                      <div
                        className={`p-2.5 sm:p-3 border ${rule} ${surface} flex items-center justify-between gap-3 tabular-nums`}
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
                        className={`hidden sm:flex p-3 border ${rule} items-center justify-between gap-3 tabular-nums`}
                      >
                        <div className="min-w-0">
                          <span className="font-semibold block truncate">
                            Metformin 500 mg
                          </span>
                          <span className={`block truncate ${muted}`}>
                            Gemini Vision + Tesseract.js fallback
                          </span>
                        </div>
                        <span className={`shrink-0 ${muted}`}>1 - 0 - 1</span>
                      </div>
                    </div>

                    <div
                      className={`pt-2 border-t ${rule} flex flex-wrap items-center justify-between gap-2`}
                    >
                      <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                        {["EN", "HI", "UR (RTL)", "TE", "BN", "MR", "TA"].map(
                          (lang) => (
                            <span
                              key={lang}
                              className={`px-1.5 sm:px-2 py-0.5 border ${rule} ${muted}`}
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
                  <div className="w-full h-full p-3.5 sm:p-7 flex flex-col justify-between gap-3">
                    <div
                      className={`flex items-center justify-between pb-2 border-b font-mono text-xs ${rule}`}
                    >
                      <span className={muted}>Offline Android Runtime</span>
                      <span className={`font-semibold tabular-nums ${accentText}`}>
                        v1.6 Signed APK
                      </span>
                    </div>

                    <div className="space-y-2 my-auto font-mono text-xs">
                      <div
                        className={`px-2.5 sm:px-3 py-2 border ${rule} ${surface} flex items-center justify-between gap-3`}
                      >
                        <span>IndexedDB Store</span>
                        <span className={`font-semibold ${accentText}`}>
                          Offline-first
                        </span>
                      </div>
                      <div
                        className={`px-2.5 sm:px-3 py-2 border ${rule} flex items-center justify-between gap-3 tabular-nums`}
                      >
                        <span>Capacitor 8 Alarms</span>
                        <span className={muted}>08:00 · 20:00</span>
                      </div>
                      <div
                        className={`hidden sm:flex px-3 py-2.5 border ${rule} items-center justify-between gap-3`}
                      >
                        <span>Document Ingestion</span>
                        <span className={muted}>Camera · HEIC · PDF</span>
                      </div>
                    </div>

                    <div
                      className={`pt-2 border-t font-mono text-xs flex items-center justify-between ${rule} ${muted}`}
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

        {/* Bottom 5-Cell Hairline Contact Sheet Selector */}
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
                className={`p-3 text-left transition-colors cursor-pointer border-t-2 ${mobileBorders} ${
                  selected
                    ? `${frameBg} border-t-[#B59A73]`
                    : `border-t-transparent ${
                        isLight
                          ? "hover:bg-[#F5EFEB]/55"
                          : "hover:bg-[#09090B]/60"
                      }`
                }`}
              >
                <span
                  className={`font-mono text-xs block tabular-nums ${
                    selected ? `font-semibold ${accentText}` : muted
                  }`}
                >
                  {slide.indexLabel}
                </span>
                <span
                  className={`font-mono text-xs block truncate mt-0.5 ${
                    selected ? "font-semibold" : muted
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
