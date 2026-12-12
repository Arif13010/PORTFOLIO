import { useEffect, useState } from "react";
import { Project } from "../types";

interface ProjectMediaFrameProps {
  project: Project;
  isLight: boolean;
}

function getInitials(title: string): string {
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0] || ""}${words[1][0] || ""}`.toUpperCase();
}

/**
 * Renders looping project video or lazy screenshot with explicit dimensions to prevent CLS,
 * falling back to a structured product preview when screenshots are absent.
 */
export default function ProjectMediaFrame({
  project,
  isLight,
}: ProjectMediaFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);

  useEffect(() => {
    setImgFailed(false);
    setVideoFailed(false);
    setActiveMediaIndex(0);
  }, [project.id, project.image, project.video]);

  const borderClass = isLight
    ? "border-[#0D0D0C]/10 bg-[#FAF8F4]"
    : "border-[#F4F1EA]/10 bg-[#0D0D0C]";
  const ruleClass = isLight ? "border-[#0D0D0C]/10" : "border-[#F4F1EA]/10";
  const raisedSurface = isLight ? "bg-[#EAE5DC]" : "bg-[#21201D]";
  const mutedClass = isLight ? "text-[#6E685F]" : "text-[#8C867C]";
  const accentText = isLight ? "text-[#C9340E]" : "text-[#FF4D1F]";

  const gallery =
    project.gallery && project.gallery.length > 0 ? project.gallery : null;
  const activeSlide = gallery
    ? gallery[activeMediaIndex] || gallery[0]
    : null;
  const displaySrc = activeSlide?.src || project.image;
  const displayAlt =
    activeSlide?.alt || project.imageAlt || `${project.title} screenshot`;

  if (project.video && !videoFailed) {
    return (
      <div
        className={`w-full aspect-[16/10] rounded-xl border overflow-hidden ${borderClass}`}
      >
        <video
          src={project.video}
          autoPlay
          muted
          loop
          playsInline
          width={1600}
          height={1000}
          onError={() => setVideoFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  if (displaySrc && !imgFailed) {
    return (
      <div className="space-y-3">
        <div
          className={`w-full aspect-[16/10] rounded-xl border overflow-hidden relative ${borderClass}`}
        >
          <img
            src={displaySrc}
            alt={displayAlt}
            width={1600}
            height={1000}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top block"
          />
        </div>

        {gallery && gallery.length > 1 && (
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={`${project.title} snapshots`}
          >
            {gallery.map((item, idx) => {
              const isSelected = idx === activeMediaIndex;
              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => {
                    setImgFailed(false);
                    setActiveMediaIndex(idx);
                  }}
                  aria-pressed={isSelected}
                  className={`px-3 py-1.5 rounded-lg border font-mono text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? isLight
                        ? "border-[#0D0D0C] bg-[#0D0D0C] text-[#F4F1EA] font-medium"
                        : "border-[#F4F1EA] bg-[#F4F1EA] text-[#0D0D0C] font-medium"
                      : `${ruleClass} ${mutedClass} hover:text-current`
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (project.id === "rigforge-ai") {
    return (
      <div
        className={`w-full aspect-[16/10] rounded-xl border flex flex-col justify-between p-4 sm:p-5 ${borderClass}`}
        aria-label={`${project.title} compatibility engine preview`}
      >
        <div
          className={`flex items-center justify-between pb-2.5 border-b text-xs font-mono ${ruleClass}`}
        >
          <span className={mutedClass}>Compatibility engine</span>
          <span className={`font-medium tabular-nums ${accentText}`}>
            105 parts · 0 blockers
          </span>
        </div>

        <div className="space-y-2 my-auto py-1 font-mono text-xs tabular-nums">
          <div
            className={`flex items-center justify-between px-3 py-2 rounded-lg border ${ruleClass} ${raisedSurface}`}
          >
            <span>CPU Socket · AM5 / DDR5</span>
            <span className={accentText}>Verified</span>
          </div>
          <div
            className={`flex items-center justify-between px-3 py-2 rounded-lg border ${ruleClass}`}
          >
            <span>GPU Clearance · 330 mm</span>
            <span className={accentText}>Fits chassis</span>
          </div>
          <div
            className={`flex items-center justify-between px-3 py-2 rounded-lg border ${ruleClass}`}
          >
            <span>PSU Transient · 750 W</span>
            <span className={mutedClass}>INR / USD</span>
          </div>
        </div>

        <div
          className={`flex items-center justify-between pt-2.5 border-t text-xs font-mono ${ruleClass} ${mutedClass}`}
        >
          <span>4-way comparator</span>
          <span>node:test passing</span>
        </div>
      </div>
    );
  }

  if (project.id === "pillsync") {
    return (
      <div
        className={`w-full aspect-[16/10] rounded-xl border flex flex-col justify-between p-4 sm:p-5 ${borderClass}`}
        aria-label={`${project.title} prescription OCR and translation preview`}
      >
        <div
          className={`flex items-center justify-between pb-2.5 border-b text-xs font-mono ${ruleClass}`}
        >
          <span className={mutedClass}>Prescription OCR</span>
          <span className={`font-medium ${accentText}`}>
            Gemini + Tesseract.js
          </span>
        </div>

        <div className="space-y-2.5 my-auto py-1">
          <div
            className={`px-3 py-2.5 rounded-lg border font-mono text-xs ${ruleClass} ${raisedSurface}`}
          >
            <div className="flex items-center justify-between tabular-nums">
              <span className="font-medium">Metformin 500 mg</span>
              <span className={accentText}>1 - 0 - 1</span>
            </div>
            <div className={`mt-0.5 ${mutedClass}`}>
              Numbers preserved · IndexedDB offline
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 font-mono text-xs">
            {["EN", "HI", "UR (RTL)", "TE", "BN", "MR", "TA"].map((lang) => (
              <span
                key={lang}
                className={`px-2 py-0.5 rounded-md border ${ruleClass} ${mutedClass}`}
              >
                {lang}
              </span>
            ))}
          </div>
        </div>

        <div
          className={`flex items-center justify-between pt-2.5 border-t text-xs font-mono ${ruleClass} ${mutedClass}`}
        >
          <span>Capacitor 8 Android</span>
          <span>v1.6 APK</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full aspect-[16/10] rounded-xl border flex flex-col justify-between p-5 ${borderClass}`}
      aria-label={`${project.title} preview`}
    >
      <div className="flex items-center justify-between text-xs font-mono">
        <span className={mutedClass}>{project.category}</span>
        <span
          className={`h-2 w-2 rounded-full ${
            isLight ? "bg-[#FF4D1F]" : "bg-[#FF4D1F]"
          }`}
          aria-hidden="true"
        />
      </div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em]">
          {getInitials(project.title)}
        </span>
        <span className={`text-xs font-mono ${mutedClass}`}>
          {project.impactBadge}
        </span>
      </div>
    </div>
  );
}
