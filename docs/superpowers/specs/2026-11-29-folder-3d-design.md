# Design Document: 3D Folder Interaction (Azi Nuryas Portfolio)

**Date:** 2026-11-29  
**Topic:** Enhanced 3D folder hover/click animation and layout transitions  
**Project:** Portfolio of Azi Nuryas (Astro + Svelte + Tailwind CSS + GSAP + Lenis)  
**Status:** Approved  

---

## 1. Intent and The Why

`src/components/Projects.svelte` already has two large folder icons (Projects, Certificates) in the middle of the section. On hover the lid lifts and five papers fly *up and out* of the folder; on click a grid of cards slides in. The user reports two problems:

1. The papers look like they are scattered **outside** the folder ("masih tumpang di luar folder") instead of resting inside it — the 3D depth reads flat.
2. The state changes (folder moving to the side on desktop, grid dropping below on mobile, grid appearing) feel abrupt/"mati" — there is no continuous motion linking the states.

The intent is to make the papers visibly **sit inside** the folder and only peek out halfway, with the lid opening in sync, and to give every state change a smooth, springy transition so the interaction feels alive rather than snapping.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
1. Papers appear to originate from *inside* the folder body: clipped by the body, fanned with depth (z-index/scale/opacity), showing only ~40% above the rim on hover.
2. Lid opening (`rotateX`) and paper rise happen in one synchronized, staggered motion — not two independent jumps.
3. Click transition is animated on both layouts:
   - Desktop: active folder glides to the left rail, inactive folder fades/scales back, grid slides in from the right.
   - Mobile/tablet: folders stay above, grid drops in below with a staggered card reveal.
4. Closing / switching folders reverses cleanly: papers sink back in, lid closes, grid fades out, folders glide back to center.
5. Fix GSAP access so the interaction actually runs in the Astro build.

### Non-Goals
- Changing the framework, the two folder categories, or the card data/content.
- Adding WebGL/Three.js or new runtime dependencies.

### Anti-Goals
- Papers floating far above/outside the folder, or overlapping the label.
- Layout jumps, flicker, or invisible cards during the transition.
- Heavy filters/shadows that degrade scroll performance (Lenis is active).

---

## 3. Approaches Considered

### Approach A: Enhance in place with CSS 3D + GSAP (Selected)
Keep the existing SVG folder and DOM papers. Add an inner "pocket" layer with `overflow:hidden` behind the lid so papers are physically masked by the folder body; drive lid + papers + layout with a single GSAP timeline. No new dependencies; consistent with the rest of the portfolio.

### Approach B: WebGL / Three.js folder scene
Ruled out: adds a heavy dependency, complicates SSR hydration, and makes syncing with the HTML grid of cards harder. Overkill for a two-folder interaction.

### Approach C: Pure CSS keyframe animations
Ruled out: cannot easily coordinate the sequential paper→grid→layout handoff or reverse cleanly on close/switch.

---

## 4. Design Details

### 4.1. Folder anatomy
- `papers-root` moves **inside** a new masked pocket layer clipped by the folder body, with papers anchored just under the rim.
- Paper fan targets are reduced from the current `y: -130…-145` to roughly `y: -45…-60`, with small x spread and rotation so they peek out halfway.
- Each paper gets a per-index depth: `scale` 0.9–1.0, decreasing `opacity` for the back papers, and a subtle inner shadow — giving a stacked-in-a-folder look.
- Lid `rotateX` is reduced to about `-40°` and timed to start just before the papers rise (single timeline), so the opening reads as one motion.

### 4.2. Interaction state machine
States: `idle → hover → open → switch → close`.

- **Hover:** timeline lifts lid + raises papers (stagger 0.05s). Mouseleave reverses to idle unless folder is open.
- **Open (click):** papers settle at the "peeking" position; layout timeline:
  - desktop: active folder → left rail (`scale 0.82, opacity .9`), inactive → `scale .72, opacity .4`, grid slides in from right;
  - mobile: grid container drops in below (`y: 24 → 0`), grid cards stagger from the papers' last position.
- **Switch:** current grid fades/slides out, new grid data mounts, grid + cards animate in; folder rail states update without layout snap.
- **Close:** grid out → papers sink into pocket → lid closes → both folders glide back to center.

### 4.3. GSAP access
`Projects.svelte` currently calls `window.gsap`, but the Astro build imports GSAP as an ES module in `Layout.astro` and never exposes it globally — so the interaction can silently no-op. Import `gsap` directly in `Projects.svelte` (`import { gsap } from 'gsap'`) and remove the `window.gsap` helper. Keep `Layout.astro` as the owner of ScrollTrigger/Lenis setup.

### 4.4. Accessibility / reduced motion
- Keep `aria-expanded` and `aria-label` on folder buttons.
- Respect `prefers-reduced-motion`: skip timelines, set final states immediately (consistent with `Layout.astro`'s existing reduced-motion rule).

---

## 5. Constraints

- Must keep working in light and dark themes (`.fp` already has a dark-mode override).
- `Projects` is rendered with `client:visible`; the component must initialize correctly whenever it hydrates.
- Avoid animating layout properties that trigger reflow where transform/opacity will do.
- No new npm dependencies.

---

## 6. What's Left to the Builder

- Exact easing values and stagger timings may be tuned during implementation as long as the motion order (lid → papers → grid) is preserved.
- Verify with `npm run build` and a manual browser check of hover, click, switch, close, and both breakpoints.

---

## 7. Amendment (user feedback, 2026-11-29)

The user asked for a richer, more literal 3D interaction after seeing the first pass. These requirements supersede the conflicting parts of §4.1 and §4.2 above:

1. **Realistic white papers:** the sheets that pop out on hover should look like plain white documents — remove the saturated per-paper colors from the paper graphics; keep only subtle neutral line/detail marks so they read as real files. Folder body/lid colors stay as-is.
2. **3D split-open:** on hover the folder should visibly *split open in 3D*, like jaws separating — the lid hinges back and the front panel hinges down/forward while the white papers rise between them. This replaces the flat single-lid lift.
3. **Shrink while moving:** on click, the active folder glides to the side **while shrinking**, and that movement runs in the same timeline as the grid opening so the two happen together rather than sequentially.
4. Folders still start centered; the grid still opens below on mobile and to the side on desktop.
5. **Centered start, visible travel (user follow-up):** on desktop the folder pair must actually sit in the horizontal center before any click. The currently-always-present `.grid-col` consumes `flex: 1` and pushes the folders to the left from the start, and `.folder-col.has-active` snaps `flex-direction` row→column on click — together these make the folders look pre-parked at the side and hide the travel animation. The grid must be absolutely positioned so it takes no layout space while closed, the `has-active` flex-direction switch must be removed, and the folder's `x: -72` + `scale: 0.82` tween must be the visible movement from center to side, in the same timeline as the grid reveal.

This amendment is implemented as Task 4 in the plan.

---

## 8. Amendment 2 (user feedback, 2026-11-30)

Initial centered position is now accepted. Two refinements requested:

1. **Papers must read as 3D objects, not flat cards** ("masih kaya kentang"): give the paper fan real depth — a perspective on the paper container, per-sheet `rotationX`/`rotationY` tilt and `z` depth in addition to the existing x/y/rotation/scale, a smooth non-bouncy ease (`power3.out`/`expo.out`), and a stagger/shadow that makes them look like layered sheets lifting out of the folder. Reduced-motion final states must match.
2. **Folder moves left first, then the grid opens** ("foldernya ada animasi ke sari ke kiri baru open grid nya"): the desktop folder glide should lead with a fluid ease, and the grid reveal should start shortly after (short overlap, not a long wait, not simultaneous). Keep the total transition snappy ("jangan nanggung banget"). Apply to both open-fresh and switch. Mobile keeps the below-grid behavior.

Implemented as Task 5 in the plan.

---

## 9. Amendment 3 (user feedback, 2026-12-01)

- The glide to the left must travel **further left** ("kurang kiri") — move the rail target from 22% to ~14% of the stage width, still clear of the 56% grid on the right.
- The travel itself must feel **fluid like ColorOS 17** — a smooth, visibly decelerating spring-like glide (e.g. `expo.out` / `back.out(1.15)` with a longer ~0.7–0.75s duration), not a short abrupt slide. The grid follows shortly after so the folder movement is clearly visible.
- Clicking the active folder again must cleanly return **everything** — folder(s) back to center at full scale/opacity, papers sunk in, lid/front closed, grid hidden — with the same fluid ease.
- Mobile keeps its below-grid behavior and snappy card timing from §8.

Implemented as Task 6 in the plan.

---

## 10. Amendment 4 (user feedback, 2026-12-01)

The desktop grid is still too far from the folder pair and does not sit right with the section layout. Bring it closer and align it: on desktop the grid must start at ~28% of the stage width (was 44% via `right:0; width:56%`) and fill to the stage's right edge, so there is only a modest gap after the folder rail at 14%. Keep the grid out of flow, keep the reserved stage height, and keep the right edge aligned with the layout container. Mobile is unchanged.

Implemented as Task 7 in the plan.

---

## 11. Amendment 5 — full concept change (user, 2026-12-01)

The user rejected the folder metaphor outright ("jelekk bgt", "ga harus pake folder juga gapapa, yang penting full animasi") and delegated the visual concept to the builder. This supersedes the folder/paper/hinge/rail work in §§4–10.

**Selected concept: "Archive Deck"**

- Two large category tiles (Projects, Certificates) centred at the top — no folder SVGs, no paper sheets, no hinged panels, no rail, no absolutely positioned grid.
- Each tile: rounded card with category icon, name, count; a stack of 3 ghost mini-cards behind it; a subtle sheen. Hover → GSAP `quickTo` 3D tilt following the pointer, tile lifts, ghost cards fan out with stagger, sheen sweeps. Mouseleave → all return.
- Click → the content panel below expands fluidly via CSS `grid-template-rows: 0fr → 1fr` (inner `overflow: hidden; min-height: 0`), grid fades/slides in, cards stagger in with a 3D rise. Active tile glows/scales up, other dims. Click again → everything returns to centre/closed. Switching tabs crossfades content and moves emphasis.
- Reuse the existing `projects` / `certificates` data and the existing project/certificate card markup unchanged.
- All transitions via GSAP timelines, `busy` guard, `prefers-reduced-motion` final states. No new dependencies.
- Because the grid stays in normal flow, the earlier clipping/gap/alignment problems disappear; mobile stays a simple stacked layout.

Implemented as Task 8 in the plan.

---

## 12. Amendment 6 — concept trial 1: Coverflow 3D (user, 2026-12-01)

The user wants to try creative concepts one at a time and inspect each. First trial is **Coverflow 3D**, replacing the Archive Deck tiles.

- A compact two-option switch (Projects / Certificates) at the top — pills, not folders.
- The active category's cards form a 3D coverflow: centre card large and sharp, neighbours pushed left/right with `rotationY`, negative `z`, reduced scale/opacity and lower z-index.
- Click a side card (or use prev/next buttons, arrow keys, or drag/swipe) → the carousel rotates so that card becomes centre, animated with GSAP.
- Click the centre card → an inline detail panel expands (description, role, timeline, tags, external link) with a staggered reveal; click again to collapse.
- Switching category animates the old cards out and the new cards in with stagger.
- All motion via GSAP timelines, `busy` guard, `prefers-reduced-motion` final states. Reuse existing data arrays; no new dependencies.

Implemented as Task 9. Concepts 2 (Editorial spread) and 3 (Orbit) remain available for the user to request next.

---

## 13. Amendment 7 — concept trial 2: Editorial Magazine Spread (user, 2026-12-01)

The user rejected the Coverflow trial ("jelek cuy") and asked for concept 2. Coverflow is removed.

- A minimal Projects / Certificates text switch at the top.
- One large **feature spread**: a wide card with a full-bleed image (certificates use a large icon/animated credential motif), a big index number, title, tags, and a hover-revealed description + link panel.
- A horizontal **thumbnail strip** below the spread; clicking a thumbnail changes the feature with a page-flip transition (old spread rotates/fades out, new one rotates in from the other side), text lines stagger up, and the active thumbnail indicator slides.
- Pointer movement over the spread drives a subtle parallax on the image plus a sheen sweep; the description panel opens via a `clip-path` reveal.
- All transitions via GSAP, `busy` guard, reduced-motion final states, light/dark themes. Data arrays unchanged; no new dependencies.

Implemented as Task 10. Concept 3 (Orbit) remains available.
