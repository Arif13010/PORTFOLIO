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
    document.body.style.backgroundColor = isLight ? "#f6f8fc" : "#080d1e";
    document.body.style.color = isLight ? "#0f172a" : "#ffffff";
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
    const sectionElements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio) {
              bestEntry = entry;
            }
          }
        }
        if (bestEntry) {
          const idx = SECTIONS.findIndex((s) => s.id === bestEntry?.target.id);
          if (idx !== -1 && idx !== activeIndexRef.current) {
            activeIndexRef.current = idx;
            setActiveSectionIndex(idx);
          }
        }
      },
      {
        rootMargin: "-25% 0px -25% 0px",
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
        isLight ? "text-slate-900" : "text-white"
      }`}
    >
      {/* Radiant Studio / Cosmic Backdrop */}
      <div
        className={`no-print fixed inset-0 w-full h-full z-0 overflow-hidden transition-colors duration-500 ${
          isLight ? "bg-[#f6f8fc]" : "bg-[#080d1e]"
        }`}
      >
        {isLight ? (
          <>
            <div className="absolute top-[-16%] left-[-8%] w-[55%] h-[55%] bg-sky-200/75 rounded-full blur-[120px]" />
            <div className="absolute top-[15%] right-[-10%] w-[52%] h-[52%] bg-indigo-200/65 rounded-full blur-[130px]" />
            <div className="absolute bottom-[-14%] left-[25%] w-[48%] h-[48%] bg-emerald-100/80 rounded-full blur-[130px]" />
            <div className="absolute bottom-[10%] right-[15%] w-[28%] h-[28%] bg-violet-200/60 rounded-full blur-[110px]" />
            <div
              className="absolute inset-0 opacity-[0.45] pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />
          </>
        ) : (
          <>
            <div className="absolute top-[-18%] left-[-10%] w-[55%] h-[55%] bg-blue-600/25 rounded-full blur-[130px]" />
            <div className="absolute bottom-[-12%] right-[-8%] w-[50%] h-[50%] bg-violet-600/25 rounded-full blur-[120px]" />
            <div className="absolute top-[35%] left-[42%] w-[28%] h-[28%] bg-cyan-400/15 rounded-full blur-[140px]" />
            <div
              className="absolute inset-0 opacity-[0.14] pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(#94a3b8 1px, transparent 1px)",
                backgroundSize: "38px 38px",
              }}
            />
          </>
        )}
      </div>

      {/* Interactive Three.js R3F Canvas Layer */}
      <div className="no-print fixed inset-0 w-full h-full z-[1] bg-transparent pointer-events-auto">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 5.5], fov: 45 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <ambientLight intensity={isLight ? 0.9 : 0.65} />
          <pointLight position={[10, 10, 10]} intensity={1.6} />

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

      {/* Soft readable left-edge gradient scrim */}
      <div
        className={`no-print fixed inset-0 z-[2] pointer-events-none transition-colors duration-500 ${
          isLight
            ? "bg-gradient-to-r from-[#f6f8fc]/80 via-[#f6f8fc]/35 to-transparent"
            : "bg-gradient-to-r from-[#080d1e]/75 via-[#080d1e]/30 to-transparent"
        }`}
      />

      {/* 2D Portfolio UI Overlay */}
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
