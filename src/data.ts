import {
  CoreModuleItem,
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
  // TODO: Add your LinkedIn profile URL (e.g. "https://www.linkedin.com/in/your-handle")
  linkedinUrl: "",
  pillsyncReleaseUrl: "https://github.com/Arif13010/PillSync/releases/latest",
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
      "Checks whether PC parts actually work together, tracks Amazon/Flipkart/Newegg price history, and compares builds in INR and USD.",
    tagline:
      "Deterministic PC compatibility engine, 4-way spec matrix, live USD/INR FX sync & price history intelligence.",
    impactBadge: "105 Parts · 11 Unit Tests",
    description:
      "Custom PC builder combining deterministic socket, RAM, clearance, and PSU validation across 105 parts with live-synced INR/USD pricing (Amazon, Flipkart, Newegg), Buyhatke-style price history, D3 budget breakdowns, and slot-by-slot AI build auditing.",
    challenge:
      "LLMs frequently suggest incompatible CPU sockets, mismatched DDR4/DDR5 kits, or undersized PSUs when picking PC parts from prompts alone.",
    image: "/projects/rigforge-ai.webp",
    imageAlt: "RigForge AI landing hero, system ledger, and deterministic validation sequence",
    gallery: [
      {
        label: "Overview",
        src: "/projects/rigforge-ai.webp",
        alt: "RigForge AI landing hero, system ledger, and deterministic validation sequence",
      },
      {
        label: "Builder Demo",
        src: "/projects/rigforge-demo.webp",
        alt: "RigForge AI 8-slot System Builder showing verified compatibility, wattage headroom, and INR pricing",
      },
      {
        label: "Catalog & Audit",
        src: "/projects/rigforge-catalog.webp",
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
      { label: "Retailers", value: "3 Marketplaces" },
      { label: "Unit Tests", value: "11 Passing" },
    ],
    longDescription:
      "RigForge AI places deterministic TypeScript rule checking ahead of LLM reasoning. It validates CPU sockets, memory generation, GPU length against chassis clearance, cooler height/TDP, and transient PSU wattage across 105 parts, pairing a 4-way spec matrix, live-synced USD/INR pricing across Amazon, Flipkart, and Newegg with 30D/90D/1Y price history verdicts, D3 budget charts, shareable permalink builds, and PDF export.",
    tradeOffs:
      "Chose a curated 105-SKU local JSON catalog over live web scraping so compatibility rules execute deterministically offline with zero rate limits or stale price parsing.",
    verification:
      "11 automated node:test unit suites covering CPU/motherboard socket matching, DDR4/DDR5 constraints, GPU/cooler clearance, transient PSU headroom, and 4-way comparator deltas.",
    highlights: [
      "Deterministic rule engine (`compatibilityEngine.ts`) and slot-by-slot AI build auditor catching real red flags (ATX 3.0 PSU, cooler/airflow, BIOS, RAM balance)",
      "Live runtime USD/INR FX auto-sync across Amazon, Flipkart & Newegg with Buyhatke-style 30D/90D/1Y price history and Buy Now/Fair/Wait verdicts",
      "4-way spec comparator (`partComparison.ts`), Auto-Fill Empty Slots, `?build=` permalinks, and 11 automated `node:test` unit checks",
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
    category: "Android & Web · Rx OCR Companion",
    filterGroup: "mobile",
    plainSummary:
      "Reads handwritten prescriptions from a photo with zero API key setup and explains dosages in 7 Indian languages, with Android reminders.",
    tagline:
      "Zero-key Cloudflare Worker OCR proxy, two-pass Gemini 3 handwriting reader, 7-language translator & Android reminder app.",
    impactBadge: "v2.9 APK · 7 Languages",
    description:
      "Combines a stateless rate-limited Cloudflare Worker proxy (`pillsync-proxy`) with an accuracy-verified Gemini 3 two-pass OCR chain, blue-ink crop preprocessing, deterministic prescription normalization, WebCrypto-encrypted storage, and native Capacitor 8 Android alarms.",
    challenge:
      "Patients and elderly caregivers struggle to interpret messy cursive doctor handwriting or verify exact medicine dosages across Indian regional scripts without configuring API keys.",
    image: "/projects/pillsync.png",
    imageAlt: "PillSync Android prescription OCR scanner and 7-language dosage breakdown",
    gallery: [
      {
        label: "Today Home",
        src: "/projects/pillsync.png",
        alt: "PillSync v2.9 Today Home view with adherence ring, next dose card, and home screen widget",
      },
      {
        label: "7-Script Rx",
        src: "/projects/pillsync-prescription.png",
        alt: "PillSync prescription detail view showing 7 Indian language tabs and structured dosing",
      },
      {
        label: "Urdu RTL",
        src: "/projects/pillsync-rtl.png",
        alt: "PillSync RTL Urdu layout with Nastaliq typography and deterministic dosing instructions",
      },
    ],
    tech: [
      "TypeScript",
      "React 19",
      "Cloudflare Workers",
      "Capacitor 8",
      "Gemini 3 API",
      "IndexedDB",
      "WebCrypto",
    ],
    year: "2026",
    stats: [
      { label: "Release", value: "v2.9 APK" },
      { label: "Scripts", value: "7 Languages" },
      { label: "Test Suites", value: "15 Passing" },
    ],
    longDescription:
      "PillSync decodes doctor prescriptions from camera photos, gallery uploads, HEIC files, or PDFs using edge-to-edge cropping, blue-ink contrast enhancement, and a Readability Gate before calling a stateless, DPDP-compliant Cloudflare Worker proxy (`pillsync-proxy`). Its accuracy-verified Gemini 3 chain (`gemini-3-flash-preview` -> `gemini-3.5-flash-lite` -> `gemini-3.8-flash` with 18s failover) extracts verbatim lines and `box_2d` crops, normalizes 22 dosage forms and Indian medical shorthand, translates deterministically into 7 Indian languages (incl. RTL Urdu), and stores records with WebCrypto + Capacitor 8 Android reminders.",
    tradeOffs:
      "Separated deterministic dosage templates from free-text LLM translation and stored schedules in client-side WebCrypto IndexedDB instead of a cloud database so patient data stays private and alarms fire offline.",
    verification:
      "15 automated unit test suites covering translation, form-inference, reminder-scheduler, and local-OCR via tsx, plus signed Capacitor 8 Android APK (v2.9) tested on device.",
    highlights: [
      "Zero-key stateless Cloudflare Worker proxy (`pillsync-proxy`) with per-IP rate limiting, `Cache-Control: no-store`, and 18s Gemini 3 failover verified for zero blank-image hallucinations",
      "Interactive crop & Readability Gate plus line-crop verification strips (`<85%` confidence), Indian shorthand normalization (22 dosage forms), and duplicate-ingredient guard",
      "DPDP Act 2023 WebCrypto storage, encrypted `.pillsync.json` backups, 30-day doctor adherence/CSV/PDF exports, 15 unit test suites, and signed Capacitor 8 Android APK (v2.9)",
    ],
    links: [
      {
        label: "Download APK (v2.9)",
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
    usedIn: "Used in: RigForge AI & PillSync",
    description:
      "Building responsive React 19 interfaces in strict TypeScript with Tailwind CSS, Vite, Three.js / R3F, and D3 data visualizations.",
    tags: ["TypeScript", "React 19", "Tailwind CSS", "Vite", "Three.js", "D3.js"],
  },
  {
    id: "backend",
    title: "02 / Backend APIs, Edge & Persistence",
    usedIn: "Used in: RigForge AI & PillSync",
    description:
      "Writing REST endpoints in Node.js + Express, stateless Cloudflare Worker proxies, Vercel functions, WebCrypto-encrypted IndexedDB stores, and JSON-backed domain engines.",
    tags: ["Node.js", "Express", "Cloudflare Workers", "IndexedDB", "WebCrypto"],
  },
  {
    id: "mobile",
    title: "03 / Android Packaging & Offline UX",
    usedIn: "Used in: PillSync",
    description:
      "Packaging React web builds into signed Android release APKs with Capacitor 8, home-screen Chronometer widgets, local notification scheduling, HEIC/PDF ingestion, jsPDF exports, and RTL typography.",
    tags: ["Capacitor 8", "Android APK", "Local Notifications", "RTL Scripts", "jsPDF"],
  },
  {
    id: "ai",
    title: "04 / AI Integration & Verification",
    usedIn: "Used in: RigForge AI & PillSync",
    description:
      "Pairing accuracy-verified Gemini 3 structured outputs (@google/genai) with deterministic validators, failover chains, and automated unit test suites.",
    tags: ["Gemini 3 API", "Structured Outputs", "Rule Engines", "node:test / tsx"],
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    id: "pillsync-release",
    period: "Dec 2026",
    roleOrTitle: "PillSync v2.9 — Zero-Key Android APK",
    organization: "GitHub Releases (com.pillsync.app)",
    type: "Shipped Product",
    summary:
      "Upgraded from v2.0 to v2.9: shipped the zero-key Cloudflare Worker OCR proxy, hallucination-verified Gemini 3 failover chain (18s timeout), interactive crop & Readability Gate, WebCrypto backups, 15 test suites, and signed Capacitor 8 APK.",
    tags: ["v2.0 → v2.9", "Cloudflare Workers", "RTL Urdu", "Signed APK"],
  },
  {
    id: "rigforge-milestone",
    period: "Dec 2026",
    roleOrTitle: "RigForge AI — Full-Stack PC Configurator",
    organization: "Vercel + GitHub Public Release",
    type: "Shipped Product",
    summary:
      "Expanded the 105-part PC configurator with live USD/INR FX sync across Amazon, Flipkart, and Newegg, price history verdicts, slot-by-slot AI red-flag auditing, and 11 unit tests covering socket, clearance, and PSU rules.",
    tags: ["105 SKUs", "11 Unit Tests", "4-Way Matrix", "INR / USD"],
  },
  {
    id: "mcet",
    period: "2024 – Present (Expected 2028)",
    roleOrTitle: "B.E. CSE — Computer Science & Engineering",
    organization: "Methodist College of Engineering & Technology · Hyderabad",
    type: "Education",
    summary:
      "Undergraduate CSE coursework focused on core systems foundations, software architecture, and shipping production-tested applications alongside academics.",
    tags: ["DSA", "DBMS", "OS", "Software Engineering"],
  },
];

export const CORE_MODULES: CoreModuleItem[] = [
  {
    id: "compatibility-engine",
    name: "compatibilityEngine.ts",
    repo: "RigForge AI",
    summary: "Deterministic socket, DDR, clearance, and PSU rule engine.",
    url: "https://github.com/Arif13010/RigForge-AI/blob/main/src/utils/compatibilityEngine.ts",
  },
  {
    id: "part-comparison",
    name: "partComparison.ts",
    repo: "RigForge AI",
    summary: "4-way spec matrix with USD/INR FX sync and price history verdicts.",
    url: "https://github.com/Arif13010/RigForge-AI/blob/main/src/utils/partComparison.ts",
  },
  {
    id: "pillsync-proxy",
    name: "pillsync-proxy",
    repo: "PillSync",
    summary:
      "Stateless zero-key Cloudflare Worker with per-IP rate limit and 18s Gemini 3 failover.",
    url: "https://github.com/Arif13010/PillSync/blob/main/worker/src/index.ts",
  },
  {
    id: "encrypted-backup",
    name: "Encrypted .pillsync.json",
    repo: "PillSync",
    summary: "DPDP-compliant WebCrypto backup stored locally in IndexedDB.",
    url: "https://github.com/Arif13010/PillSync/blob/main/src/services/crypto.ts",
  },
];
