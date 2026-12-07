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
 * falling back to a structured architectural product preview until screenshots exist.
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
    ? "border-[#1A1A1A]/18 bg-[#F5EFEB]"
    : "border-[#F5EFEB]/18 bg-[#09090B]";
  const ruleClass = isLight ? "border-[#1A1A1A]/14" : "border-[#F5EFEB]/14";
  const surfaceStep = isLight ? "bg-[#ECE5DD]" : "bg-[#121214]";
  const mutedClass = isLight ? "text-[#1A1A1A]/65" : "text-[#F5EFEB]/62";
  const accentText = isLight ? "text-[#7A613E]" : "text-[#B59A73]";

  const gallery = project.gallery && project.gallery.length > 0 ? project.gallery : null;
  const activeSlide = gallery ? gallery[activeMediaIndex] || gallery[0] : null;
  const displaySrc = activeSlide?.src || project.image;
  const displayAlt = activeSlide?.alt || project.imageAlt || `${project.title} screenshot`;

  if (project.video && !videoFailed) {
    return (
      <div className={`w-full aspect-[16/10] border overflow-hidden ${borderClass}`}>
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
      <div className="space-y-2">
        <div className={`w-full aspect-[16/10] border overflow-hidden relative ${borderClass}`}>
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
          <div className="flex flex-wrap gap-1.5" role="group" aria-label={`${project.title} snapshots`}>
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
                  className={`px-2.5 py-1 border font-mono text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? "border-[#B59A73] bg-[#B59A73] text-[#1A1A1A] font-semibold"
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
        className={`w-full aspect-[16/10] border flex flex-col justify-between p-4 ${borderClass}`}
        aria-label={`${project.title} compatibility engine preview`}
      >
        <div className={`flex items-center justify-between pb-2 border-b text-xs font-mono ${ruleClass}`}>
          <span className={mutedClass}>Compatibility engine</span>
          <span className={`font-semibold tabular-nums ${accentText}`}>105 parts · 0 blockers</span>
        </div>

        <div className="space-y-1.5 my-auto py-1 font-mono text-xs tabular-nums">
          <div className={`flex items-center justify-between px-2.5 py-1.5 border ${ruleClass} ${surfaceStep}`}>
            <span>CPU Socket · AM5 / DDR5</span>
            <span className={accentText}>Verified</span>
          </div>
          <div className={`flex items-center justify-between px-2.5 py-1.5 border ${ruleClass}`}>
            <span>GPU Clearance · 330 mm</span>
            <span className={accentText}>Fits chassis</span>
          </div>
          <div className={`flex items-center justify-between px-2.5 py-1.5 border ${ruleClass}`}>
            <span>PSU Transient · 750 W</span>
            <span className={mutedClass}>INR / USD</span>
          </div>
        </div>

        <div className={`flex items-center justify-between pt-2 border-t text-xs font-mono ${ruleClass} ${mutedClass}`}>
          <span>4-way comparator</span>
          <span>node:test passing</span>
        </div>
      </div>
    );
  }

  if (project.id === "pillsync") {
    return (
      <div
        className={`w-full aspect-[16/10] border flex flex-col justify-between p-4 ${borderClass}`}
        aria-label={`${project.title} prescription OCR and translation preview`}
      >
        <div className={`flex items-center justify-between pb-2 border-b text-xs font-mono ${ruleClass}`}>
          <span className={mutedClass}>Prescription OCR</span>
          <span className={`font-semibold ${accentText}`}>Gemini + Tesseract.js</span>
        </div>

        <div className="space-y-2 my-auto py-1">
          <div className={`px-2.5 py-2 border font-mono text-xs ${ruleClass} ${surfaceStep}`}>
            <div className="flex items-center justify-between tabular-nums">
              <span className="font-semibold">Metformin 500 mg</span>
              <span className={accentText}>1 - 0 - 1</span>
            </div>
            <div className={`mt-0.5 ${mutedClass}`}>Numbers preserved · IndexedDB offline</div>
          </div>

          <div className="flex flex-wrap gap-1 font-mono text-xs">
            {["EN", "HI", "UR (RTL)", "TE", "BN", "MR", "TA"].map((lang) => (
              <span key={lang} className={`px-1.5 py-0.5 border ${ruleClass} ${mutedClass}`}>
                {lang}
              </span>
            ))}
          </div>
        </div>

        <div className={`flex items-center justify-between pt-2 border-t text-xs font-mono ${ruleClass} ${mutedClass}`}>
          <span>Capacitor 8 Android</span>
          <span>v1.6 APK</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full aspect-[16/10] border flex flex-col justify-between p-4 ${borderClass}`}
      aria-label={`${project.title} preview`}
    >
      <div className="flex items-center justify-between text-xs font-mono">
        <span className={mutedClass}>{project.category}</span>
        <span className="h-2 w-2 bg-[#B59A73]" aria-hidden="true" />
      </div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-3xl sm:text-4xl font-semibold tracking-[-0.04em]">
          {getInitials(project.title)}
        </span>
        <span className={`text-xs font-mono ${mutedClass}`}>{project.impactBadge}</span>
      </div>
    </div>
  );
}
