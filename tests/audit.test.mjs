import fs from 'node:fs';
import assert from 'node:assert/strict';

console.log('--- Running Portfolio Audit Test Suite ---');

// Test 1: Layout.astro performance check
{
  const layout = fs.readFileSync('src/layouts/Layout.astro', 'utf-8');
  assert.ok(
    !layout.includes('requestAnimationFrame(raf)'),
    'FAIL: Layout.astro still contains duplicate requestAnimationFrame(raf) Lenis ticker loop'
  );
  assert.ok(
    !layout.includes('body, nav, section, div, a'),
    'FAIL: Layout.astro still applies global transition-property to all <div> elements'
  );
  console.log('✔ Test 1: Layout.astro clean ticker and lean global transitions');
}

// Test 2: TechStack.svelte syntax and GPU acceleration
{
  const techStack = fs.readFileSync('src/components/TechStack.svelte', 'utf-8');
  assert.ok(
    !/<\/script>\s*\n\s*1\s*\n\s*<section/m.test(techStack),
    'FAIL: TechStack.svelte still contains stray literal "1" outside tags'
  );
  assert.ok(
    techStack.includes('translate3d'),
    'FAIL: TechStack.svelte marquee keyframes should use translate3d for GPU acceleration'
  );
  console.log('✔ Test 2: TechStack.svelte no stray syntax & GPU marquee');
}

// Test 3: Timeline.svelte two-column Career Log (Pendidikan | Pengalaman)
{
  const timeline = fs.readFileSync('src/components/Timeline.svelte', 'utf-8');
  assert.ok(
    !timeline.includes('MIPA Concentration'),
    'FAIL: Timeline.svelte should not list MIPA; education must state IPS to match About narrative'
  );
  assert.ok(
    timeline.includes('IPS'),
    'FAIL: Timeline.svelte should specify IPS concentration'
  );
  assert.ok(
    timeline.includes("group: 'education'") && timeline.includes("group: 'experience'"),
    'FAIL: Timeline.svelte entries must be grouped into education/experience columns'
  );
  assert.ok(
    timeline.includes('Pendidikan') && timeline.includes('Pengalaman') && timeline.includes('tl-cols'),
    'FAIL: Timeline.svelte must render left Pendidikan and right Pengalaman columns'
  );
  assert.ok(
    timeline.includes('SMPN 01 Salem'),
    'FAIL: Timeline.svelte education column must include SMPN 01 Salem'
  );
  assert.ok(
    timeline.includes('Kurir Paket') && timeline.includes('FORMADIKSI') && timeline.includes('POPI'),
    'FAIL: Timeline.svelte experience column must include courier 2023 and 2024 organizations'
  );
  console.log('✔ Test 3: Timeline.svelte two-column Career Log (Pendidikan | Pengalaman), mobile stacks');
}

// Test 4: Projects.svelte contrast and interaction
{
  const projects = fs.readFileSync('src/components/Projects.svelte', 'utf-8');
  assert.ok(
    !projects.includes('text-slate-800 dark:text-slate-200'),
    'FAIL: Projects.svelte contains text-slate-800 on dark card background in light mode'
  );
  assert.ok(
    projects.includes('openTile'),
    'FAIL: Projects.svelte must utilize openTile for deck tile interaction (§11 rename)'
  );
  assert.ok(
    projects.includes('on:click') || projects.includes('onclick'),
    'FAIL: Projects.svelte folder tab must support click/tap event'
  );
  console.log('✔ Test 4: Projects.svelte folder tabs interactive and contrast clean');
}

// Test 5: GSAP must be imported, not read from a global that Astro never sets
{
  const projects = fs.readFileSync('src/components/Projects.svelte', 'utf-8');
  assert.ok(
    projects.includes("import { gsap } from 'gsap'"),
    'FAIL: Projects.svelte must import gsap from the gsap package'
  );
  assert.ok(
    !projects.includes('window.gsap'),
    'FAIL: Projects.svelte still relies on window.gsap, which the Astro build never sets'
  );
  console.log('✔ Test 5: GSAP imported directly; no dead global lookup');
}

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

console.log('--- All Component Audit Tests Succeeded! ---');
