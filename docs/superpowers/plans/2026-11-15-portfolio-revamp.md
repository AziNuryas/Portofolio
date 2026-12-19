# Portfolio Revamp & Performance Optimization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform Azi Nuryas's developer portfolio into an Editorial High-End Dark & Light experience by fixing Lenis ticker loop bugs, resolving light-mode contrast issues in Projects, fixing mobile dock collisions, removing stray syntax characters, and synchronizing education profile data.

**Architecture:** Astro 4 with Svelte 4 client components, Tailwind CSS for utility styling, GSAP 3 with ScrollTrigger for entrance motion, and Lenis for smooth scroll. Performance is optimized by removing global DOM transitions, eliminating redundant RAF loops, and applying GPU-accelerated CSS transforms.

**Tech Stack:** Astro 4.16, Svelte 4.2, Tailwind CSS 3.4, GSAP 3.14, Lenis 1.0.42, Lucide Svelte 0.400.

**Spec:** `docs/superpowers/specs/2026-11-15-portfolio-revamp-design.md`

## Global Constraints

- Keep Astro, Svelte, Tailwind CSS, GSAP, and Lenis stack; do not add heavy external CSS or component libraries.
- Preserve all existing content, personal biography, social links, contact information, and project case study details.
- Support both dark mode (`class="dark"`) and light mode with high contrast (minimum WCAG AA compliance for body and headings).
- Maintain 60–120 FPS scrolling performance without frame dropping or layout recalculations during scrolling.
- Zero static build errors (`npm run build` must succeed).

## Review Focus

1. **Light Mode Projects Accordion Contrast**: When light mode is active and a project accordion is expanded, text must be clearly legible (no dark gray text on a dark card background).
2. **Mobile Nav Dock Overlap**: On screens `< 860px`, the bottom navigation dock must not overlap or block clicks on the WhatsApp floating button or Back-to-Top button.
3. **Touch Device Project Toggle**: On mobile touchscreens where hover is absent, tapping a project card must cleanly toggle the expanded case study.
4. **Scroll Stuttering / Ticker Conflict**: Lenis smooth scroll must only execute once per animation frame, avoiding micro-jitter.
5. **Data Consistency**: Education history must consistently state "SMA Negeri 01 Salem — IPS" across both About and Timeline sections.

---

### Task 1: Core Layout, Smooth Scrolling & Global Performance Polish

**Files:**
- Modify: `src/layouts/Layout.astro`

**Interfaces:**
- Consumes: Window Lenis global, GSAP ScrollTrigger
- Produces: Optimized `Layout.astro` with single Lenis RAF loop, lean global CSS transitions, and refined ambient gradients.

- [ ] **Step 1: Inspect and isolate the double RAF loop and global div transitions**
  Verify lines 89-96 in `src/layouts/Layout.astro` where both `gsap.ticker.add` and `requestAnimationFrame(raf)` trigger `lenis.raf`.
  Verify lines 138-142 where `div` is included in universal transitions.

- [ ] **Step 2: Update `src/layouts/Layout.astro`**
  - Remove redundant `function raf()` and `requestAnimationFrame(raf)`. Keep only `gsap.ticker.add((time) => { lenis.raf(time * 1000); });` with `gsap.ticker.lagSmoothing(0);`.
  - Remove `div` from global CSS transition rule; apply transitions only to interactive elements (`a`, `button`, `input`, `textarea`, `[role="button"]`).
  - Add `will-change: transform` and translateZ hardware acceleration to ambient glows.
  - Remove FontAwesome CDN `<link>` since Lucide Svelte is used.

- [ ] **Step 3: Verify build succeeds**
  Run: `npm run build`
  Expected: Build succeeds with 0 errors.

---

### Task 2: Tech Stack Carousel Polish & Syntax Bugfix

**Files:**
- Modify: `src/components/TechStack.svelte`

**Interfaces:**
- Consumes: Devicon CSS classes
- Produces: Polished `TechStack.svelte` without stray characters, with hardware-accelerated marquee tracks and enhanced edge masks.

- [ ] **Step 1: Remove stray character `1` on line 19**
  Delete the literal `1` character immediately preceding `<section>` in `src/components/TechStack.svelte`.

- [ ] **Step 2: Optimize marquee performance and styling**
  - Update marquee keyframes to use `transform: translate3d(...)` instead of `translateX(...)` for dedicated GPU compositing.
  - Refine edge gradient masks with precise background matching for `#f8fafc` (light) and `#090d16` (dark).
  - Add `will-change: transform` to marquee tracks.

- [ ] **Step 3: Verify build succeeds**
  Run: `npm run build`
  Expected: Clean build without errors.

---

### Task 3: Hero Section & Visual Identity Enhancement

**Files:**
- Modify: `src/components/Hero.svelte`

**Interfaces:**
- Consumes: Lucide Svelte icons (`ArrowDownRight`, `Zap`), GSAP timeline
- Produces: High-contrast typography, CLS-safe portrait image container, and refined stats cards in `Hero.svelte`.

- [ ] **Step 1: Enhance hero text contrast and typing terminal**
  - Ensure typing ticker terminal has high contrast: `bg-slate-200/80 dark:bg-[#0d1526]/80`, `border-slate-300 dark:border-white/10`.
  - Refine `Available For Hire` badge with high-contrast text and emerald pulsing indicator.

- [ ] **Step 2: Optimize portrait cutout container**
  - Add explicit dimensions / aspect ratio to container of `/guweh.png` to prevent CLS.
  - Refine gradient fade mask (`-webkit-mask-image: linear-gradient(...)`) so half-body transition looks seamless.

- [ ] **Step 3: Polish stats boxes and CTA buttons**
  - Align stats cards with Editorial High-End styling: `bg-white/80 dark:bg-[#0f172a]/60`, refined border hover states.
  - Polish buttons with high tactile feedback and accessible focus styles.

- [ ] **Step 4: Verify build succeeds**
  Run: `npm run build`
  Expected: Clean build without errors.

---

### Task 4: About Section & Profile Story Synchronization

**Files:**
- Modify: `src/components/About.svelte`
- Modify: `src/components/Timeline.svelte`

**Interfaces:**
- Consumes: Career and Education data
- Produces: Consistent education history ("SMA Negeri 01 Salem — IPS"), responsive hobbies accordion with mobile tap support, and unified timeline geometry.

- [ ] **Step 1: Fix education concentration in `Timeline.svelte`**
  In `src/components/Timeline.svelte`, change the `highschool` entry:
  `org: 'MIPA Concentration'` -> `org: 'IPS Concentration'`.
  Add brief description celebrating the self-taught journey: `"Latar belakang IPS yang bertransformasi menjadi Software Engineer melalui eksplorasi mandiri."`

- [ ] **Step 2: Polish About bento cards and philosophy card**
  - Ensure `philosophy.js` code window has clear contrast and syntax colors.
  - Refine location card ("Brebes, Indonesia") with high-contrast frosted glass styling.

- [ ] **Step 3: Ensure Hobbies accordion works smoothly on mobile**
  - Add touch/tap state for mobile screens so collapsing/expanding does not cause overflow or jank.

- [ ] **Step 4: Verify build succeeds**
  Run: `npm run build`
  Expected: Clean build without errors.

---

### Task 5: Services & Capabilities Editorial Refinement

**Files:**
- Modify: `src/components/Services.svelte`

**Interfaces:**
- Consumes: Service items list
- Produces: Editorial capability cards with high-contrast typography, subtle directional hover effects, and crisp badge icons.

- [ ] **Step 1: Refine card backgrounds and borders**
  - Update card styles to `bg-white/70 dark:bg-[#0c1222]/80 border-slate-200/80 dark:border-white/10`.
  - Ensure title and description contrast are WCAG AA compliant across both light and dark themes.

- [ ] **Step 2: Refine icon floating box and arrow buttons**
  - Maintain subtle accent hover glow without overwhelming the layout.
  - Ensure smooth hardware-accelerated translation on hover.

- [ ] **Step 3: Verify build succeeds**
  Run: `npm run build`
  Expected: Clean build without errors.

---

### Task 6: Projects Section Contrast Bugfix & Interactive Accordion

**Files:**
- Modify: `src/components/Projects.svelte`

**Interfaces:**
- Consumes: Project items data with Problem & Solution text
- Produces: Accessible interactive project accordion with full contrast compatibility for light and dark modes, supporting both click/tap and hover.

- [ ] **Step 1: Fix light mode contrast in expanded project details**
  - Replace hardcoded dark-on-dark text styles in expanded accordion with mode-aware classes:
    - Card container in light mode should render with crisp dark overlay or adaptive theme contrast.
    - Change `text-slate-800 dark:text-slate-200` to high-contrast white text (`text-slate-200` / `text-white`) inside dark card backgrounds, OR adaptive container background that respects light/dark themes.
    - Ensure tags, headings, problem statement, and solution statement have crisp contrast against the background.

- [ ] **Step 2: Implement reliable click/tap toggling for mobile and desktop**
  - Add click/tap handler to project card header calling `toggleProject(proj)`.
  - Add `role="button"`, `tabindex="0"`, and keyboard support (`on:keydown={(e) => e.key === 'Enter' && toggleProject(proj)}`).
  - Retain desktop hover enhancement while ensuring touch devices can toggle without requiring mouse hover.

- [ ] **Step 3: Verify build succeeds**
  Run: `npm run build`
  Expected: Clean build without errors.

---

### Task 7: Navigation & Floating Actions Coordination

**Files:**
- Modify: `src/components/TopDock.svelte`
- Modify: `src/components/WAFloat.svelte`
- Modify: `src/components/Contact.svelte`

**Interfaces:**
- Consumes: Lenis scroll instance, window resize and scroll events
- Produces: Mobile-friendly navigation dock with safe padding, non-overlapping floating action buttons, and polished contact form.

- [ ] **Step 1: Optimize mobile dock in `TopDock.svelte`**
  - Reduce icon and padding scale on mobile so the dock remains compact and elegant.
  - Use `bottom: max(16px, env(safe-area-inset-bottom))` for modern mobile devices.

- [ ] **Step 2: Coordinate floating buttons in `WAFloat.svelte`**
  - Adjust bottom positioning on mobile screens (`< 860px`): elevate the WhatsApp FAB and Back-to-Top button so they sit clearly above the bottom dock without obstructing any dock tabs.
  - Ensure QR popup closes cleanly when tapping outside or scrolling.

- [ ] **Step 3: Polish Contact form & footer**
  - Refine form inputs with subtle borders and smooth focus rings: `focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20`.
  - Ensure footer text and social links are aligned and responsive.

- [ ] **Step 4: Verify build succeeds**
  Run: `npm run build`
  Expected: Clean build without errors.

---

### Task 8: Production Build Verification & Cross-Device Audit

**Files:**
- Verify all modified files

**Interfaces:**
- Consumes: Complete project codebase
- Produces: Production-ready distribution build in `dist/` with verified responsiveness, zero console warnings, and smooth animations.

- [ ] **Step 1: Execute production build**
  Run: `npm run build`
  Expected: Static HTML generation complete, zero syntax or style errors.

- [ ] **Step 2: Verify generated HTML and bundle integrity**
  Inspect `dist/index.html` to confirm proper meta tags, script bundles, and absence of stray syntax artifacts.

- [ ] **Step 3: Perform responsiveness and theme verification**
  Confirm styles, contrast ratios, and layout stability across mobile (375px), tablet (768px), and desktop (1280px+).

