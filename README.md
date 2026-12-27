# Syed Aafaq Arif — Portfolio (`@Arif13010`)

**Live Site:** [portfolio.syedaafaqarif2021.workers.dev](https://portfolio.syedaafaqarif2021.workers.dev) · **GitHub:** [github.com/Arif13010](https://github.com/Arif13010)

Personal developer portfolio built with **React 19, TypeScript, Vite 6, Tailwind CSS v4, Motion, and GSAP**. Designed around a **Warm Editorial Paper (`#F4F1EA`) & Matte Obsidian (`#0D0D0C`)** system with `#FF4D1F` Vermilion accents, showcasing deterministic web systems and offline-first Android tools.

![RigForge AI Preview](public/projects/rigforge-ai.png)

## Featured Systems

### 1. [RigForge AI](https://github.com/Arif13010/RigForge-AI) ([Live Demo](https://rigforge-ai.vercel.app))
- **Problem:** LLMs alone frequently hallucinate incompatible CPU sockets, mismatched DDR4/DDR5 kits, or undersized PSUs.
- **Engineering Decision:** Deterministic TypeScript rule engine (`compatibilityEngine.ts`) and slot-by-slot AI build auditor run *ahead* of optional Gemini recommendations across 105 parts, paired with a 4-way spec comparator (`partComparison.ts`), D3 budget charts, live-synced USD/INR pricing across Amazon, Flipkart, and Newegg, and Buyhatke-style price history verdicts.
- **Verification:** 11 automated `node:test` unit checks across catalog, currency, compatibility, comparator, retailers, and red-flag auditing.

### 2. [PillSync](https://github.com/Arif13010/PillSync) ([Android APK v2.9](https://github.com/Arif13010/PillSync/releases/latest/download/PillSync.apk))
- **Problem:** Patients and elderly caregivers struggle to decode messy cursive prescriptions or verify exact medicine dosages across regional Indian scripts without configuring API keys.
- **Engineering Decision:** Zero-key stateless Cloudflare Worker proxy (`pillsync-proxy`, per-IP rate limiting, `Cache-Control: no-store`) fronting an accuracy-verified Gemini 3 two-pass OCR chain (`gemini-3-flash-preview` → `gemini-3.5-flash-lite` → `gemini-3.8-flash`, 18s failover), interactive crop & Readability Gate, line-crop verification strips, deterministic translation across **7 Indian languages** (including RTL Urdu), DPDP-compliant WebCrypto storage, encrypted `.pillsync.json` backups, 15 unit test suites, and Capacitor 8 local Android alarms + home widget.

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
