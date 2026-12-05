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
 * falling back gracefully to a hairline-bordered typographic placeholder until assets exist.
 */
export default function ProjectMediaFrame({
  project,
  isLight,
}: ProjectMediaFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setVideoFailed(false);
  }, [project.id, project.image, project.video]);

  const borderClass = isLight
    ? "border-[#1A1A1A]/18 bg-[#F5EFEB]"
    : "border-[#F5EFEB]/18 bg-[#09090B]";
  const mutedClass = isLight ? "text-[#1A1A1A]/56" : "text-[#F5EFEB]/56";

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

  if (project.image && !imgFailed) {
    return (
      <div className={`w-full aspect-[16/10] border overflow-hidden relative ${borderClass}`}>
        <img
          src={project.image}
          alt={project.imageAlt || `${project.title} screenshot`}
          width={1600}
          height={1000}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover block"
        />
      </div>
    );
  }

  return (
    <div
      className={`w-full aspect-[16/10] border flex flex-col justify-between p-4 ${borderClass}`}
      aria-label={`${project.title} preview placeholder`}
    >
      <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.08em]">
        <span className={mutedClass}>{project.category}</span>
        <span className="h-2 w-2 bg-[#B59A73]" aria-hidden="true" />
      </div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-3xl sm:text-4xl font-bold tracking-[-0.04em]">
          {getInitials(project.title)}
        </span>
        <span className={`text-xs font-mono ${mutedClass}`}>1600×1000</span>
      </div>
    </div>
  );
}
