# Editorial Magazine Spread Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Coverflow 3D section with an Editorial Magazine Spread layout — a large feature spread with page-flip transitions between items, a thumbnail strip, pointer parallax, and a `clip-path` description reveal — using the existing project and certificate data untouched.

**Architecture:** All changes are confined to `src/components/Projects.svelte`. The script section is rewritten (state, animation helpers, event handlers); the markup block is replaced with the editorial layout; the `<style>` block is rewritten to match. The existing `projects` / `certificates` data arrays stay byte-for-byte identical. `tests/audit.test.mjs` Tests 1–5 are untouched; Tests 6–10 are replaced with five new tests that assert the editorial structure and animation contracts.

**Tech Stack:** Svelte 4, GSAP 3 (already in package.json), Tailwind CSS 3, `lucide-svelte`.

**Spec:** `docs/superpowers/specs/2026-11-29-folder-3d-design.md` §13 (Amendment 7 — Editorial Magazine Spread)

## Global Constraints

- No new npm dependencies.
- Keep light and dark themes working (use `:global(.dark)` overrides in `<style>`).
- `prefers-reduced-motion`: skip timelines, set final states instantly.
- Keep `busy` guard to prevent overlapping transitions.
- All GSAP usage via `import { gsap } from 'gsap'` — no `window.gsap`.
- Keep the existing `.projects` / `.certificates` raw data arrays completely unchanged (content, field names, order).
- Run verification from repo root: `node tests/audit.test.mjs` and `npm run build`.

## Review Focus

1. **Fast thumbnail clicking** — clicking a new thumbnail while a flip is mid-flight must not launch a second timeline or corrupt state. → Task 2 Test 7 (`busy` guard assertion).
2. **Category switch with spread still open** — switching Projects↔Certificates resets `activeIndex = 0` and runs the category out/in animation; the spread must not retain the old item or leave stale GSAP tweens. → Task 3 Test 9 (mode switch + stagger assertion).
3. **Pointer leave mid-parallax** — moving the pointer off the spread while it is mid-tilt must snap back without drifting. → Task 2 Test 7 (`on:mouseleave` and `quickTo` reset assertion).
4. **Reduced-motion users** — `layoutSpread(false)` must set final state instantly with `gsap.set`, not play a timeline. → Task 1 Test 6 (`prefersReduced` branch assertion).
5. **Detail panel open on category switch** — if a description panel is open and the user switches categories, the panel must close so the new category's first item starts collapsed. → Task 3 Test 9 (`expandedId = null` on switch assertion).

---

### Task 1: Editorial spread markup, styles, and reduced-motion layout

**Files:**
- Rewrite: `src/components/Projects.svelte` (full file)
- Modify: `tests/audit.test.mjs` (replace Tests 6–10 with Tests 6–10 for editorial)

**Interfaces:**
- Consumes: `projects`, `certificates` data arrays (unchanged), `gsap` from existing import, `ArrowUpRight`, `Award` from `lucide-svelte`.
- Produces: DOM refs `spreadEl`, `spreadImgEl`, `spreadNumEl`, `spreadTitleEl`, `spreadTagsEl`, `thumbsEl`, `descWrapEl`; reactive vars `mode` (`'projects'|'certs'`), `activeIndex` (`number`), `expandedId` (`string|null`), `busy` (`boolean`); helper `prefersReduced() → boolean`; function `layoutSpread(animate: boolean)`.

- [ ] **Step 1: Write the failing tests**

Replace Tests 6–10 in `tests/audit.test.mjs` with:

```js
// Test 6: editorial spread markup present; coverflow gone
{
  const p = fs.readFileSync('src/components/Projects.svelte', 'utf-8');
  assert.ok(p.includes('em-spread'), 'FAIL: editorial spread wrapper .em-spread missing');
  assert.ok(p.includes('em-thumb-strip'), 'FAIL: thumbnail strip .em-thumb-strip missing');
  assert.ok(!p.includes('cf-track'), 'FAIL: old coverflow .cf-track still present');
  assert.ok(!p.includes('cf-card'), 'FAIL: old coverflow .cf-card still present');
  console.log('✔ Test 6: editorial spread markup; coverflow removed');
}

// Test 7: page-flip transition and busy guard
{
  const p = fs.readFileSync('src/components/Projects.svelte', 'utf-8');
  assert.ok(p.includes('em-flip-out') && p.includes('em-flip-in'),
    'FAIL: page-flip needs both em-flip-out and em-flip-in timeline labels');
  assert.ok(p.includes('busy'), 'FAIL: busy guard missing');
  assert.ok(p.includes('on:mouseleave') && p.includes('quickTo'),
    'FAIL: parallax reset on mouseleave via quickTo missing');
  console.log('✔ Test 7: page-flip and parallax with busy guard');
}

// Test 8: clip-path description reveal
{
  const p = fs.readFileSync('src/components/Projects.svelte', 'utf-8');
  assert.ok(
    /clip-path.*inset\(0 100%/.test(p),
    'FAIL: description reveal must start with clip-path inset(0 100% 0 0)'
  );
  assert.ok(p.includes('expandedId'), 'FAIL: expandedId state missing');
  console.log('✔ Test 8: clip-path description reveal');
}

// Test 9: category switch resets spread
{
  const p = fs.readFileSync('src/components/Projects.svelte', 'utf-8');
  assert.ok(p.includes('switchMode'), 'FAIL: switchMode function missing');
  assert.ok(
    /expandedId\s*=\s*null/.test(p),
    'FAIL: switchMode must reset expandedId to null'
  );
  assert.ok(
    /stagger/.test(p),
    'FAIL: category out/in must use stagger'
  );
  console.log('✔ Test 9: category switch resets spread');
}

// Test 10: reduced motion
{
  const p = fs.readFileSync('src/components/Projects.svelte', 'utf-8');
  assert.ok(
    p.includes("matchMedia('(prefers-reduced-motion: reduce)')"),
    'FAIL: reduced-motion guard missing'
  );
  assert.ok(
    p.includes('gsap.set('),
    'FAIL: reduced-motion path must use gsap.set for instant final states'
  );
  console.log('✔ Test 10: reduced motion with gsap.set instant states');
}
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `node tests/audit.test.mjs`
Expected: Test 6 fails with `FAIL: editorial spread wrapper .em-spread missing`.

- [ ] **Step 3: Write the new `Projects.svelte` — script section**

Keep the top of the file identical through the two data arrays (`projects`, `certificates`). Then add:

```js
const projectItems = projects.map((p, i) => ({ ...p, id: `project-${i}`, kind: 'project' }));
const certItems    = certificates.map((c, i) => ({ ...c, id: `cert-${i}`, kind: 'cert' }));

let mode        = 'projects';
let activeIndex = 0;
let expandedId  = null;
let busy        = false;

let spreadEl, spreadImgEl, spreadNumEl, spreadTitleEl, spreadTagsEl,
    thumbsEl, descWrapEl;
let thumbEls = {};

$: items      = mode === 'projects' ? projectItems : certItems;
$: activeItem = items[activeIndex] ?? items[0];

const prefersReduced = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
```

`layoutSpread(animate)` signature: sets `spreadImgEl` src, `spreadNumEl` text, `spreadTitleEl` text, `spreadTagsEl` innerHTML, and the active-thumb indicator. When `animate === false` or `prefersReduced()`, use `gsap.set` for instant placement.

- [ ] **Step 4: Write the new `Projects.svelte` — markup section**

Replace the `<section>` block's inner content with:

```html
<!-- category switch -->
<div class="em-switch" role="tablist">
  <button class:on={mode==='projects'} on:click={() => switchMode('projects')}>Projects</button>
  <button class:on={mode==='certs'}    on:click={() => switchMode('certs')}>Certificates</button>
</div>

<!-- feature spread -->
<div class="em-spread gsap-stagger-item" bind:this={spreadEl}>
  <div class="em-spread-image" bind:this={spreadImgEl}
       on:mousemove={handleParallax} on:mouseleave={resetParallax}>
    <!-- image or cert motif rendered here, plus overlay and num badge -->
  </div>
  <div class="em-spread-body">
    <div class="em-spread-num" bind:this={spreadNumEl}></div>
    <h3 class="em-spread-title" bind:this={spreadTitleEl}></h3>
    <div class="em-spread-tags" bind:this={spreadTagsEl}></div>
    <button class="em-desc-toggle" on:click={toggleDesc}
            aria-expanded={expandedId !== null}>
      {expandedId !== null ? 'Hide details' : 'View details'}
    </button>
    <div class="em-desc-wrap" bind:this={descWrapEl} aria-hidden={expandedId === null}>
      <!-- description, role, timeline, link injected by layoutSpread -->
    </div>
  </div>
</div>

<!-- thumbnail strip -->
<div class="em-thumb-strip" bind:this={thumbsEl}>
  {#each items as item, i (item.id)}
  <button class="em-thumb" class:on={i === activeIndex}
          bind:this={thumbEls[item.id]}
          on:click={() => selectItem(i)}
          aria-label="Show {item.title ?? item.title}">
    {#if item.kind === 'project'}
      <img src={item.image} alt={item.title} loading="lazy"/>
    {:else}
      <Award size={22}/>
    {/if}
    <span class="em-thumb-indicator"></span>
  </button>
  {/each}
</div>
```

- [ ] **Step 5: Write the new `Projects.svelte` — styles section**

Key rules (exact values):
- `.em-spread`: `display:grid; grid-template-columns:1fr 1fr; gap:40px;` on `≥768px`; single-column stack on mobile.
- `.em-spread-image`: `position:relative; border-radius:20px; overflow:hidden; aspect-ratio:16/9; transform-style:preserve-3d; will-change:transform;`
- `.em-desc-wrap`: `clip-path:inset(0 100% 0 0); overflow:hidden;` initial; toggled open via GSAP `clip-path:inset(0 0% 0 0)`.
- `.em-thumb-strip`: `display:flex; gap:12px; overflow-x:auto; padding-bottom:4px;`
- `.em-thumb`: `width:80px; height:56px; border-radius:10px; overflow:hidden; flex-shrink:0; position:relative;` with `.on` state having a `box-shadow:0 0 0 2px #7c3aed`.
- `.em-thumb-indicator`: absolute bottom bar `height:2px; background:#7c3aed; transform:scaleX(0);` on `.on` → `transform:scaleX(1); transition:transform .3s ease`.
- Dark-mode overrides for backgrounds, borders, and text colors matching the existing palette (`#151e32`, `#f1f5f9`, `rgba(255,255,255,0.07)`).
- `@media (prefers-reduced-motion: reduce)`: `transition:none; animation:none;` on all editorial elements.

- [ ] **Step 6: Run the tests and the build**

Run: `node tests/audit.test.mjs`
Expected: Tests 1–10 all pass including `✔ Test 6`.

Run: `npm run build`
Expected: build completes with no errors.

- [ ] **Step 7: Commit**

```bash
git add src/components/Projects.svelte tests/audit.test.mjs
git commit -m "feat(projects): editorial spread markup, styles, and reduced-motion layout"
```

---

### Task 2: Page-flip transition, pointer parallax, and description reveal

**Files:**
- Modify: `src/components/Projects.svelte` (script section — add `selectItem`, `handleParallax`, `resetParallax`, `toggleDesc`, complete `layoutSpread`)

**Interfaces:**
- Consumes: `spreadEl`, `spreadImgEl`, `spreadNumEl`, `spreadTitleEl`, `spreadTagsEl`, `descWrapEl`, `thumbEls`, `items`, `activeIndex`, `expandedId`, `busy`, `prefersReduced()` from Task 1.
- Produces: `selectItem(i: number)`, `handleParallax(e: MouseEvent)`, `resetParallax()`, `toggleDesc()`, `layoutSpread(animate: boolean)` (complete implementation).

- [ ] **Step 1: Verify tests 7 and 8 still fail**

Run: `node tests/audit.test.mjs`
Expected: Tests 7 and 8 fail (flip labels and clip-path not yet in script).

- [ ] **Step 2: Implement `layoutSpread(animate)`**

Signature: `function layoutSpread(animate = true)`. Reads `activeItem`, updates `spreadImgEl` (set `src` for projects, swap to a cert motif div for certs), `spreadNumEl.textContent`, `spreadTitleEl.textContent`, `spreadTagsEl.innerHTML` (tag pills), and the active-thumb indicator bar. When `animate === false` or `prefersReduced()`: use `gsap.set` on `spreadEl` for `{ opacity:1, rotateY:0, x:0 }`. Otherwise return without animating — animation is driven by `selectItem`.

- [ ] **Step 3: Implement `selectItem(i)`**

Signature: `function selectItem(i: number)`. Guard with `busy`; skip if `i === activeIndex`. Set `busy = true`. Build a GSAP timeline:

- Label `'em-flip-out'` at position `0`: tween `spreadEl` to `{ rotateY: -15, x: -40, opacity: 0, duration: 0.35, ease: 'power2.in' }`.
- At position `0.3`: set `activeIndex = i; expandedId = null;`, call `await tick()` (use `onComplete` callback at that point in the timeline, or chain with `.call`), then start label `'em-flip-in'`: tween `spreadEl` from `{ rotateY: 15, x: 40, opacity: 0 }` to `{ rotateY: 0, x: 0, opacity: 1, duration: 0.45, ease: 'expo.out' }`. On that tween's `onStart`, call `layoutSpread(false)` to inject the new data.
- Slide the active-thumb indicator: `gsap.to(thumbEls[activeItem.id], { boxShadow: '0 0 0 2px #7c3aed', duration: 0.3 })`.
- `onComplete`: `busy = false`.
- `prefersReduced()` path: `gsap.set(spreadEl, { rotateY:0, x:0, opacity:1 }); layoutSpread(false); busy = false;`

- [ ] **Step 4: Implement `handleParallax(e)` and `resetParallax()`**

`handleParallax`: compute pointer offset from `spreadImgEl.getBoundingClientRect()`; derive `rx` (±6 deg) and `ry` (±8 deg). Use `gsap.quickTo(spreadImgEl, 'rotationX', { duration:0.5, ease:'power3.out' })` and `'rotationY'` (create these once in `onMount` and store as `qtRotX`, `qtRotY`). Call `qtRotX(rx); qtRotY(ry)`.

`resetParallax`: call `qtRotX(0); qtRotY(0)`.

- [ ] **Step 5: Implement `toggleDesc()`**

Signature: `function toggleDesc()`. If `prefersReduced()`: toggle `expandedId`. Otherwise: if `expandedId !== null` (closing), tween `descWrapEl` to `{ clipPath: 'inset(0 100% 0 0)', duration:0.4, ease:'power2.in', onComplete: () => { expandedId = null; } }`; if `expandedId === null` (opening), set `expandedId = activeItem.id`, then `await tick()`, then tween from `{ clipPath: 'inset(0 100% 0 0)' }` to `{ clipPath: 'inset(0 0% 0 0)', duration:0.5, ease:'expo.out' }`.

- [ ] **Step 6: Wire `onMount`**

In `onMount`: call `layoutSpread(false)` (no animation on first paint). Set up `qtRotX` and `qtRotY` via `gsap.quickTo`. Call the existing IO observer for `.gsap-stagger-item`.

- [ ] **Step 7: Run the tests and the build**

Run: `node tests/audit.test.mjs`
Expected: Tests 1–10 all pass including Tests 7 and 8.

Run: `npm run build`
Expected: clean build.

- [ ] **Step 8: Commit**

```bash
git add src/components/Projects.svelte
git commit -m "feat(projects): page-flip transition, pointer parallax, description reveal"
```

---

### Task 3: Category switch with spread reset and stagger

**Files:**
- Modify: `src/components/Projects.svelte` (script section — add `switchMode`)

**Interfaces:**
- Consumes: `mode`, `activeIndex`, `expandedId`, `busy`, `prefersReduced()`, `layoutSpread(animate)`, `spreadEl`, `thumbEls`, all from Tasks 1–2.
- Produces: `switchMode(next: 'projects' | 'certs')`.

- [ ] **Step 1: Verify test 9 still fails**

Run: `node tests/audit.test.mjs`
Expected: Test 9 fails (`switchMode function missing`).

- [ ] **Step 2: Implement `switchMode(next)`**

Signature: `async function switchMode(next: 'projects' | 'certs')`. Guard `busy || next === mode`. Set `busy = true`.

- `prefersReduced()` path: `mode = next; activeIndex = 0; expandedId = null; await tick(); layoutSpread(false); busy = false; return`.
- Normal path: collect `outgoing` = all `thumbEls` values + `spreadEl`. Tween outgoing with `gsap.to(outgoing, { opacity:0, y:20, duration:0.28, ease:'power2.in', stagger:0.04, onComplete })`. In `onComplete`: `mode = next; activeIndex = 0; expandedId = null; await tick(); layoutSpread(false)`. Then tween incoming thumbnails + `spreadEl` from `{ opacity:0, y:28 }` to `{ opacity:1, y:0, duration:0.45, ease:'expo.out', stagger:0.05, onComplete: () => { busy = false; } }`.

- [ ] **Step 3: Run the tests and the build**

Run: `node tests/audit.test.mjs`
Expected: Tests 1–10 all pass with `--- All Component Audit Tests Succeeded! ---`.

Run: `npm run build`
Expected: clean build.

- [ ] **Step 4: Verify in browser**

Run: `npm run dev`. Open the Projects section. Confirm:
- The feature spread shows a large image (or cert motif) with number badge and title.
- Clicking a thumbnail flips the spread with a page-turn effect.
- Hovering the spread image tilts it in 3D; moving the pointer off resets the tilt.
- Clicking "View details" slides in the description via `clip-path`; clicking again closes it.
- Switching categories animates the old thumbnails + spread out, then the new ones in.
- Both light and dark themes look correct.
- With `prefers-reduced-motion: reduce`, all final states are correct with no animation.

- [ ] **Step 5: Commit**

```bash
git add src/components/Projects.svelte
git commit -m "feat(projects): category switch with stagger; editorial spread complete"
```
