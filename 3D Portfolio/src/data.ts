import { Project, ActiveSection } from "./types";

export const SECTIONS: ActiveSection[] = [
  {
    id: "about",
    title: "The Architecture of Fluidity",
    subtitle: "A digital canvas merging organic mathematics with architectural minimalism.",
  },
  {
    id: "projects",
    title: "Interactive Artifacts",
    subtitle: "Explore interactive nodes floating around the central core to inspect physical and spatial concepts.",
  },
  {
    id: "tech",
    title: "The Engineering Engine",
    subtitle: "A modern technological engine utilizing GPU acceleration, shaders, and React Three Fiber.",
  },
  {
    id: "contact",
    title: "Initiate Connection",
    subtitle: "Available for select freelance, artistic collaborations, and visionary engineering roles.",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "neural-lens",
    title: "Neural Lens v1.0",
    category: "Spatial AI Engine",
    tagline: "Volumetric machine perception.",
    description: "An AI-powered spatial vision engine designed to analyze complex volumetric environments in real-time.",
    tech: ["TypeScript", "WebGPU", "React Three Fiber", "GLSL"],
    year: "2026",
    nodePosition: [2.2, 1.0, 0.8],
    color: "#00f0ff", // cyan
    stats: [
      { label: "Latency", value: "1.8ms" },
      { label: "Precision", value: "99.4%" },
      { label: "Volumetric Rate", value: "120 fps" },
    ],
    longDescription: "Neural Lens represents a leap forward in real-time stereoscopic vision analysis. Designed for next-generation spatial computing interfaces, it generates continuous depth maps and matches objects semantically within a sub-2 millisecond interval. The rendering system is built entirely on top of optimized custom shaders, utilizing hardware-accelerated volumetric ray-marching algorithms.",
  },
  {
    id: "aether-os",
    title: "Aether OS",
    category: "Ambient Interface",
    tagline: "An operating system built of light.",
    description: "A futuristic operating system concept focusing on gesture-based, fluid glassmorphic interactions and zero latency.",
    tech: ["React", "Rust Core", "WebAssembly", "Three.js"],
    year: "2025",
    nodePosition: [-2.4, 0.4, -0.6],
    color: "#ff007f", // hot pink/neon magenta
    stats: [
      { label: "Memory Footprint", value: "48MB" },
      { label: "Response Delay", value: "0.4ms" },
      { label: "UI Framerate", value: "144Hz" },
    ],
    longDescription: "Aether OS redefines human-computer interaction by abandoning traditional windows, files, and folders in favor of an interactive, spatial fluid environment. Built on a ultra-lightweight Rust kernel, the entire system interface is compiled directly into WebAssembly, achieving maximum performance. Interactions utilize natural hand gestures translated through modern camera APIs, displaying smooth organic glass responses.",
  },
  {
    id: "nova-quantum",
    title: "Nova Quantum",
    category: "Simulation Core",
    tagline: "Quantum-scale particles in motion.",
    description: "A distributed, web-based simulation engine capable of computing millions of self-interacting atomic particles.",
    tech: ["Three.js", "C++ WASM", "WebGL 2", "Tailwind"],
    year: "2026",
    nodePosition: [0.2, -1.8, 1.2],
    color: "#a020f0", // neon purple
    stats: [
      { label: "Particle Capacity", value: "4.2 Million" },
      { label: "Thread Efficiency", value: "98.2%" },
      { label: "Compute Shader", value: "Active" },
    ],
    longDescription: "Nova Quantum leverages modern compute shaders and multi-threaded Web Workers to run highly realistic chemical and atomic physical simulations right in your web browser. This tool helps researchers visualize protein folding, lattice configurations, and gas-dynamics with interactive 3D particle feeds running at solid 60+ FPS, all styled inside a modern, Apple-inspired analytics dashboard.",
  },
];
