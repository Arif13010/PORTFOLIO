import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { PROFILE } from "../data";

interface HelioHeroProps {
  theme: "light" | "dark";
  onOpenResume: () => void;
  onScrollToSection: (id: string) => void;
}

export default function HelioHero({
  theme,
  onOpenResume,
  onScrollToSection,
}: HelioHeroProps) {
  const isLight = theme === "light";

  const secondary = isLight ? "text-[#52525B]" : "text-[#B4B4BC]";
  const muted = isLight ? "text-[#595962]" : "text-[#9E9EA8]";
  const primaryBtn = isLight
    ? "bg-[#18181B] hover:bg-[#27272A] text-[#FAFAFA]"
    : "bg-[#F4F4F5] hover:bg-[#FFFFFF] text-[#09090B]";
  const ghostLink = isLight
    ? "text-[#52525B] hover:text-[#18181B]"
    : "text-[#A1A1AA] hover:text-[#F4F4F5]";

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative w-full min-h-[88svh] pt-28 pb-16 scroll-mt-24 flex flex-col justify-center"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-10 w-full space-y-8">
        <p className={`font-mono text-xs ${muted}`}>
          {PROFILE.name} — {PROFILE.location}
        </p>

        <motion.h1
          id="about-heading"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-6xl lg:text-[4.25rem] font-medium tracking-[-0.035em] leading-[1.06] max-w-3xl"
        >
          Building reliable web systems and offline Android tools
          <span className="text-[#FF4D1F]">.</span>
        </motion.h1>

        <p className={`text-base sm:text-lg leading-relaxed max-w-xl ${secondary}`}>
          B.E. Computer Science student at MCET Hyderabad. Creator of{" "}
          <span className={isLight ? "text-[#18181B]" : "text-[#F4F4F5]"}>
            RigForge AI
          </span>{" "}
          and{" "}
          <span className={isLight ? "text-[#18181B]" : "text-[#F4F4F5]"}>
            PillSync
          </span>
          .
        </p>

        <div className="flex flex-wrap items-center gap-5 pt-2">
          <button
            type="button"
            onClick={() => onScrollToSection("projects")}
            className={`group inline-flex items-center gap-2 h-10 px-5 rounded-full text-sm font-medium transition-colors cursor-pointer ${primaryBtn}`}
          >
            <span className="relative inline-block overflow-hidden h-5 leading-5">
              <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                Selected work
              </span>
              <span
                aria-hidden="true"
                className="block transition-transform duration-300 ease-out group-hover:-translate-y-full"
              >
                Selected work
              </span>
            </span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className={`text-sm font-medium transition-colors cursor-pointer ${ghostLink}`}
          >
            Resume
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-sm font-medium transition-colors ${ghostLink}`}
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
