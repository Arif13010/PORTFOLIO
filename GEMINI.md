# GEMINI.md — Mandatory Design System Rule

**CRITICAL WORKSPACE RULE:**

On **EVERY** turn—before creating, refactoring, or editing any widget, notification, stylesheet, component, or screen—you **MUST**:

1. **Read `DESIGN.md` first.**
2. **Enforce every rule in `DESIGN.md` without exception:**
   - **Genre:** LOUD (*"Your taste is the product"*). Never mix Quiet, Atmosphere, Data, or Character tropes.
   - **Anti-Patterns:** Zero decorative emojis, zero unmotivated gradients, zero faint decorative background rings, zero faux-editorial `+ 02 / + 03` counters, zero orange dots on headings, zero generic copy, and zero transparent/bleed navbars.
   - **One System Lock:** `Space Grotesk` (400, 500, 700) with `tabular-nums` ONLY (no second sans, serif, or mono font); `lucide-react` (`strokeWidth={1.75}`, `16px`/`20px`) ONLY; `4/8/16/24/32px` spacing ONLY; `12px` (`rounded-[12px]`) radius EVERYWHERE (no `rounded-full` pills).
   - **3-Skin Tokens:** Only CSS custom properties controlled by `data-skin` (`industrial`, `hardware`, `blueprint`) on `<html>` — strict 1 background + 1 accent active at any time, plus semantic `#16A34A` / `#DC2626` only for status meaning.
   - **Motion:** Springs only via `SPRING_TACTILE = { type: "spring", stiffness: 320, damping: 24, mass: 0.9 }`. No linear CSS slides or sudden pop-ins.
   - **Build Priority & Copy:** Respect the exact Widget, Notifications, Signature Moment, and Edge State copy and behaviors defined in `DESIGN.md`.
3. **Verify** after every change that nothing in the codebase violates `DESIGN.md`.
