import { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Project } from "./types";
import { PROJECTS } from "./data";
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

  // Trigger pulse on section change
  useEffect(() => {
    audioEngine.triggerPulse();
  }, [activeSectionIndex]);

  // Scroll tracking, active section computations, and sound intensity modulation
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;

      // Avoid divide-by-zero if height is zero
      const progress = docHeight > winHeight ? scrollY / (docHeight - winHeight) : 0;
      setScrollProgress(progress);

      // Modulate ambient synthesizer sound on scroll
      audioEngine.updateScrollIntensity();

      // Compute which index section is currently centered on the screen
      const sectionHeight = winHeight;
      const index = Math.min(
        Math.floor((scrollY + sectionHeight * 0.45) / sectionHeight),
        3
      );

      if (index !== activeSectionIndex) {
        setActiveSectionIndex(index);
        // Automatically collapse zoomed projects if we scroll away from section index 1 (Projects)
        if (index !== 1 && selectedProject) {
          setSelectedProject(null);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeSectionIndex, selectedProject]);

  // Sound intensity decay cycle
  useEffect(() => {
    const timer = setInterval(() => {
      audioEngine.decayIntensity();
    }, 50);
    return () => clearInterval(timer);
  }, []);

  // Handle keys for modal exit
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
    <div className="relative min-h-screen text-white select-none">
      {/* Main Backing background with atmospheric glows and grid-starfield */}
      <div className="fixed inset-0 w-full h-full -z-20 bg-[#050508] overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#1e1b4b] rounded-full blur-[120px] opacity-30"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] bg-[#312e81] rounded-full blur-[100px] opacity-20"></div>
        <div className="absolute top-[30%] left-[40%] w-[20%] h-[20%] bg-[#6366f1] rounded-full blur-[150px] opacity-10"></div>
        <div className="absolute inset-0 opacity-15 pointer-events-none" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
      </div>

      {/* 2. Interactive Three.js R3F Canvas Layer */}
      <div className="fixed inset-0 w-full h-full -z-10 bg-transparent">
        <Canvas
          camera={{ position: [0, 0, 5.5], fov: 45 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          {/* Subtle Ambient Scene Lighting */}
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1.5} />

          {/* Starfield Backdrop */}
          <BackgroundSpace />

          {/* Core Morphing 3D Glass Blob */}
          <OrganicBlob
            scrollProgress={scrollProgress}
            activeSectionIndex={activeSectionIndex}
            zoomActive={!!selectedProject}
          />

          {/* Floating Hover/Click Nodes (Only visible in projects section) */}
          <InteractiveNodes
            activeSectionIndex={activeSectionIndex}
            onNodeSelect={setSelectedProject}
            selectedProject={selectedProject}
          />

          {/* Automated Camera Lerper and Zoom Engine */}
          <CameraController
            selectedProject={selectedProject}
            activeSectionIndex={activeSectionIndex}
          />
        </Canvas>
      </div>

      {/* 3. 2D Portfolio UI Overlay Layer */}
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
