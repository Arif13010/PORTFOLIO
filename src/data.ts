import {
  Project,
  ActiveSection,
  SkillPillar,
  MilestoneItem,
} from "./types";

export const PROFILE = {
  name: "Syed Aafaq Arif",
  handle: "Arif13010",
  role: "Computer Science student building web apps and Android tools",
  headlineRole: "B.E. Computer Science & Engineering @ MCET Hyderabad",
  location: "Hyderabad, India",
  institution: "Methodist College of Engineering & Technology",
  degree: "B.E. in Computer Science & Engineering",
  graduationYear: "2028",
  email: "syedaafaqarif2021@gmail.com",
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
    label: "Stack",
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
    image: "/projects/rigforge-ai.png",
    imageAlt: "RigForge AI landing hero, system ledger, and deterministic validation sequence",
    gallery: [
      {
        label: "Overview",
        src: "/projects/rigforge-ai.png",
        alt: "RigForge AI landing hero, system ledger, and deterministic validation sequence",
      },
      {
        label: "Builder Demo",
        src: "/projects/rigforge-demo.png",
        alt: "RigForge AI 8-slot System Builder showing verified compatibility, wattage headroom, and INR pricing",
      },
      {
        label: "Catalog & Audit",
        src: "/projects/rigforge-catalog.png",
        alt: "RigForge AI parts catalog with compatibility filter and build health meter",
      },
    ],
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
    impactBadge: "v1.9 APK · 7 Languages",
    description:
      "Combines server-side Gemini Vision OCR with client-side Tesseract.js fallback, template-first regional translation, IndexedDB persistence, and native Android notifications.",
    challenge:
      "Patients and elderly caregivers struggle to interpret handwritten prescriptions or verify exact medicine dosages across Indian regional scripts.",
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
    stats: [
      { label: "Scripts", value: "7 Languages" },
      { label: "Release", value: "v1.9 APK" },
      { label: "Storage", value: "IndexedDB" },
    ],
    longDescription:
      "PillSync decodes doctor prescriptions from camera photos, gallery uploads, HEIC files, or PDFs using pre-OCR blur checks, Gemini structured extraction, and local Tesseract.js fallback. Structured dosages map deterministically into English, Hindi, Urdu (RTL), Telugu, Bengali, Marathi, and Tamil with numeric preservation checks, clinical adherence and refill-runway gauges, plain-English briefs, bottle supply tracking, and Capacitor local alarms on Android.",
    highlights: [
      "2-layer translation architecture separating deterministic dosage templates from free-text translation",
      "Clinical adherence ring, refill-runway gauge, 2-second glance widget, and plain-English dosage/supply briefs",
      "Offline-first IndexedDB store paired with a signed Capacitor 8 Android release APK & home widget (v1.9)",
    ],
    links: [
      {
        label: "Download APK (v1.9)",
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
];

export const SKILL_PILLARS: SkillPillar[] = [
  {
    id: "frontend",
    title: "01 / Web & Interface Engineering",
    description:
      "Building responsive React 19 interfaces in strict TypeScript with Tailwind CSS, Vite, Three.js / R3F, D3 data charts, and jsPDF export pipelines.",
    tags: ["TypeScript", "React 19", "Tailwind CSS", "Vite", "Three.js", "D3.js"],
  },
  {
    id: "backend",
    title: "02 / Backend APIs & Persistence",
    description:
      "Writing REST endpoints in Node.js + Express, serverless Vercel handlers, browser-side IndexedDB stores, and JSON-backed domain engines.",
    tags: ["Node.js", "Express", "IndexedDB", "Vercel Functions", "REST APIs"],
  },
  {
    id: "mobile",
    title: "03 / Android Packaging & Offline UX",
    description:
      "Packaging React web builds into signed Android release APKs with Capacitor 8, local notification scheduling, HEIC/PDF ingestion, and RTL typography.",
    tags: ["Capacitor 8", "Android APK", "Local Notifications", "RTL Scripts", "jsPDF"],
  },
  {
    id: "ai",
    title: "04 / AI Integration & Testing",
    description:
      "Pairing Google Gemini structured outputs (@google/genai) with deterministic fallbacks (tesseract.js, rule validators) verified by automated unit tests.",
    tags: ["Gemini API", "Tesseract.js", "node:test / tsx"],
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
    // TODO: Add exact release month for v1.9 APK
    period: "2026",
    roleOrTitle: "PillSync v1.9 — Signed Android APK",
    organization: "GitHub Releases (com.pillsync.app)",
    type: "Shipped Product",
    summary:
      "Shipped handwritten prescription OCR (Gemini + offline Tesseract.js), 7 Indian language translations, clinical adherence & refill-runway gauges, bottle supply tracking, IndexedDB storage, and Capacitor Android APK builds.",
    tags: ["Capacitor 8", "Tesseract.js", "7 Languages", "v1.9 APK"],
  },
];
