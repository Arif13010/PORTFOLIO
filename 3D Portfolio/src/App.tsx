import { useState, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Project } from "./types";
import { SECTIONS } from "./data";
import { audioEngine } from "./lib/audioEngine";
import BackgroundSpace from "./components/BackgroundSpace";
import OrganicBlob from "./components/OrganicBlob";
import InteractiveNodes from "./components/InteractiveNodes";
import CameraController from "./components/CameraController";
import PortfolioUI from "./components/PortfolioUI";
import CustomCursor from "./components/CustomCursor";

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem("portfolio-theme");
      if (saved === "light" || saved === "dark") return saved;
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
    window.localStorage.setItem("portfolio-theme", theme);
    document.documentElement.style.colorScheme = theme;
    document.body.style.backgroundColor = isLight ? "#F4F1EA" : "#0D0D0C";
    document.body.style.color = isLight ? "#111110" : "#F4F1EA";
  }, [theme, isLight]);

  useEffect(() => {
    audioEngine.triggerPulse();
  }, [activeSectionIndex]);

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
      audioEngine.updateScrollIntensity();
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

  useEffect(() => {
    const timer = setInterval(() => {
      audioEngine.decayIntensity();
    }, 50);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedProject) setSelectedProject(null);
        if (isResumeOpen) setIsResumeOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject, isResumeOpen]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div
      className={`relative isolate min-h-screen transition-colors duration-300 ${
        isLight ? "bg-[#F4F1EA] text-[#111110]" : "bg-[#0D0D0C] text-[#F4F1EA]"
      }`}
    >
      <CustomCursor />

      {/* Subtle architectural CAD spatial canvas */}
      <div className="no-print fixed inset-0 w-full h-full z-[1] pointer-events-auto">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 5.5], fov: 45 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <ambientLight intensity={isLight ? 0.9 : 0.75} />

          <BackgroundSpace theme={theme} />

          <OrganicBlob
            scrollProgress={scrollProgress}
            activeSectionIndex={activeSectionIndex}
            zoomActive={!!selectedProject}
            theme={theme}
          />

          <InteractiveNodes
            activeSectionIndex={activeSectionIndex}
            onNodeSelect={setSelectedProject}
            selectedProject={selectedProject}
            theme={theme}
          />

          <CameraController
            selectedProject={selectedProject}
            activeSectionIndex={activeSectionIndex}
          />
        </Canvas>
      </div>

      {/* Main editorial Swiss layout */}
      <PortfolioUI
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSectionIndex={activeSectionIndex}
        scrollProgress={scrollProgress}
        selectedProject={selectedProject}
        onCloseProject={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        isResumeOpen={isResumeOpen}
        onOpenResume={() => setIsResumeOpen(true)}
        onCloseResume={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
