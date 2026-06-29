import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, Layers, Monitor, Cpu, Mail, ExternalLink, Scroll, Volume2, VolumeX } from "lucide-react";
import { Project, ActiveSection } from "../types";
import { PROJECTS, SECTIONS } from "../data";
import { audioEngine } from "../lib/audioEngine";

interface PortfolioUIProps {
  activeSectionIndex: number;
  scrollProgress: number;
  selectedProject: Project | null;
  onCloseProject: () => void;
  onSelectProject: (project: Project) => void;
}

export default function PortfolioUI({
  activeSectionIndex,
  scrollProgress,
  selectedProject,
  onCloseProject,
  onSelectProject,
}: PortfolioUIProps) {
  const [isMuted, setIsMuted] = useState(audioEngine.getMuteState());

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const toggleMute = () => {
    const nextMuteState = audioEngine.toggleMute();
    setIsMuted(nextMuteState);
  };


  return (
    <div className="relative z-10 w-full text-white font-sans pointer-events-none">
      {/* 1. Global Futuristic Header */}
      <header className="fixed top-0 left-0 w-full flex items-center justify-between px-6 md:px-12 py-8 z-50 pointer-events-auto backdrop-blur-[2px] bg-gradient-to-b from-[#050508]/40 to-transparent">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 border border-white/20 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
          <span className="text-sm font-display font-medium tracking-tighter uppercase text-[#f5f5f7]">
            Aether Studio
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[0.2em] font-semibold text-white/50">
          {SECTIONS.map((sec, idx) => (
            <button
              key={sec.id}
              onClick={() => scrollToSection(sec.id)}
              className={`hover:text-white transition-colors duration-300 cursor-pointer relative py-1 ${
                activeSectionIndex === idx ? "text-white font-semibold" : ""
              }`}
            >
              {sec.id}
              {activeSectionIndex === idx && (
                <motion.div
                  layoutId="activeDot"
                  className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#6366f1]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Minimalist Tech Timestamp & Sound Engine Controls */}
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex flex-col items-end font-mono text-[9px] text-white/30 leading-normal uppercase tracking-widest">
            <span>COORDINATES: 40.7128° N, 74.0060° W</span>
            <span>SYSTEM: ACTIVE // VOL. 04</span>
          </div>

          <button
            onClick={toggleMute}
            className="flex items-center gap-3 px-3.5 py-2 border border-white/10 hover:border-indigo-500/30 rounded-full bg-white/[0.02] hover:bg-white/[0.06] text-white/50 hover:text-white transition-all duration-300 cursor-pointer pointer-events-auto text-[9px] font-mono tracking-widest font-semibold"
            title="Toggle Procedural Atmospheric Sound"
          >
            {isMuted ? (
              <>
                <VolumeX className="h-3 w-3 text-white/40" />
                <span>AMBIENT OFF</span>
              </>
            ) : (
              <>
                <div className="flex items-end gap-[1.5px] h-3.5 w-3">
                  <span className="w-[1.5px] bg-indigo-400 rounded-full sound-bar-1" style={{ height: '4px' }}></span>
                  <span className="w-[1.5px] bg-indigo-400 rounded-full sound-bar-2" style={{ height: '4px' }}></span>
                  <span className="w-[1.5px] bg-indigo-400 rounded-full sound-bar-3" style={{ height: '4px' }}></span>
                  <span className="w-[1.5px] bg-indigo-400 rounded-full sound-bar-4" style={{ height: '4px' }}></span>
                </div>
                <span className="text-indigo-400 font-bold">AMBIENT LIVE</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* 2. Left-Side Vertical Section Navigation Indicator */}
      <div className="fixed left-6 md:left-12 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center space-y-6 pointer-events-auto">
        <div className="h-16 w-px bg-gradient-to-b from-transparent to-white/10" />
        {SECTIONS.map((sec, idx) => (
          <button
            key={sec.id}
            onClick={() => scrollToSection(sec.id)}
            className="group relative flex items-center justify-center cursor-pointer"
          >
            <div
              className={`h-2 w-2 rounded-full border transition-all duration-300 ${
                activeSectionIndex === idx
                  ? "bg-[#6366f1] border-[#6366f1] scale-125 shadow-[0_0_10px_#6366f1]"
                  : "bg-transparent border-white/30 group-hover:border-white group-hover:scale-110"
              }`}
            />
            {/* Tooltip */}
            <span className="absolute left-6 font-mono text-[9px] text-white/40 group-hover:text-white uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
              {sec.id}
            </span>
          </button>
        ))}
        <div className="h-16 w-px bg-gradient-to-t from-transparent to-white/10" />
      </div>

      {/* Left-Side Vertical Ornaments: "Scroll to Navigate" */}
      <div className="fixed left-6 md:left-12 bottom-12 z-40 hidden sm:flex flex-col gap-8 items-start pointer-events-auto select-none">
        <div className="rotate-[-90deg] origin-left text-[9px] uppercase tracking-[0.4em] text-white/20 font-semibold">
          Scroll to Navigate
        </div>
        <div className="h-12 w-[1px] bg-white/10 ml-1"></div>
      </div>

      {/* 3. Section Content Overlays that scroll naturally */}
      <main className="w-full">
        {/* Section 0: ABOUT */}
        <section
          id="about"
          className="w-full min-h-screen flex items-center justify-center px-6 md:px-24 py-20"
        >
          <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-7 space-y-8 pointer-events-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-4"
              >
                <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono tracking-widest text-[#6366f1] uppercase">
                  <span>CREATIVE FRONTEND & 3D INTERACTION</span>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-light tracking-tight text-[#f5f5f7] leading-tight">
                  The Architecture of <br />
                  <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Fluidity
                  </span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="text-white/60 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-xl"
              >
                I develop highly polished, immersive digital products that blend physical 3D simulations, organic mathematics, and modern, Apple-style minimalist design structures.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex flex-wrap gap-4 pt-4"
              >
                <button
                  onClick={() => scrollToSection("projects")}
                  className="px-6 py-3 bg-[#6366f1] hover:bg-[#4f46e5] rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer shadow-[0_4px_20px_rgba(99,102,241,0.3)] flex items-center space-x-2"
                >
                  <span>Explore Artifacts</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="px-6 py-3 border border-white/10 hover:bg-white/5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer flex items-center space-x-2"
                >
                  <span>Get In Touch</span>
                </button>
              </motion.div>
            </div>
            
            {/* Right decorative detail */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden md:col-span-5 md:flex flex-col items-start pl-8 text-white/30 font-mono text-[10px] space-y-6"
            >
              <div className="space-y-1">
                <span className="text-white/20 block">// FOCUS AREA</span>
                <span className="text-white/80 text-xs block font-display font-medium">Procedural Materials & GLSL Shaders</span>
              </div>
              <div className="space-y-1">
                <span className="text-white/20 block">// DESIGN SYSTEM</span>
                <span className="text-white/80 text-xs block font-display font-medium">Bento-grid layouts & frosted glass</span>
              </div>
              <div className="space-y-1">
                <span className="text-white/20 block">// RENDER ENGINE</span>
                <span className="text-white/80 text-xs block font-display font-medium">WebGL, Three.js, R3F Integration</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 1: PROJECTS */}
        <section
          id="projects"
          className="w-full min-h-screen flex items-center justify-center px-6 md:px-24 py-20 relative bg-gradient-to-b from-transparent via-[#050508]/40 to-transparent"
        >
          <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            {/* Left Column: Context Guidance */}
            <div className="md:col-span-5 space-y-6 pointer-events-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-3"
              >
                <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono tracking-widest text-indigo-400 uppercase">
                  <span>INTERACTIVE ARTIFACTS</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-display font-light tracking-tight text-[#f5f5f7]">
                  Click to <br />
                  <span className="font-semibold text-indigo-400">Explore Nodes</span>
                </h2>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="text-white/60 text-sm font-light leading-relaxed"
              >
                Click any of the floating nodes or interactive hotspots around the central shape to zoom the physical scene and review rich performance metrics.
              </motion.p>

              {/* Sidebar Project Click Lists */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="space-y-3 pt-4"
              >
                <span className="text-[10px] font-mono text-white/30 block uppercase tracking-widest">
                  Quick Select
                </span>
                <div className="flex flex-col space-y-2">
                  {PROJECTS.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => onSelectProject(project)}
                      className="w-full flex items-center justify-between p-3 rounded-xl border border-white/5 hover:border-indigo-500/30 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300 text-left cursor-pointer group"
                    >
                      <div className="space-y-0.5">
                        <span className="text-[9px] font-mono text-white/40 block uppercase tracking-wider">
                          {project.category}
                        </span>
                        <span className="text-sm font-semibold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400">
                          {project.title}
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-white/30 group-hover:text-white transition-colors" />
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right column: Negative Space for 3D Blob and Nodes */}
            <div className="hidden md:col-span-7 h-[400px]">
              {/* Space left open for the 3D canvas rendering on the right */}
            </div>
          </div>
        </section>

        {/* Section 2: TECH STACK */}
        <section
          id="tech"
          className="w-full min-h-screen flex items-center justify-center px-6 md:px-24 py-20"
        >
          <div className="w-full max-w-5xl space-y-12">
            <div className="max-w-2xl space-y-3 pointer-events-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-3"
              >
                <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono tracking-widest text-emerald-400 uppercase">
                  <span>THE ENGINEERING ENGINE</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-display font-light tracking-tight text-[#f5f5f7]">
                  Our Technology <span className="font-semibold text-emerald-400">Ecosystem</span>
                </h2>
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="text-white/60 text-sm font-light max-w-lg"
              >
                We design and engineer bespoke, high-performance web products utilizing modern GPU, shader, and native module components.
              </motion.p>
            </div>

            {/* Bento Grid layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pointer-events-auto">
              {/* Tech Pillar 1 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/30 transition-all duration-300 hover:bg-white/[0.04] space-y-6"
              >
                <div className="h-10 w-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Layers className="h-5 w-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold font-display">Graphics Core</h3>
                  <p className="text-white/50 text-xs font-light leading-relaxed">
                    Custom GLSL vertex and fragment shaders running complex noise functions completely on the GPU, avoiding CPU bottlenecks.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {["WebGL 2", "GLSL Shaders", "Three.js", "R3F"].map((t) => (
                    <span key={t} className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-md font-mono text-[9px] text-white/50">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Tech Pillar 2 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 transition-all duration-300 hover:bg-white/[0.04] space-y-6"
              >
                <div className="h-10 w-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Monitor className="h-5 w-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold font-display">Fluid Interface</h3>
                  <p className="text-white/50 text-xs font-light leading-relaxed">
                    A beautiful, responsive front-end interface utilizing absolute overlays, premium glassmorphic cards, and spring-based animations.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {["React 19", "Tailwind CSS", "Motion", "Apple UI"].map((t) => (
                    <span key={t} className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-md font-mono text-[9px] text-white/50">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Tech Pillar 3 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-purple-500/30 transition-all duration-300 hover:bg-white/[0.04] space-y-6"
              >
                <div className="h-10 w-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <Cpu className="h-5 w-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold font-display">Build Execution</h3>
                  <p className="text-white/50 text-xs font-light leading-relaxed">
                    Ultra-optimized build and dependency tree compiling to clean bundles, with file types fully checked and resolved.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {["TypeScript 5", "Vite 6", "NPM Pack", "ESNext"].map((t) => (
                    <span key={t} className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-md font-mono text-[9px] text-white/50">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section 3: CONTACT */}
        <section
          id="contact"
          className="w-full min-h-screen flex flex-col justify-between px-6 md:px-24 py-20 relative bg-gradient-to-t from-[#050508] via-transparent to-transparent"
        >
          {/* Top Filler to assist vertical grid structure */}
          <div className="hidden sm:block" />

          {/* Main Block */}
          <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-12 items-center my-auto">
            <div className="md:col-span-8 space-y-8 pointer-events-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-4"
              >
                <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono tracking-widest text-indigo-400 uppercase">
                  <span>INITIATE CONNECTION</span>
                </div>
                <h2 className="text-4xl sm:text-6xl font-display font-light tracking-tight text-[#f5f5f7] leading-none">
                  Let's shape <br />
                  <span className="font-semibold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    the digital future.
                  </span>
                </h2>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="text-white/60 text-sm sm:text-base font-light max-w-xl leading-relaxed"
              >
                If you have an extraordinary project, are looking to build a high-performance interactive 3D product, or simply want to say hello, feel free to drop me a message.
              </motion.p>

              {/* Action buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex flex-wrap gap-4 pt-4"
              >
                <a
                  href="mailto:syedaafaqarif2021@gmail.com"
                  className="px-6 py-3.5 bg-white text-black hover:bg-[#e4e4e7] rounded-full text-[10px] uppercase font-bold tracking-widest transition-all duration-300 cursor-pointer flex items-center space-x-2 shadow-2xl"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Developer</span>
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-full text-[10px] uppercase font-bold tracking-widest transition-all duration-300 cursor-pointer flex items-center space-x-2"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>GitHub Profile</span>
                </a>
              </motion.div>
            </div>
          </div>

          {/* Minimalist Footer from Immersive UI */}
          <footer className="w-full max-w-5xl mx-auto pt-12 flex flex-col md:flex-row items-center justify-between border-t border-white/10 font-mono text-[10px] text-white/30 space-y-6 md:space-y-0 leading-normal">
            <div className="flex flex-col sm:flex-row gap-8 sm:gap-12 text-center sm:text-left">
              <div>
                <p className="uppercase tracking-widest mb-1 text-white/20">Location</p>
                <p className="text-white/60">40.7128° N, 74.0060° W</p>
              </div>
              <div>
                <p className="uppercase tracking-widest mb-1 text-white/20">Status</p>
                <p className="text-emerald-400 flex items-center justify-center sm:justify-start gap-2">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                  Available for freelance
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <div className="w-10 h-[1px] bg-white/20"></div>
              <span className="uppercase tracking-[0.2em] font-medium text-white/60">Vol. 04 — Obsidian</span>
            </div>
          </footer>
        </section>
      </main>

      {/* 4. Active Glassmorphic Project Overlay (AnimatePresence) */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 pointer-events-auto bg-[#030305]/60 backdrop-blur-md">
            {/* Click-out blocker */}
            <div
              className="absolute inset-0 cursor-default"
              onClick={onCloseProject}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d15]/80 backdrop-blur-2xl shadow-[0_30px_100px_rgba(0,0,0,0.8)] flex flex-col md:flex-row"
              style={{
                boxShadow: `0 30px 100px -10px ${selectedProject.color}15`,
              }}
            >
              {/* Highlight bar with project color */}
              <div
                className="absolute top-0 left-0 w-full h-1"
                style={{ backgroundColor: selectedProject.color }}
              />

              {/* Close Button */}
              <button
                onClick={onCloseProject}
                className="absolute top-4 right-4 z-50 h-8 w-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Card Main Info Column */}
              <div className="p-8 md:p-10 flex-1 space-y-6">
                <div className="space-y-2">
                  <span
                    className="text-[10px] font-mono uppercase tracking-[0.3em] font-bold"
                    style={{ color: selectedProject.color }}
                  >
                    {selectedProject.category} // {selectedProject.year}
                  </span>
                  <h3 className="text-3xl font-display font-light text-white tracking-tight">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs font-mono text-white/40 italic">
                    "{selectedProject.tagline}"
                  </p>
                </div>

                <p className="text-white/60 text-xs sm:text-sm font-light leading-relaxed">
                  {selectedProject.longDescription}
                </p>

                {/* Tech tags */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-white/30 block uppercase tracking-[0.2em] font-semibold">
                    SYSTEM COMPONENTS
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tech.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md border border-white/5 bg-white/5 font-mono text-[9px] text-white/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Apple-style Stats sidebar */}
              <div className="p-8 md:p-10 bg-white/[0.01] border-t md:border-t-0 md:border-l border-white/5 w-full md:w-64 flex flex-col justify-center space-y-8">
                <span className="text-[10px] font-mono text-white/30 block uppercase tracking-[0.2em] font-semibold text-center md:text-left">
                  PERFORMANCE METRICS
                </span>

                <div className="space-y-6 flex flex-row md:flex-col justify-around md:justify-start gap-4 md:space-y-6">
                  {selectedProject.stats.map((stat, i) => (
                    <div key={i} className="text-center md:text-left">
                      <span className="text-[10px] font-mono text-white/40 block uppercase">
                        {stat.label}
                      </span>
                      <span
                        className="text-2xl sm:text-3xl font-display font-light tracking-tight"
                        style={{ color: selectedProject.color }}
                      >
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 hidden md:block">
                  <button
                    onClick={onCloseProject}
                    className="w-full py-2.5 rounded-xl text-center text-xs font-mono font-semibold uppercase tracking-widest border border-white/10 hover:bg-white/10 transition-colors cursor-pointer text-white/50 hover:text-white"
                  >
                    DISMISS ARTIFACT
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
