import {
  Project,
  ActiveSection,
  SkillPillar,
  MilestoneItem,
  ValueProp,
} from "./types";

export const PROFILE = {
  name: "Syed Aafaq Arif",
  handle: "Arif13010",
  role: "AI Systems & Full-Stack Engineer",
  headlineRole: "AI Systems, Mobile & Full-Stack Engineer",
  location: "Hyderabad, India",
  institution: "Methodist College of Engineering & Technology",
  degree: "B.E. in Computer Science & Engineering",
  email: "syedaafaqarif2021@gmail.com",
  academicEmail: "160724733029@methodist.edu.in",
  githubUrl: "https://github.com/Arif13010",
  pillsyncApkUrl:
    "https://github.com/Arif13010/PillSync/releases/latest/download/PillSync.apk",
  statusText: "Open to Internships & Full-Stack / AI Engineering Roles",
};

export const HERO_METRICS = [
  { label: "Shipped Systems", value: "4+", detail: "Mobile, Web & AI" },
  { label: "Verified Tests", value: "136", detail: "100% Pass Suite" },
  { label: "AI Fast-Path", value: "<1s", detail: "Streaming Latency" },
  { label: "Indic OCR", value: "7 Langs", detail: "Live Android APK" },
];

export const VALUE_PROPS: ValueProp[] = [
  {
    id: "delivery",
    title: "Zero-to-One Product Delivery",
    metric: "APK + Live Cloud",
    description:
      "Ships complete products beyond prototypes—from signed Capacitor Android APKs (PillSync v1.6) to live Vercel full-stack web apps (RigForge AI).",
    accent: "sky",
  },
  {
    id: "hybrid-ai",
    title: "Pragmatic, Cost-Aware AI",
    metric: "Zero-Key & Hybrid",
    description:
      "Pairs LLM reasoning (Gemini, Ollama) with deterministic validators and offline fallbacks (Tesseract.js) so systems remain fast, reliable, and cost-efficient.",
    accent: "indigo",
  },
  {
    id: "quality",
    title: "Engineering Rigor & Privacy",
    metric: "136 Tests · DPDP",
    description:
      "Maintains automated unit test coverage, strict TypeScript contracts, and DPDP Act 2023 privacy-first consent flows across user-facing software.",
    accent: "emerald",
  },
];

export const SECTIONS: ActiveSection[] = [
  {
    id: "about",
    label: "Overview",
    title: "AI Systems, Mobile Apps & Interactive Web",
    subtitle:
      "Designing practical software that pairs resilient AI pipelines with crisp, responsive interfaces.",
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
    id: "milestones",
    label: "Background",
    title: "Education & Milestones",
    subtitle:
      "Academic foundation combined with continuous, verifiable product shipping.",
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
    filterGroup: "mobile",
    tagline: "Handwritten prescriptions simplified in 7 Indian languages.",
    impactBadge: "v1.6 Signed APK · 7 Languages",
    description:
      "AI-powered handwritten doctor prescription reader, multilingual translator, and smart medication reminder Android app.",
    challenge:
      "Patients and elderly caregivers frequently struggle to decipher handwritten prescriptions and dosage timings across regional languages.",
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
    color: "#0284c7",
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
    filterGroup: "ai",
    tagline: "Zero-API-key research, memory & motion-graphics orchestrator.",
    impactBadge: "136 Passing Tests · <1s Fast-Path",
    description:
      "Local-first AI agent combining persistent memory, AST dependency graphing, zero-key web intelligence, and programmatic video synthesis.",
    challenge:
      "Local LLM agents often suffer 30s+ prefill delays on simple queries and depend heavily on paid API keys for search, memory, and media.",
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
    color: "#7c3aed",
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
    id: "rigforge-ai",
    title: "RigForge AI",
    category: "Full-Stack AI · PC Builder",
    filterGroup: "web",
    tagline: "Deterministic hardware compatibility meets AI build planning.",
    impactBadge: "Live Production App · D3 Analytics",
    description:
      "Full-stack custom PC builder with deterministic compatibility validation, wattage & PSU sizing, D3 budget tracking, and Gemini AI build recommendations.",
    challenge:
      "Purely LLM-generated PC builds frequently hallucinate incompatible sockets, RAM generations, or under-sized power supplies.",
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
    color: "#059669",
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
  {
    id: "spatial-portfolio",
    title: "3D Spatial Portfolio",
    category: "WebGL · Creative Frontend",
    filterGroup: "web",
    tagline: "Procedural GLSL shaders & reactive Web Audio in the browser.",
    impactBadge: "WebGL 2 · Custom GLSL",
    description:
      "Interactive 3D developer portfolio featuring custom vertex/fragment shaders, orbital project nodes, and procedural ambient sound.",
    challenge:
      "Delivering an expressive 3D spatial experience with smooth 60fps camera choreography while keeping recruiter content scannable and accessible.",
    tech: [
      "React Three Fiber",
      "Three.js",
      "GLSL Shaders",
      "TypeScript",
      "Tailwind v4",
    ],
    year: "2026",
    nodePosition: [0.35, -1.65, 1.05],
    color: "#4f46e5",
    stats: [
      { label: "Render Engine", value: "WebGL 2" },
      { label: "Audio", value: "Web Audio" },
      { label: "Deploy", value: "Vercel" },
    ],
    longDescription:
      "Built on React Three Fiber and custom GLSL shaders, this portfolio pairs an adaptive holographic icosahedron core and particle field with smooth camera transitions, interactive case-study modals, Light/Dark studio theming, and an opt-in multi-oscillator Web Audio synthesizer.",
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
      "Crafting responsive React & TypeScript interfaces paired with Three.js, GLSL shaders, D3.js, and fluid motion design.",
    accent: "sky",
    tags: ["React 19", "TypeScript", "Tailwind CSS", "Three.js / R3F", "D3.js"],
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
      "Designing Express APIs, automated unit test suites, Vite build pipelines, and cloud deployments on Vercel.",
    accent: "purple",
    tags: ["Node.js / Express", "Vite", "Git / GitHub", "Vercel", "Unit Testing"],
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    id: "mcet",
    period: "2024 – Present",
    roleOrTitle: "B.E. in Computer Science & Engineering",
    organization: "Methodist College of Engineering & Technology · Hyderabad",
    type: "Education",
    summary:
      "Pursuing undergraduate engineering in Computer Science while building and shipping production AI, mobile, and full-stack web software.",
    tags: ["Data Structures", "AI Systems", "Software Architecture"],
  },
  {
    id: "pillsync-release",
    period: "2026",
    roleOrTitle: "PillSync v1.6 — Production Android Release",
    organization: "HealthTech Mobile Product",
    type: "Shipped Product",
    summary:
      "Engineered end-to-end prescription OCR (Gemini Vision + offline Tesseract.js), 7 Indic language translations including RTL Urdu, DPDP 2023 consent flow, and signed Android APK distribution.",
    tags: ["Capacitor 8", "Gemini Vision", "7 Indic Languages", "Signed APK"],
  },
  {
    id: "holmes-milestone",
    period: "2026",
    roleOrTitle: "Holmes Agent — Autonomous Local-First AI Core",
    organization: "Open-Architecture AI Tooling",
    type: "AI Engineering",
    summary:
      "Architected persistent memory (Mem0 + Letta), AST dependency graphing, zero-key YouTube claim fact-checking, Remotion 1080p motion graphics, and a 136-test passing suite.",
    tags: ["Python", "Ollama", "136 Unit Tests", "<1s Fast-Path"],
  },
  {
    id: "rigforge-milestone",
    period: "2026",
    roleOrTitle: "RigForge AI — Deterministic Full-Stack Web App",
    organization: "Live Cloud Deployment (Vercel)",
    type: "Shipped Product",
    summary:
      "Built a full-stack React 19 + Express hardware configurator combining deterministic socket/TDP/PSU validation with D3 budget analytics and Gemini recommendations.",
    tags: ["React 19", "Express", "D3.js", "Vercel"],
  },
];
