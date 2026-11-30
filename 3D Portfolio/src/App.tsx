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
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const activeIndexRef = useRef(0);

  // Trigger subtle audio pulse when active section changes (only if user enabled audio)
  useEffect(() => {
    audioEngine.triggerPulse();
  }, [activeSectionIndex]);

  // Passive scroll progress listener (registered once)
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const progress =
        docHeight > winHeight ? Math.min(1, Math.max(0, scrollY / (docHeight - winHeight))) : 0;

      setScrollProgress(progress);
      audioEngine.updateScrollIntensity();
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section reliably with IntersectionObserver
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

  // Sound intensity decay cycle
  useEffect(() => {
    const timer = setInterval(() => {
      audioEngine.decayIntensity();
    }, 50);
    return () => clearInterval(timer);
  }, []);

  // Close project modal on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedProject) {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <div className="relative min-h-screen text-white">
      {/* Atmospheric backdrop */}
      <div className="fixed inset-0 w-full h-full -z-20 bg-[#050508] overflow-hidden">
        <div className="absolute top-[-18%] left-[-10%] w-[55%] h-[55%] bg-[#1e1b4b] rounded-full blur-[130px] opacity-35" />
        <div className="absolute bottom-[-12%] right-[-8%] w-[50%] h-[50%] bg-[#312e81] rounded-full blur-[120px] opacity-25" />
        <div className="absolute top-[35%] left-[42%] w-[24%] h-[24%] bg-[#38bdf8] rounded-full blur-[160px] opacity-10" />
        <div
          className="absolute inset-0 opacity-[0.12] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
      </div>

      {/* Interactive Three.js R3F Canvas Layer */}
      <div className="fixed inset-0 w-full h-full -z-10 bg-transparent">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 5.5], fov: 45 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <ambientLight intensity={0.55} />
          <pointLight position={[10, 10, 10]} intensity={1.5} />

          <BackgroundSpace />

          <OrganicBlob
            scrollProgress={scrollProgress}
            activeSectionIndex={activeSectionIndex}
            zoomActive={!!selectedProject}
          />

          <InteractiveNodes
            activeSectionIndex={activeSectionIndex}
            onNodeSelect={setSelectedProject}
            selectedProject={selectedProject}
          />

          <CameraController
            selectedProject={selectedProject}
            activeSectionIndex={activeSectionIndex}
          />
        </Canvas>
      </div>

      {/* Subtle contrast scrim so typography stays crisp over the 3D canvas */}
      <div className="fixed inset-0 -z-[5] pointer-events-none bg-gradient-to-r from-[#050508]/75 via-[#050508]/35 to-transparent md:via-[#050508]/25" />

      {/* 2D Portfolio UI Overlay */}
      <PortfolioUI
        activeSectionIndex={activeSectionIndex}
        scrollProgress={scrollProgress}
        selectedProject={selectedProject}
        onCloseProject={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}
