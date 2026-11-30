import { Project, ActiveSection, SkillPillar } from "./types";

export const PROFILE = {
  name: "Syed Aafaq Arif",
  handle: "Arif13010",
  role: "AI Systems & Full-Stack Mobile/Web Engineer",
  location: "Hyderabad, India",
  institution: "Methodist College of Engineering & Technology",
  email: "syedaafaqarif2021@gmail.com",
  academicEmail: "160724733029@methodist.edu.in",
  githubUrl: "https://github.com/Arif13010",
  pillsyncApkUrl:
    "https://github.com/Arif13010/PillSync/releases/latest/download/PillSync.apk",
  statusText: "Open to Engineering Roles & Freelance",
};

export const SECTIONS: ActiveSection[] = [
  {
    id: "about",
    label: "About",
    title: "AI Systems, Mobile Apps & Interactive Web",
    subtitle:
      "Designing practical software that pairs resilient AI pipelines with clean, responsive interfaces.",
  },
  {
    id: "projects",
    label: "Projects",
    title: "Selected Work",
    subtitle:
      "Shipped Android releases, local-first autonomous AI tooling, and interactive 3D web applications.",
  },
  {
    id: "tech",
    label: "Stack",
    title: "Engineering Stack",
    subtitle:
      "End-to-end execution across TypeScript, Python AI agents, mobile runtimes, and WebGL.",
  },
  {
    id: "contact",
    label: "Contact",
    title: "Let's Build Together",
    subtitle:
      "Available for internships, full-stack engineering roles, and select AI product collaborations.",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "pillsync",
    title: "PillSync",
    category: "HealthTech · Android & AI",
    tagline: "Handwritten prescriptions simplified in 7 Indian languages.",
    description:
      "AI-powered handwritten doctor prescription reader, multilingual translator, and smart medication reminder Android app.",
    tech: [
      "React 19",
      "TypeScript",
      "Gemini AI",
      "Tesseract.js",
      "Capacitor 8",
      "Flutter",
    ],
    year: "2026",
    nodePosition: [2.1, 0.9, 0.7],
    color: "#38bdf8",
    stats: [
      { label: "Languages", value: "7 Indic" },
      { label: "Android Build", value: "v1.6 APK" },
      { label: "Privacy", value: "DPDP 2023" },
    ],
    longDescription:
      "PillSync decodes handwritten doctor prescriptions using Gemini Vision OCR with an offline Tesseract.js fallback, translates dosage instructions into English, Hindi, Urdu (full RTL), Telugu, Bengali, Marathi, and Tamil, and schedules native Android medication alarms.",
    highlights: [
      "Pre-OCR blur, darkness, and resolution quality inspector for camera & gallery uploads",
      "Signed Android release APK (v1.6) built with Capacitor 8 & custom native alarm scheduling",
      "DPDP Act 2023 consent workflow, multi-profile family support, and PDF summary export",
    ],
    links: [
      {
        label: "Download APK (v1.6)",
        url: "https://github.com/Arif13010/PillSync/releases/latest/download/PillSync.apk",
        kind: "apk",
      },
      {
        label: "GitHub Repo",
        url: "https://github.com/Arif13010/PillSync",
        kind: "github",
      },
    ],
  },
  {
    id: "holmes-agent",
    title: "Holmes Agent",
    category: "Autonomous AI · Python",
    tagline: "Zero-API-key research, memory & motion-graphics orchestrator.",
    description:
      "Local-first AI agent combining persistent memory, AST dependency graphing, zero-key web intelligence, and programmatic video synthesis.",
    tech: [
      "Python",
      "Ollama",
      "Mem0 & Letta",
      "Axon AST",
      "Remotion",
      "Rich CLI",
    ],
    year: "2026",
    nodePosition: [-2.2, 0.45, -0.4],
    color: "#c084fc",
    stats: [
      { label: "Fast-Path", value: "<1s" },
      { label: "Test Suite", value: "136 Passing" },
      { label: "API Cost", value: "Zero-Key" },
    ],
    longDescription:
      "Holmes Agent is a modular local-first research and coding assistant powered by Ollama, Mem0, Letta, and Axon AST graphs. It routes simple queries to sub-second streaming while orchestrating multi-step research, YouTube transcript fact-checking, FLUX.1 image generation, and Remotion MP4 motion graphics without paid API keys.",
    highlights: [
      "Sub-second fast-path routing by stripping heavy tool schemas on conversational queries",
      "Zero-key YouTube transcript summarization with live web claim verification badges",
      "Programmatic 1080p Remotion motion-graphics video & procedural stereo audio synthesis",
    ],
  },
  {
    id: "spatial-portfolio",
    title: "3D Spatial Portfolio",
    category: "WebGL · Creative Frontend",
    tagline: "Procedural GLSL shaders & reactive Web Audio in the browser.",
    description:
      "Interactive 3D developer portfolio featuring custom vertex/fragment shaders, orbital project nodes, and procedural ambient sound.",
    tech: [
      "React Three Fiber",
      "Three.js",
      "GLSL Shaders",
      "TypeScript",
      "Tailwind v4",
    ],
    year: "2026",
    nodePosition: [0.35, -1.65, 1.05],
    color: "#6366f1",
    stats: [
      { label: "Render Engine", value: "WebGL 2" },
      { label: "Audio", value: "Web Audio" },
      { label: "Deploy", value: "Vercel" },
    ],
    longDescription:
      "Built on React Three Fiber and custom GLSL shaders, this portfolio pairs a morphing holographic icosahedron core and 1,200-star particle field with smooth camera transitions, glassmorphic project inspection modals, and an opt-in multi-oscillator Web Audio synthesizer.",
    highlights: [
      "Custom Fresnel & harmonic displacement GLSL shaders running completely on the GPU",
      "Orbital 3D project nodes with smooth camera focus lerping and keyboard navigation",
      "Opt-in procedural lowpass ambient synth that reacts dynamically to scroll velocity",
    ],
    links: [
      {
        label: "GitHub Repo",
        url: "https://github.com/Arif13010/PORTFOLIO",
        kind: "github",
      },
      {
        label: "Live Site",
        url: "https://portfolio-beige-eta-84.vercel.app",
        kind: "live",
      },
    ],
  },
  {
    id: "rigforge-ai",
    title: "RigForge AI",
    category: "Full-Stack AI · PC Builder",
    tagline: "Deterministic hardware compatibility meets AI build planning.",
    description:
      "Full-stack custom PC builder with deterministic compatibility validation, wattage & PSU sizing, D3 budget tracking, and Gemini AI build recommendations.",
    tech: [
      "React 19",
      "TypeScript",
      "Express",
      "D3.js",
      "Gemini AI",
      "Tailwind v4",
    ],
    year: "2026",
    nodePosition: [-0.9, 1.65, -0.8],
    color: "#34d399",
    stats: [
      { label: "Catalog", value: "32 Parts" },
      { label: "Budget UI", value: "D3 Chart" },
      { label: "Validation", value: "Deterministic" },
    ],
    longDescription:
      "RigForge AI combines a deterministic PC compatibility engine—checking socket, chipset, RAM generation, clearance, TDP, and PSU sizing—with live D3 budget tracking, thermal/power stress simulations, future-proofing scores, PDF build sheet export, and Gemini-powered AI recommendations.",
    highlights: [
      "Deterministic compatibility, TDP wattage, and recommended PSU validation across 32 hardware components",
      "Interactive D3 budget visualization, side-by-side part comparison, price alerts, and PDF build export",
      "Optional Gemini AI build recommender, upgrade-path planner, and persistent hardware assistant",
    ],
    links: [
      {
        label: "Live Demo",
        url: "https://rigforge-ai.vercel.app",
        kind: "live",
      },
      {
        label: "GitHub Repo",
        url: "https://github.com/Arif13010/RigForge-AI",
        kind: "github",
      },
    ],
  },
];

export const SKILL_PILLARS: SkillPillar[] = [
  {
    id: "ai",
    title: "AI & Agent Systems",
    description:
      "Building practical OCR pipelines, tool-calling agents, persistent memory layers, and local-first LLM workflows.",
    accent: "indigo",
    tags: ["Gemini API", "Ollama", "Tesseract.js", "Mem0 / Letta", "Python"],
  },
  {
    id: "frontend",
    title: "Frontend & 3D Web",
    description:
      "Crafting responsive React & TypeScript interfaces paired with Three.js, GLSL shaders, and fluid motion design.",
    accent: "sky",
    tags: ["React 19", "TypeScript", "Tailwind CSS", "Three.js / R3F", "Motion"],
  },
  {
    id: "mobile",
    title: "Mobile Engineering",
    description:
      "Shipping signed Android APKs with Capacitor, native alarms, offline-first persistence, and Flutter architectures.",
    accent: "emerald",
    tags: ["Capacitor 8", "Android SDK", "Flutter", "Local Alarms", "Signed APK"],
  },
  {
    id: "backend",
    title: "Backend & Delivery",
    description:
      "Designing Express APIs, automated test suites, Vite build pipelines, and zero-downtime cloud deployments.",
    accent: "purple",
    tags: ["Node.js / Express", "Vite", "Git / GitHub", "Vercel", "Unit Testing"],
  },
];
