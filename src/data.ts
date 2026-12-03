import {
  Project,
  ActiveSection,
  SkillPillar,
  MilestoneItem,
} from "./types";

// TODO: Add GitHub repo URL if/when Holmes Agent is published publicly
export const HOLMES_REPO_URL = "";

export const PROFILE = {
  name: "Syed Aafaq Arif",
  handle: "Arif13010",
  role: "Computer Science student building web apps and Android tools",
  headlineRole: "B.E. Computer Science & Engineering @ MCET Hyderabad",
  location: "Hyderabad, India",
  institution: "Methodist College of Engineering & Technology",
  degree: "B.E. in Computer Science & Engineering",
  // TODO: Fill in your expected graduation year (e.g., "2028")
  graduationYear: "",
  email: "syedaafaqarif2021@gmail.com",
  academicEmail: "160724733029@methodist.edu.in",
  githubUrl: "https://github.com/Arif13010",
  pillsyncApkUrl:
    "https://github.com/Arif13010/PillSync/releases/latest/download/PillSync.apk",
  statusText: "Open to SWE & Full-Stack Internships · 2026",
};

export const SECTIONS: ActiveSection[] = [
  {
    id: "about",
    label: "Index",
    title: "Syed Aafaq Arif",
    subtitle:
      "B.E. Computer Science student building fast web apps, Android utilities, and practical software.",
  },
  {
    id: "projects",
    label: "Work",
    title: "Selected Work",
    subtitle:
      "Public web apps, Android releases, and software projects built to solve real problems.",
  },
  {
    id: "tech",
    label: "Capabilities",
    title: "Technical Foundation",
    subtitle:
      "Tools and runtimes actively used across my shipped repositories.",
  },
  {
    id: "milestones",
    label: "Timeline",
    title: "Education & Releases",
    subtitle: "Academic track paired with public software releases.",
  },
  {
    id: "contact",
    label: "Contact",
    title: "Get in Touch",
    subtitle:
      "Reach out for software engineering internships, code reviews, or technical discussions.",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "rigforge-ai",
    title: "RigForge AI",
    category: "Full-Stack Web · PC Configurator",
    filterGroup: "web",
    plainSummary:
      "Checks whether the PC parts you pick actually work together, then compares them side by side with prices in INR and USD.",
    tagline:
      "Deterministic PC hardware compatibility engine, 4-way Smartprix-style comparator & INR/USD catalog.",
    impactBadge: "105 Parts · 7 Unit Tests",
    description:
      "Custom PC builder combining deterministic socket, RAM, clearance, and PSU validation across 105 parts with INR/USD retail links, D3 budget breakdowns, and optional Gemini recommendations.",
    challenge:
      "LLMs frequently suggest incompatible CPU sockets, mismatched DDR4/DDR5 kits, or undersized PSUs when picking PC parts from prompts alone.",
    // TODO: Add screenshot file public/projects/rigforge-ai.png (1600x1000)
    image: "/projects/rigforge-ai.png",
    imageAlt: "RigForge AI hardware compatibility builder and side-by-side spec comparator interface",
    tech: [
      "TypeScript",
      "React 19",
      "Express",
      "D3.js",
      "Three.js",
      "Gemini API",
      "Tailwind CSS",
    ],
    year: "2026",
    nodePosition: [1.8, 0.75, 0.35],
    color: "#FF4D1F",
    stats: [
      { label: "Catalog", value: "105 Parts" },
      { label: "Currencies", value: "INR / USD" },
      { label: "Validation", value: "Deterministic" },
    ],
    longDescription:
      "RigForge AI places deterministic TypeScript rule checking ahead of LLM reasoning. It validates CPU sockets, memory generation, GPU length against chassis clearance, cooler height/TDP, and transient PSU wattage across 105 parts, while providing 4-way Smartprix-style spec comparisons, D3 budget allocation charts, and printable PDF build sheets.",
    highlights: [
      "Deterministic rule engine (`compatibilityEngine.ts`) catching hardware blockers offline before rendering suggestions",
      "Side-by-side 4-part spec comparator (`partComparison.ts`) highlighting category winners and quantified advantages",
      "Dual INR/USD pricing (`USD_TO_INR_RATE = 93`) with automated `node:test` unit coverage across core engines",
    ],
    links: [
      {
        label: "Live App",
        url: "https://rigforge-ai.vercel.app",
        kind: "live",
      },
      {
        label: "Source",
        url: "https://github.com/Arif13010/RigForge-AI",
        kind: "github",
      },
    ],
  },
  {
    id: "pillsync",
    title: "PillSync",
    category: "Android & Web · OCR Companion",
    filterGroup: "mobile",
    plainSummary:
      "Reads handwritten prescriptions from a photo and explains dosages in 7 Indian languages, with reminders on Android.",
    tagline:
      "Handwritten prescription reader, 7-language Indian translator, and offline Android reminder companion.",
    impactBadge: "v1.6 APK · 7 Languages",
    description:
      "Combines server-side Gemini Vision OCR with client-side Tesseract.js fallback, template-first regional translation, IndexedDB persistence, and native Android notifications.",
    challenge:
      "Patients and elderly caregivers struggle to interpret handwritten prescriptions or verify exact medicine dosages across Indian regional scripts.",
    // TODO: Add screenshot file public/projects/pillsync.png (1600x1000)
    image: "/projects/pillsync.png",
    imageAlt: "PillSync Android prescription OCR scanner and 7-language dosage breakdown",
    tech: [
      "TypeScript",
      "React 19",
      "Express",
      "Capacitor 8",
      "Tesseract.js",
      "IndexedDB",
      "Gemini API",
    ],
    year: "2026",
    nodePosition: [-1.75, 0.55, -0.35],
    color: "#111110",
    stats: [
      { label: "Scripts", value: "7 Languages" },
      { label: "Release", value: "v1.6 APK" },
      { label: "Storage", value: "IndexedDB" },
    ],
    longDescription:
      "PillSync decodes doctor prescriptions from camera photos, gallery uploads, HEIC files, or PDFs using pre-OCR blur checks, Gemini structured extraction, and local Tesseract.js fallback. Structured dosages map deterministically into English, Hindi, Urdu (RTL), Telugu, Bengali, Marathi, and Tamil with numeric preservation checks and Capacitor local alarms on Android.",
    highlights: [
      "2-layer translation architecture separating deterministic dosage templates from free-text translation",
      "Bidirectional number-preservation verification ensuring mg counts and schedules stay intact across languages",
      "Offline-first IndexedDB store paired with a signed Capacitor 8 Android release APK (v1.6)",
    ],
    links: [
      {
        label: "Download APK (v1.6)",
        url: "https://github.com/Arif13010/PillSync/releases/latest/download/PillSync.apk",
        kind: "apk",
      },
      {
        label: "Source",
        url: "https://github.com/Arif13010/PillSync",
        kind: "github",
      },
    ],
  },
  {
    id: "holmes-agent",
    title: "Holmes Agent",
    category: "Local CLI · Python Tooling",
    filterGroup: "ai",
    plainSummary:
      "A local, private AI assistant for the terminal that responds fast on ordinary computers.",
    tagline:
      "Local-first Python CLI assistant with fast-path query routing, memory layers, and media tooling.",
    impactBadge: "Local CLI · 136 Tests",
    description:
      "Terminal coding and research agent running against local Ollama models with fast-path routing on simple prompts, structured memory layers, and programmatic video scripts.",
    challenge:
      "Local Ollama setups incur heavy prefill latency when large tool schemas are sent on simple conversational turns.",
    // TODO: Add screenshot file public/projects/holmes-agent.png (1600x1000)
    image: "/projects/holmes-agent.png",
    imageAlt: "Holmes Agent terminal assistant session showing fast-path streaming output",
    tech: ["Python", "Ollama", "Mem0", "Remotion", "Rich CLI", "Pytest"],
    year: "2026",
    nodePosition: [-1.25, -1.15, 0.45],
    color: "#676259",
    stats: [
      { label: "Routing", value: "Fast-Path" },
      { label: "Suite", value: "136 Tests" },
      { label: "Runtime", value: "Local CLI" },
    ],
    longDescription:
      "Holmes Agent is a modular local Python environment exploring low-latency Ollama tool routing, persistent user preference blocks, YouTube transcript extraction/verification workflows, and automated Remotion scene generation.",
    highlights: [
      "Stripped fast-path system prompt for sub-second conversational responses on CPU/local GPUs",
      "Modular command routing for web search, YouTube transcript verification, and motion scenes",
      "Maintained 136 automated unit tests covering prompt parsing and tool dispatch",
    ],
    ...(HOLMES_REPO_URL
      ? { links: [{ label: "Source", url: HOLMES_REPO_URL, kind: "github" as const }] }
      : {}),
  },
  {
    id: "spatial-portfolio",
    title: "Spatial Index Portfolio",
    category: "Web Architecture · UI",
    filterGroup: "web",
    plainSummary:
      "This site, a readable editorial layout paired with an interactive 3D scene.",
    tagline:
      "Swiss grid layout pairing kinetic masked typography, dual Paper/Obsidian contrast, and Web Audio.",
    impactBadge: "React 19 · Motion",
    description:
      "Personal engineering index built with masked line-by-line typography reveals, interactive project index rows, and a printable ATS resume view.",
    challenge:
      "Standard developer landing pages rely on repetitive gradient cards that bury architecture context behind decorative visual clutter.",
    // TODO: Add screenshot file public/projects/spatial-portfolio.png (1600x1000)
    image: "/projects/spatial-portfolio.png",
    imageAlt: "Editorial Index Portfolio Swiss grid layout in paper and obsidian themes",
    tech: [
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Motion",
      "Web Audio API",
    ],
    year: "2026",
    nodePosition: [1.15, -1.25, -0.45],
    color: "#FF4D1F",
    stats: [
      { label: "Layout", value: "Swiss Grid" },
      { label: "Audio", value: "Web Audio" },
      { label: "Print", value: "ATS PDF" },
    ],
    longDescription:
      "Designed around clean paper-and-ink contrast, exposed hairline grids, and deliberate motion easing. Interactive index rows open structured case studies without cluttering the reading viewport.",
    highlights: [
      "Masked line-by-line typography reveals paired with shared-layout section indicators",
      "Desktop magnetic spring cursor and Paper / Obsidian contrast themes",
      "Built-in printable ATS resume modal styled cleanly via `@media print` rules",
    ],
    links: [
      {
        label: "Source",
        url: "https://github.com/Arif13010/PORTFOLIO",
        kind: "github",
      },
    ],
  },
];

export const SKILL_PILLARS: SkillPillar[] = [
  {
    id: "frontend",
    title: "01 / Web & Interface Engineering",
    description:
      "Building responsive React 19 interfaces in strict TypeScript with Tailwind CSS, Vite, Three.js / R3F, D3 data charts, and jsPDF export pipelines.",
    accent: "vermilion",
    tags: ["TypeScript", "React 19", "Tailwind CSS", "Vite", "Three.js", "D3.js"],
  },
  {
    id: "backend",
    title: "02 / Backend APIs & Persistence",
    description:
      "Writing REST endpoints in Node.js + Express, serverless Vercel handlers, browser-side IndexedDB stores, and JSON-backed domain engines.",
    accent: "ink",
    tags: ["Node.js", "Express", "IndexedDB", "Vercel Functions", "REST APIs"],
  },
  {
    id: "mobile",
    title: "03 / Android Packaging & Offline UX",
    description:
      "Packaging React web builds into signed Android release APKs with Capacitor 8, local notification scheduling, HEIC/PDF ingestion, and RTL typography.",
    accent: "stone",
    tags: ["Capacitor 8", "Android APK", "Local Notifications", "RTL Scripts", "jsPDF"],
  },
  {
    id: "ai",
    title: "04 / AI Integration & Testing",
    description:
      "Pairing Google Gemini structured outputs (`@google/genai`) with deterministic fallbacks (`tesseract.js`, rule validators) verified by automated unit tests.",
    accent: "vermilion",
    tags: ["Gemini API", "Tesseract.js", "node:test / tsx", "Ollama (CLI)", "Python (CLI)"],
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    id: "mcet",
    // TODO: Add month-level start/expected graduation dates when finalized
    period: PROFILE.graduationYear
      ? `2024 – ${PROFILE.graduationYear}`
      : "2024 – PRESENT",
    roleOrTitle: "B.E. in Computer Science & Engineering",
    organization: "Methodist College of Engineering & Technology · Hyderabad",
    type: "Education",
    summary:
      "Undergraduate CSE coursework focused on data structures, algorithms, software architecture, and practical application engineering.",
    tags: [
      "B.E. CSE",
      "Hyderabad",
      "MCET",
      ...(PROFILE.graduationYear ? [`Class of ${PROFILE.graduationYear}`] : []),
    ],
  },
  {
    id: "rigforge-milestone",
    // TODO: Add exact release month (e.g., "Nov 2026")
    period: "2026",
    roleOrTitle: "RigForge AI — Web App & Unit Suite",
    organization: "Vercel + GitHub Public Release",
    type: "Shipped Product",
    summary:
      "Built a 105-part PC configurator with deterministic socket/clearance/PSU checks, Smartprix-style 4-way comparison, INR/USD currency support, and passing unit tests.",
    tags: ["React 19", "Express", "D3.js", "105 Parts"],
  },
  {
    id: "pillsync-release",
    // TODO: Add exact release month for v1.6 APK
    period: "2026",
    roleOrTitle: "PillSync v1.6 — Signed Android APK",
    organization: "GitHub Releases (com.pillsync.app)",
    type: "Shipped Product",
    summary:
      "Shipped handwritten prescription OCR (Gemini + offline Tesseract.js), 7 Indian language translations with numeric checks, IndexedDB storage, and Capacitor Android APK builds.",
    tags: ["Capacitor 8", "Tesseract.js", "7 Languages", "v1.6 APK"],
  },
  {
    id: "holmes-milestone",
    // TODO: Add exact month-level milestone date
    period: "2026",
    roleOrTitle: "Holmes Agent — Local CLI Tooling",
    organization: "Local Python Research Environment",
    type: "AI Engineering",
    summary:
      "Built local Ollama fast-path prompt routing, structured memory integration, transcript verification scripts, and Remotion video tooling.",
    tags: ["Python", "Ollama", "Remotion", "136 Tests"],
  },
];
