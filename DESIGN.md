# DESIGN.md — Syed Aafaq Arif (`@Arif13010`) Portfolio System

## 1. Locked Genre & Visual Point of View
- **Locked Genre:** **LOUD** (*"Your taste is the product"* — Creator Portfolio). Never mix Quiet, Atmosphere, Data, or Character tropes.
- **Visual Point of View:** Chaos on the skin, ruthless engineering grid underneath — poster-scale typography and full-bleed interactive product stages prove craft in under 50 ms.

---

## 2. Strict Anti-Patterns (Banned Everywhere)
- Zero decorative emojis anywhere in UI, labels, toasts, or copy.
- Zero unmotivated gradients (no decorative radial/linear washes behind content).
- Zero faint decorative background rings, ellipses, or wireframe clutter.
- Zero faux-editorial `+ 02 / + 03` section counters.
- Zero orange dots slapped onto every heading (`Title.`).
- Zero generic LinkedIn/resume form copy (`"Passionate developer..."`, `"Copied to clipboard!"`, `"Error occurred"`).
- Zero transparent/ghost navbar collisions where content bleeds behind header text.

---

## 3. One System Lock (No Exceptions)
- **Font Family (1 only):** `Space Grotesk` (weights `400`, `500`, `700`) via Google Fonts for display, body, and technical specs.
  - Use `font-variant-numeric: tabular-nums` (`tabular-nums`) for all numbers, years, and clocks.
  - **Do NOT** mix a second sans, serif, or monospace font anywhere.
- **Icon Set (1 only):** `lucide-react` (`strokeWidth={1.75}`, consistent `16px` inline / `20px` action sizing).
- **Spacing Scale (1 only):** Strict `4px / 8px / 16px / 24px / 32px` scale (`32px` multiples only for full-viewport section padding, e.g. `64px` / `96px`).
- **Corner Radius (1 only):** `12px` (`rounded-[12px]`) everywhere — cards, buttons, navbar container, inputs, toasts, and widget frames. No full-pill (`rounded-full`) buttons mixed with sharp rows.

---

## 4. Color Tokens & 2-Skin Switcher
Strict **1 Background + 1 Accent** active at any time, driven by CSS custom properties switched via `data-skin` on `<html>` (overriding Tailwind's default palette):

### Skin A — `industrial` (Default)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg` | `#F2EFE9` | Page canvas |
| `--surface` | `#E7E2D8` | Cards, panels, stage frames |
| `--ink` | `#111110` | Primary text |
| `--ink-muted` | `#57544E` | Secondary/muted text |
| `--border` | `#111110` | `1.5px` structural grid lines |
| `--accent` | `#B82E00` | Signal Burnt Rust (primary accent, WCAG AA >= 4.5:1) |
| `--on-accent` | `#FAF9F7` | Text/icons on accent |

### Skin B — `hardware` (Dark)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg` | `#0C0D0C` | Page canvas |
| `--surface` | `#161816` | Cards, panels, stage frames |
| `--ink` | `#F4F3EE` | Primary text |
| `--ink-muted` | `#929690` | Secondary/muted text |
| `--border` | `#2A2E2A` | `1.5px` structural grid lines |
| `--accent` | `#00E676` | RigForge Precision Green (primary accent) |
| `--on-accent` | `#0C0D0C` | Text/icons on accent |

### Semantic Status Colors (Meaning Only, Never Decoration)
- **Verified / Live:** `#16A34A`
- **Warning / Error:** `#DC2626`

---

## 5. Motion Physics (Springs Only)
- **Library:** `framer-motion` (or `motion/react`) using one shared spring preset:
  ```ts
  export const SPRING_TACTILE = {
    type: "spring",
    stiffness: 320,
    damping: 24,
    mass: 0.9,
  } as const;
  ```
- **Rules:**
  - Overshoots a touch and settles like physical hardware.
  - Ban linear CSS slides and sudden pop-ins.
  - Every toast, skin switch indicator, interactive drawer, and section reveal settles with `SPRING_TACTILE`.
  - Respect `prefers-reduced-motion: reduce` by collapsing motion durations/displacements cleanly without breaking state transitions.

---

## 6. Surface Specs (Strict Build Priority Order)

### Priority 1: Widget (`// dev_focus.log` Hero Card)
- Anchored inside the Hero grid (`HelioHero.tsx`), eliminating dead right-hand space.
- Top strip displays `HYDERABAD, IN · 2026`, a **live Hyderabad `IST` clock** (`tabular-nums`), and `READY`.
- Interactive focus tabs (`01 · RigForge AI` / `02 · PillSync v2.9`) switch the live architecture log line and connect directly to `Inspect +`, followed by an inline email row (`syedaafaqarif2021@gmail.com` + compact `Copy email` button).

### Priority 2: Notifications (Human Micro-Feedback Engine)
- Spring-settled (`SPRING_TACTILE`) toast system anchored **bottom-right** on desktop (`top-center` on mobile) with a thin spring countdown bar.
- Ban generic system text (`"Copied to clipboard!"`, `"Error occurred"`).
- **Exact Human Copy:**
  - **Email copied:** `"Copied syedaafaqarif2021@gmail.com — send something worth building."`
  - **PillSync APK download:** `"Grabbing PillSync v2.9 APK. Signed, offline-first, zero Play Store needed."`
  - **Skin switched:** `"Switched skin to [Skin Name]. Same grid, different attitude."`

### Priority 3: Signature Moment (Passes the Delete Test)
- **Tactile 2-Skin Hardware Switcher:** Pinned in a **solid, opaque, zero-bleed sticky top bar** (`bg-[var(--bg)]`, `border-b-[1.5px]`, zero transparency bleed), switching the entire portfolio skin (`industrial`, `hardware`) instantaneously with a `SPRING_TACTILE` active indicator.
- **Full-Bleed Interactive Product Stages & `Live Window` Tabs (`ProjectStages.tsx`):**
  - **RigForge AI Stage:** Problem-outcome header, interactive `INR / USD` toggle + 1-click live GPU/chassis clearance simulator (`PASS` state), `Overview` / `8-Slot Builder` / `Rules Engine` / `Live Window` tabs, and a 3-cell `1.5px`-divided `tabular-nums` strip (`105 Parts | 3 Marketplaces | 11 Passing Tests`).
  - **PillSync Stage:** Problem-outcome header, `390×844` Today Home device frame alongside an inline SVG architecture flow, `Preview` / `Architecture` / `RTL / OCR` / `Live Window` tabs, interactive 3-step Rx decode slider + 7-Indian-language toggle (`EN / HI / UR RTL / TE / BN / MR / TA`), and a 3-cell `1.5px`-divided `tabular-nums` strip (`v2.9 APK | 7 Languages | 15 Test Suites`).
- **60-Second Walkthrough Switcher (`WalkthroughSwitcher.tsx`) & Core Modules Ledger:** 3-track step-by-step system walkthrough directly after the stages, plus a `1.5px` hairline-divided `Core modules / Sandbox` ledger directly below Engineering Stack linking straight to `compatibilityEngine.ts`, `partComparison.ts`, `pillsync-proxy`, and `Encrypted .pillsync.json` on GitHub.

---

## 7. Designed Edge States (Opal Standard — Sound Like a Person)
- **Empty / WIP Case Study State:**
  `"This write-up is still on the workbench. Hit the live build or email me and I'll walk you through the code in two minutes."`
- **404 / Broken Route / Clipboard Fallback State:**
  `"You wandered off the grid. Past me forgot to build this route — jump back to the shipped work."`
- **Win State (after running a live RigForge or PillSync interactive demo):**
  `"Passed cleanly. That's real TypeScript logic running in your browser, not a mockup."`
