# Design Document: Portfolio Revamp & Performance Optimization (Azi Nuryas)

**Date:** 2026-11-15  
**Topic:** Deep UI/UX Revamp, Bug Fixing, and Performance Optimization  
**Project:** Portfolio of Azi Nuryas (Astro + Svelte + Tailwind CSS + GSAP + Lenis)  
**Status:** In Review  

---

## 1. Intent and The Why

Azi Nuryas is a 6th-semester Software Engineering (D4 RPL) student at Politeknik Negeri Indramayu and a Full-Stack Developer with real-world enterprise experience (Laravel, React Native, Docker, Linux). His current portfolio successfully introduces his identity but suffers from:
- Critical rendering bugs (Lenis scroll animation loop called twice every frame; universal CSS transitions causing re-layouts).
- Severe contrast flaws (e.g., in `Projects.svelte`, dark text rendered on a dark background in light mode).
- Mobile interaction breakdowns (touch users cannot open project case studies; bottom navigation dock collides with WhatsApp and back-to-top floating buttons).
- Stray typographical artifacts (e.g., stray `1` in `TechStack.svelte`).
- Data inconsistencies regarding education background between `About.svelte` and `Timeline.svelte`.

The intent of this revamp is to elevate the website into an **Editorial High-End Dark & Light** portfolio that showcases senior-level frontend engineering, flawless cross-device usability, crisp typography, and 60–120 FPS rendering performance.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
1. **Performance & Smoothness**:
   - Eliminate the double `lenis.raf` execution in `Layout.astro`.
   - Remove global CSS transition rules applied to `div`, reducing unnecessary layout recalculations.
   - Replace heavy layered backdrop blur filters with performant radial gradients and CSS hardware acceleration (`transform: translateZ(0)`).
2. **Visual & UI Consistency (Editorial High-End)**:
   - Establish a refined color hierarchy: Obsidian/Slate Dark (`#090d16` & `#0f172a`) and Porcelain/Slate Light (`#f8fafc` & `#ffffff`) with cohesive Electric Violet (`#7c3aed`) and Cyan/Emerald accents.
   - Unify bento card styles, borders (`border-slate-200/80` in light, `border-white/10` in dark), and typography scales.
3. **Accessibility & Usability**:
   - Fix all text contrast issues in `Projects.svelte` across light and dark modes.
   - Enable reliable tap/click toggling for project case study accordions on both mobile touchscreens and desktop.
   - Solve mobile navigation overlap: coordinate `TopDock.svelte` mobile positioning with `WAFloat.svelte` and Back-to-Top buttons.
4. **Data & Code Quality**:
   - Correct the education background in `Timeline.svelte` to match the IPS narrative in `About.svelte`.
   - Remove stray characters and unused CDN links.
   - Pass clean static build (`npm run build`).

### Non-Goals
- Changing the underlying architecture or framework (keeping Astro, Svelte, Tailwind CSS, GSAP, and Lenis).
- Removing real projects, case studies, or contact channels.
- Adding heavy third-party UI libraries or CSS frameworks.

### Anti-Goals
- Overwhelming, neon-saturated glow effects that distract from content.
- Uncontrollable layout shifts (CLS) caused by dynamic image resizing.
- Fake, non-functioning interactive mockups.

---

## 3. Approaches Considered

### Approach A: Editorial High-End Dark & Light (Selected)
- **Concept**: Minimalist yet authoritative tech-editorial aesthetic inspired by Linear and Vercel. Dark slate/obsidian paired with crisp off-white light mode, unified dual-accent tokens (violet/cyan), and clean bento cards.
- **Trade-offs**: Requires meticulous attention to micro-contrast and responsive spacing, but delivers maximum readability, credibility, and top-tier performance.

### Approach B: Neo-Brutalist Tech (Vibrant & Raw)
- **Concept**: Bold borders (2px black/white), retro-terminal elements, vivid lime accents, and hard offset shadows.
- **Why Ruled Out**: Too abrasive for a developer seeking professional enterprise/agency clients; reduces case study readability.

### Approach C: Minimalist Monochromatic
- **Concept**: Pure black, white, and gray tones with minimal color accents.
- **Why Ruled Out**: Fails to highlight the creative frontend flair and interactive visual character requested for an award-worthy developer portfolio.

---

## 4. Component-by-Component Revamp Architecture

### 4.1. Layout & Global Foundation (`src/layouts/Layout.astro`)
- **Fix Lenis Animation Ticker**:
  - Remove duplicate `requestAnimationFrame(raf)` loop.
  - Rely exclusively on `gsap.ticker.add((time) => lenis.raf(time * 1000))` with proper time synchronization.
- **Remove Aggressive Global Transitions**:
  - Remove universal transition on `div` and structural tags. Apply transitions selectively on interactive elements (`a`, `button`, input fields) and theme-sensitive components.
- **Clean Head Links**:
  - Remove external FontAwesome CDN link if unused; maintain preloaded Google Fonts (`Outfit`, `Space Mono`, `Inter`).

### 4.2. Navigation & Mobile Dock (`src/components/TopDock.svelte`)
- **Desktop**: Pill-shaped floating glass bar with smooth spring pill indicator.
- **Mobile (< 860px)**:
  - Keep dock at bottom with appropriate safe-area padding (`env(safe-area-inset-bottom)`).
  - Tame icon and label scaling (preventing `scale(1.4)` overflow).
  - Position above floating action buttons or integrate with z-index separation.

### 4.3. Hero Section (`src/components/Hero.svelte`)
- **Visuals**:
  - Refine typing ticker widget with high-contrast text in both light and dark modes.
  - Add explicit aspect-ratio and dimension safety to portrait photo `/guweh.png` to avoid CLS.
  - Smooth entrance timeline with GSAP and hardware-accelerated transforms.

### 4.4. Tech Stack Carousel (`src/components/TechStack.svelte`)
- **Fix**: Remove stray `1` on line 19.
- **Enhancement**: Smooth infinite marquee with GPU acceleration (`transform: translate3d(...)`), clean edge gradient masks matching background modes.

### 4.5. About Section (`src/components/About.svelte`)
- **Bento Grid**: Polish card borders, inner shadows, and philosophy code card styling.
- **Hobbies Accordion**: Ensure smooth flex expansion on desktop and card stacked layout on mobile with clear touch feedback.

### 4.6. Services Section (`src/components/Services.svelte`)
- **Cards**: Uniform border treatments, subtle accent glows on hover, crisp icon badges, and clean typography.

### 4.7. Projects Section (`src/components/Projects.svelte`)
- **Fix Critical Contrast**: Ensure expanded project story (Role, Client, Problem, Solution) has high contrast in both light mode (dark text on white/slate card) and dark mode (light text on dark card).
- **Interactive Accordion**: Bind `toggleProject(proj)` to click/tap events so mobile touch users and keyboard navigators can toggle project details seamlessly.

### 4.8. Timeline Section (`src/components/Timeline.svelte`)
- **Fix Data Consistency**: Change SMA track from `"MIPA Concentration"` to `"SMA Negeri 01 Salem — IPS"` to align with About section narrative.
- **Spine & Dots**: Clean vertical alignment on mobile and desktop.

### 4.9. Contact Section (`src/components/Contact.svelte`)
- **Form & Links**: High-contrast inputs with refined focus states (`ring-2 ring-violet-500/30`), verified social links, clean footer alignment.

### 4.10. Floating Actions (`src/components/WAFloat.svelte`)
- **Z-Index & Positioning**:
  - Elevate bottom offset on mobile so it does not obstruct or overlap with `TopDock` bottom bar.
  - Accessible toggle with smooth QR popup entrance.

---

## 5. What is Left to The Builder

The following technical implementation details are left to the builder:
1. Exact CSS utility class configurations in Tailwind for fine-tuning margins, padding, and subtle borders.
2. Exact GSAP ease parameters (e.g., `"power3.out"` vs `"expo.out"`) as long as 60 FPS smoothness is preserved.
3. Verification using `npm run build` to confirm zero static build errors or bundle warnings.

