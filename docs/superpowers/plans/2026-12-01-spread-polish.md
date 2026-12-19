# Editorial Spread Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Three targeted polish fixes on `src/components/Projects.svelte`: faster page-flip animation, cert thumbnail placeholders (2 empty slots), and thumbnail strip redesigned as numbered pills.

**Architecture:** All changes in `src/components/Projects.svelte` only — animation timings in `selectItem`, cert data augmentation in script, markup and CSS for the new pill strip. Tests 1–10 in `tests/audit.test.mjs` must stay green; no new tests needed (these are polish changes with no new structural contracts).

**Tech Stack:** Svelte 4, GSAP 3, Tailwind CSS 3.

**Spec:** User request — faster flip, 2 cert placeholders, numbered-pill thumbnail redesign.

## Global Constraints

- No new npm dependencies.
- All 10 existing audit tests must pass after changes.
- `npm run build` must complete clean.
- Original `projects` and `certificates` data arrays must stay byte-for-byte unchanged.
- Light and dark themes must work.
- `prefers-reduced-motion` paths must remain intact.

## Review Focus

1. **Cert placeholder count** — if the `certItems` derived array changes length, `switchMode` must still collect the right `thumbEls`. Verify the placeholder thumbs get `bind:this` refs and appear in `Object.values(thumbEls)`.
2. **Pill strip `selectItem` call** — numbered pills call `selectItem(i)`; verify `i` is the correct index into `items`, not into `certItems` or `projectItems` directly.
3. **Faster flip feels right** — shorter `duration` values must not feel choppy; `ease` stays `power2.in` / `expo.out`.
4. **Placeholder thumbs in reduced-motion** — `switchMode` reduced-motion path calls `layoutSpread(false)` which re-injects data; placeholder thumbs are purely visual and should not affect that path.
5. **Cert mode pill labels** — when `mode === 'certs'`, the pills for placeholder slots must show a visually distinct "empty" state (e.g. `—` or `+`), not crash on a missing `item.num`.

---

### Task 1: Faster flip, cert placeholders, numbered-pill strip

**Files:**
- Modify: `src/components/Projects.svelte` (script, markup, style)

**Interfaces:**
- Consumes: `selectItem(i)`, `items`, `activeIndex`, `mode`, `thumbEls`, `busy` — all unchanged.
- Produces: no new exports.

- [ ] **Step 1: Speed up the page-flip in `selectItem`**

In `selectItem`, change:
- Flip-out: `duration: 0.35` → `duration: 0.22`, ease stays `'power2.in'`
- The `.call()` position: `0.3` → `0.18`
- `tl.addLabel('em-flip-in', 0.3)` → `tl.addLabel('em-flip-in', 0.18)`
- Flip-in: `duration: 0.45` → `duration: 0.3`, ease stays `'expo.out'`

Total flip time drops from ~0.75 s to ~0.48 s — noticeably snappier without feeling choppy.

- [ ] **Step 2: Add 2 cert placeholder slots**

The `certificates` data array stays untouched. After the `certItems` mapping, add:

```js
// Two empty placeholder slots so the cert strip always shows at least 2 thumbs
const certPlaceholders = [
    { id: 'cert-ph-0', kind: 'cert-placeholder', title: '—', num: '+', issuer: '', year: '', accent: '#94a3b8' },
    { id: 'cert-ph-1', kind: 'cert-placeholder', title: '—', num: '+', issuer: '', year: '', accent: '#94a3b8' },
];
```

Change the `$: items` reactive declaration:
```js
$: items = mode === 'projects'
    ? projectItems
    : [...certItems, ...certPlaceholders];
```

Placeholder slots are not selectable — `selectItem` must skip them. Add this guard at the top of `selectItem`, after the `busy` check:
```js
if (items[next]?.kind === 'cert-placeholder') return;
```

- [ ] **Step 3: Redesign thumbnail strip as numbered pills**

**Markup** — replace the entire `<!-- Thumbnail strip -->` block:

```svelte
<!-- Numbered pill strip -->
<div class="em-pill-strip" bind:this={thumbsEl}>
    {#each items as item, i (item.id)}
    <button
        class="em-pill"
        class:on={i === activeIndex}
        class:placeholder={item.kind === 'cert-placeholder'}
        bind:this={thumbEls[item.id]}
        on:click={() => item.kind !== 'cert-placeholder' && selectItem(i)}
        aria-label={item.kind === 'cert-placeholder' ? 'Empty slot' : item.title}
        aria-disabled={item.kind === 'cert-placeholder'}>
        <span class="em-pill-num">{item.num ?? item.year ?? '—'}</span>
        <span class="em-pill-label">{item.title}</span>
    </button>
    {/each}
</div>
```

**CSS** — remove the old `.em-thumb-strip`, `.em-thumb`, `.em-thumb-cert`, `.em-thumb-indicator` rules. Add:

```css
/* ── Numbered pill strip ──────────────────────────────────────────── */
.em-pill-strip {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}

.em-pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 10px 18px;
    border-radius: 999px;
    border: 1.5px solid rgba(148, 163, 184, 0.3);
    background: none;
    cursor: pointer;
    font-family: 'Outfit', sans-serif;
    font-size: 0.82rem;
    color: #64748b;
    transition: border-color 0.25s ease, background 0.25s ease, color 0.25s ease, transform 0.25s ease;
    white-space: nowrap;
}
.em-pill:hover:not(.placeholder) {
    border-color: rgba(124, 58, 237, 0.5);
    color: #7c3aed;
    transform: translateY(-1px);
}
.em-pill.on {
    background: #7c3aed;
    border-color: #7c3aed;
    color: white;
}
.em-pill.placeholder {
    opacity: 0.35;
    cursor: default;
    border-style: dashed;
}
:global(.dark) .em-pill { color: #94a3b8; border-color: rgba(255, 255, 255, 0.12); }
:global(.dark) .em-pill:hover:not(.placeholder) { border-color: rgba(167, 139, 250, 0.5); color: #a78bfa; }
:global(.dark) .em-pill.on { background: #7c3aed; border-color: #7c3aed; color: white; }

.em-pill-num {
    font-family: 'Space Mono', monospace;
    font-size: 0.7rem;
    font-weight: 700;
    opacity: 0.6;
}
.em-pill.on .em-pill-num { opacity: 0.85; }

.em-pill-label {
    font-weight: 700;
    max-width: 140px;
    overflow: hidden;
    text-overflow: ellipsis;
}

/* Cert pills show year instead of a label */
```

- [ ] **Step 4: Run tests and build**

Run: `node tests/audit.test.mjs` from `/home/einsteinn/Proyek/Azinuryas`
Expected: all 10 tests pass. 

**Before running**, update Test 6 in `tests/audit.test.mjs`: the assertion `p.includes('em-thumb-strip')` will fail because the strip is now `.em-pill-strip`. Change that assertion to `p.includes('em-pill-strip')` and update the failure message accordingly.

Run: `npm run build`
Expected: clean build.

- [ ] **Step 5: Commit**

```bash
git add src/components/Projects.svelte
git commit -m "polish(projects): faster flip, cert placeholders, numbered-pill strip"
```
