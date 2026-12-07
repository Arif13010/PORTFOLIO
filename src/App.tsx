import { useState, useEffect, useRef } from "react";
import { Project } from "./types";
import { SECTIONS } from "./data";
import PortfolioUI from "./components/PortfolioUI";

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try {
      if (typeof window !== "undefined") {
        const saved = window.localStorage.getItem("portfolio-theme");
        if (saved === "light" || saved === "dark") return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return "light";
  });

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const activeIndexRef = useRef(0);

  const isLight = theme === "light";

  useEffect(() => {
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Ignore storage write errors
    }
    document.documentElement.style.colorScheme = theme;
    document.documentElement.style.setProperty(
      "--scrollbar-thumb",
      isLight ? "rgba(26, 26, 26, 0.28)" : "rgba(245, 239, 235, 0.28)"
    );
    document.body.style.backgroundColor = isLight ? "#F5EFEB" : "#09090B";
    document.body.style.color = isLight ? "#1A1A1A" : "#F5EFEB";
  }, [theme, isLight]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const progress =
        docHeight > winHeight
          ? Math.min(1, Math.max(0, scrollY / (docHeight - winHeight)))
          : 0;

      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionElements = SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter((el): el is HTMLElement => el !== null);
    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (
              !bestEntry ||
              entry.intersectionRatio > bestEntry.intersectionRatio
            ) {
              bestEntry = entry;
            }
          }
        }
        if (bestEntry) {
          const idx = SECTIONS.findIndex(
            (s) => s.id === bestEntry?.target.id
          );
          if (idx !== -1 && idx !== activeIndexRef.current) {
            activeIndexRef.current = idx;
            setActiveSectionIndex(idx);
          }
        }
      },
      {
        rootMargin: "-20% 0px -20% 0px",
        threshold: [0.15, 0.35, 0.6],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div
      className={`relative isolate min-h-screen w-full max-w-full overflow-x-clip transition-colors duration-200 ${
        isLight ? "bg-[#F5EFEB] text-[#1A1A1A]" : "bg-[#09090B] text-[#F5EFEB]"
      }`}
    >
      {/* Subtle Editorial Paper/Obsidian Grain Overlay (opacity: 0.035) */}
      <div className="no-print fixed inset-0 pointer-events-none z-0 pf-grain" aria-hidden="true" />

      <PortfolioUI
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSectionIndex={activeSectionIndex}
        scrollProgress={scrollProgress}
        selectedProject={selectedProject}
        onCloseProject={() => setSelectedProject(null)}
        onSelectProject={(project) => setSelectedProject(project)}
        isResumeOpen={isResumeOpen}
        onOpenResume={() => setIsResumeOpen(true)}
        onCloseResume={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
