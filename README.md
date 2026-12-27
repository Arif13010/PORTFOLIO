# Syed Aafaq Arif — Portfolio (`@Arif13010`)

**Live Site:** [portfolio.syedaafaqarif2021.workers.dev](https://portfolio.syedaafaqarif2021.workers.dev) · **GitHub:** [github.com/Arif13010](https://github.com/Arif13010)

Personal developer portfolio built with **React 19, TypeScript, Vite 6, Tailwind CSS v4, Motion, and Lucide React**. Styled with a 2-skin structural system (**`industrial`** `#F2EFE9` canvas / `#B82E00` burnt-rust accent and **`hardware`** `#0C0D0C` canvas / `#00E676` green accent), single **`Space Grotesk`** typography (`tabular-nums`), `12px` radius, and `1.5px` structural grid borders.

![RigForge AI Preview](public/projects/rigforge-ai.webp)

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

- **2-Skin Hardware Switcher & `// dev_focus.log` Hero Widget:** Solid opaque sticky header switching between `industrial` and `hardware` skins with `SPRING_TACTILE` physics, paired with a live Hyderabad `IST` clock (`tabular-nums`), project focus tabs, `Inspect +` trigger, and 1-click email copy.
- **Interactive Product Stages & `Live Window` Tabs:** Full-bleed 12-column stages for RigForge AI (`Overview`, `8-Slot Builder`, `Rules Engine`, and `Live Window` interactive INR/USD + clearance check) and PillSync (`Preview`, `Architecture`, `RTL / OCR`, and `Live Window` 7-language decoder), each with 3-cell `tabular-nums` verified metric strips.
- **60-Second Walkthrough Switcher & Core Modules Ledger:** Interactive 3-track technical walkthrough (`WalkthroughSwitcher`) and a `1.5px` hairline-divided `Core modules / Sandbox` ledger directly below Engineering Stack linking straight to `compatibilityEngine.ts`, `partComparison.ts`, `pillsync-proxy`, and `Encrypted .pillsync.json` on GitHub.
- **Accessibility, Security Headers & Print:** Native `<dialog>` case-study modal (`ProjectModal`) with keyboard/Escape focus return, `prefers-reduced-motion` support, Cloudflare security headers (`public/_headers`), and an ATS-friendly `@media print` resume sheet.

## Verification & Local Development

CI runs on push/PR via [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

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
