# Syed Aafaq Arif — Portfolio (`@Arif13010`)

**Live Site:** [portfolio.syedaafaqarif2021.workers.dev](https://portfolio.syedaafaqarif2021.workers.dev) · **GitHub:** [github.com/Arif13010](https://github.com/Arif13010)

Personal developer portfolio built with **React 19, TypeScript, Vite 6, Tailwind CSS v4, Motion, and GSAP**. Designed around a **Warm Editorial Paper (`#F4F1EA`) & Matte Obsidian (`#0D0D0C`)** system with `#FF4D1F` Vermilion accents, showcasing deterministic web systems and offline-first Android tools.

![RigForge AI Preview](public/projects/rigforge-ai.png)

## Featured Systems

### 1. [RigForge AI](https://github.com/Arif13010/RigForge-AI) ([Live Demo](https://rigforge-ai.vercel.app))
- **Problem:** LLMs alone frequently hallucinate incompatible CPU sockets, mismatched DDR4/DDR5 kits, or undersized PSUs.
- **Engineering Decision:** Deterministic TypeScript rule engine (`compatibilityEngine.ts`) runs *ahead* of optional Gemini recommendations across 105 parts, paired with a 4-way spec comparator (`partComparison.ts`), D3 budget charts, and dual INR/USD pricing.
- **Verification:** Automated `node:test` unit coverage across core compatibility and comparison engines.

### 2. [PillSync](https://github.com/Arif13010/PillSync) ([Android APK v1.8](https://github.com/Arif13010/PillSync/releases/latest/download/PillSync.apk))
- **Problem:** Patients and elderly caregivers struggle to decode handwritten prescriptions or verify exact medicine dosages across regional Indian scripts.
- **Engineering Decision:** Hybrid OCR pipeline (Gemini Vision + client-side `Tesseract.js` fallback), 2-layer template-first translation across **7 Indian languages** (including RTL Urdu) with bidirectional number-preservation checks, clinical adherence & refill-runway gauges, bottle supply tracking, offline IndexedDB persistence, and Capacitor 8 local Android alarms.

![PillSync Preview](public/projects/pillsync.png)

## Portfolio Architecture & Accessibility

- **Dual-System Hero & Asymmetric Bento Grid:** Interactive switcher for RigForge AI and PillSync, 12-column Bento cards, and verifiable metric links backed directly by GitHub repos and releases.
- **Interactive Showcases:** `<DepthCarousel />` 3D screenshot archive, `<ScrollReveal />` headings, `<SpotlightCard />` cursor highlights, and a desktop `<FloatingDock />`.
- **Accessibility & Print:** Keyboard focus-trapped modals (`useDialogFocus`), `prefers-reduced-motion` support, and an ATS-friendly `@media print` resume sheet.

## Verification & Local Development

CI runs automatically on push/PR via [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

```bash
npm ci
npm run lint    # tsc --noEmit
npm run build   # production bundle -> dist/
npm run dev     # http://localhost:3000
```

## Contact

- **Email:** [syedaafaqarif2021@gmail.com](mailto:syedaafaqarif2021@gmail.com)
- **GitHub:** [github.com/Arif13010](https://github.com/Arif13010)
- **Location:** Hyderabad, India
