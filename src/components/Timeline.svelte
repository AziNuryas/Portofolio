<script>
  import { onMount } from 'svelte';

  const entries = [
    {
      id:      'internship',
      side:    'right',           // card appears on this side
      year:    '2026 — Present',
      title:   'Full-Stack Developer',
      org:     'CV. Net Media Komunika · Internship',
      desc:    'Pengembangan web enterprise dan mobile app cross-platform. Fokus pada performa, skalabilitas, dan user experience yang optimal dengan Laravel dan React Native.',
      tags:    ['Laravel', 'React Native', 'MySQL', 'REST API'],
      active:  true,
      accent:  'blue',            // 'blue' | 'cyan' | 'muted'
    },
    {
      id:      'campus',
      side:    'left',
      year:    '2023 — Present',
      title:   'D4 Teknik Informatika (RPL)',
      org:     'Politeknik Negeri Indramayu',
      desc:    'Semester 6. Fokus Rekayasa Perangkat Lunak, Algorithms, System Design, dan pengembangan aplikasi berbasis web & mobile.',
      tags:    ['RPL', 'Algorithms', 'System Design'],
      active:  false,
      accent:  'cyan',
    },
    {
      id:      'highschool',
      side:    'right',
      year:    '2019 — 2023',
      title:   'SMA Negeri 01 Salem',
      org:     'MIPA Concentration',
      desc:    '',
      tags:    [],
      active:  false,
      accent:  'muted',
      faded:   true,
    },
  ];

  let visibleIds = new Set();

  onMount(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            visibleIds = new Set([...visibleIds, e.target.dataset.id]);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.tl-row').forEach(el => io.observe(el));
    return () => io.disconnect();
  });
</script>

<section id="experience" class="tl-section">

  <!-- Subtle section ambient -->
  <div class="tl-ambient" aria-hidden="true"></div>

  <div class="tl-container">

    <!-- Header -->
    <div class="tl-header gsap-reveal">
      <div class="sec-eyebrow">
        <span class="eyebrow-line" aria-hidden="true"></span>
        <span class="eyebrow-text">04 / timeline</span>
      </div>
      <h2 class="sec-title">
        Career <span class="title-accent">Log</span>
      </h2>
      <p class="sec-meta">2019 — Present</p>
    </div>

    <!-- Timeline -->
    <div class="tl-track gsap-stagger-group">

      <!-- Gradient spine -->
      <div class="tl-spine" aria-hidden="true"></div>

      {#each entries as entry, i}
        <div
          class="tl-row gsap-stagger-item"
          class:visible={visibleIds.has(entry.id)}
          class:faded={entry.faded}
          class:side-left={entry.side === 'left'}
          class:side-right={entry.side === 'right'}
          data-id={entry.id}
          style="--delay: {i * 0.14}s"
        >
          <!-- Left slot -->
          <div class="tl-slot tl-slot-left">
            {#if entry.side === 'right'}
              <!-- Date chip echoed on opposite side -->
              <div class="tl-date-chip">{entry.year}</div>
            {:else}
              <!-- Card on the left -->
              <div class="tl-card accent-{entry.accent}">
                {#if entry.active}
                  <div class="tl-active-badge">
                    <span class="badge-dot" aria-hidden="true"></span>
                    ACTIVE
                  </div>
                {/if}
                <p class="tl-year">{entry.year}</p>
                <h3 class="tl-title">{entry.title}</h3>
                <p class="tl-org accent-text-{entry.accent}">{entry.org}</p>
                {#if entry.desc}
                  <p class="tl-desc">{entry.desc}</p>
                {/if}
                {#if entry.tags.length}
                  <div class="tl-tags">
                    {#each entry.tags as tag}
                      <span class="tl-tag accent-tag-{entry.accent}">{tag}</span>
                    {/each}
                  </div>
                {/if}
              </div>
            {/if}
          </div>

          <!-- Center dot -->
          <div class="tl-mid">
            <div
              class="tl-dot accent-dot-{entry.accent}"
              class:dot-active={entry.active}
              class:dot-sm={entry.faded}
            >
              {#if !entry.faded}
                <span class="dot-core" aria-hidden="true"></span>
              {/if}
            </div>
          </div>

          <!-- Right slot -->
          <div class="tl-slot tl-slot-right">
            {#if entry.side === 'left'}
              <div class="tl-date-chip">{entry.year}</div>
            {:else}
              <div class="tl-card accent-{entry.accent}">
                {#if entry.active}
                  <div class="tl-active-badge">
                    <span class="badge-dot" aria-hidden="true"></span>
                    ACTIVE
                  </div>
                {/if}
                <p class="tl-year">{entry.year}</p>
                <h3 class="tl-title">{entry.title}</h3>
                <p class="tl-org accent-text-{entry.accent}">{entry.org}</p>
                {#if entry.desc}
                  <p class="tl-desc">{entry.desc}</p>
                {/if}
                {#if entry.tags.length}
                  <div class="tl-tags">
                    {#each entry.tags as tag}
                      <span class="tl-tag accent-tag-{entry.accent}">{tag}</span>
                    {/each}
                  </div>
                {/if}
              </div>
            {/if}
          </div>
        </div>
      {/each}

    </div>
  </div>
</section>

<style>
  /* ─── Section wrapper ─── */
  .tl-section {
    position: relative;
    padding: 7rem 1.5rem;
    overflow: hidden;
    background: transparent;
  }

  /* Section ambient tint - blue glow from top */
  .tl-ambient {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: radial-gradient(
      ellipse 70% 50% at 50% -5%,
      rgba(37, 99, 235, 0.07) 0%,
      transparent 60%
    );
  }
  :global(.dark) .tl-ambient {
    background: radial-gradient(
      ellipse 70% 50% at 50% -5%,
      rgba(59, 130, 246, 0.1) 0%,
      transparent 60%
    );
  }

  /* ─── Container ─── */
  .tl-container {
    max-width: 920px;
    margin: 0 auto;
    position: relative;
    z-index: 1;
  }

  /* ─── Header ─── */
  .tl-header {
    text-align: center;
    margin-bottom: 5rem;
  }

  .sec-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 1rem;
  }
  .eyebrow-line {
    display: block;
    width: 34px;
    height: 2px;
    border-radius: 1px;
    background: linear-gradient(to right, #2563eb, #0891b2);
  }
  .eyebrow-text {
    font-family: 'DM Mono', monospace;
    font-size: 0.68rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #3b82f6;
  }
  :global(.dark) .eyebrow-text { color: #60a5fa; }

  .sec-title {
    font-family: 'Syne', sans-serif;
    font-size: clamp(2.6rem, 5vw, 4rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1.05;
    color: #0f172a;
    transition: color 0.5s ease;
  }
  :global(.dark) .sec-title { color: #f1f5ff; }

  .title-accent {
    background: linear-gradient(135deg, #2563eb 0%, #0891b2 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .sec-meta {
    margin-top: 0.5rem;
    font-family: 'DM Mono', monospace;
    font-size: 0.72rem;
    color: #94a3b8;
  }

  /* ─── Track (relative container for spine) ─── */
  .tl-track {
    position: relative;
  }

  /* Gradient vertical spine */
  .tl-spine {
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 1px;
    transform: translateX(-50%);
    pointer-events: none;
    background: linear-gradient(
      to bottom,
      transparent 0%,
      rgba(37, 99, 235, 0.5) 8%,
      rgba(59, 130, 246, 0.4) 50%,
      rgba(8, 145, 178, 0.25) 85%,
      transparent 100%
    );
  }
  :global(.dark) .tl-spine {
    background: linear-gradient(
      to bottom,
      transparent 0%,
      rgba(59, 130, 246, 0.6) 8%,
      rgba(96, 165, 250, 0.4) 50%,
      rgba(6, 182, 212, 0.3) 85%,
      transparent 100%
    );
  }

  /* ─── Row: 3 columns (left | mid | right) ─── */
  .tl-row {
    display: grid;
    grid-template-columns: 1fr 56px 1fr;
    align-items: flex-start;
    margin-bottom: 4rem;
    opacity: 0;
    transform: translateY(28px);
    transition:
      opacity  0.65s ease var(--delay, 0s),
      transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) var(--delay, 0s);
  }
  .tl-row.visible {
    opacity: 1;
    transform: translateY(0);
  }
  .tl-row.faded { opacity: 0.45 !important; }
  .tl-row.faded:hover { opacity: 1 !important; transition: opacity 0.3s; }

  /* ─── Slots ─── */
  .tl-slot {
    padding-top: 4px;
  }
  .tl-slot-left  { padding-right: 28px; display: flex; justify-content: flex-end; }
  .tl-slot-right { padding-left: 28px; }

  /* Date chip (opposite side echo) */
  .tl-date-chip {
    display: inline-flex;
    align-items: center;
    padding: 5px 13px;
    border-radius: 999px;
    font-family: 'DM Mono', monospace;
    font-size: 0.7rem;
    color: #94a3b8;
    background: rgba(255, 255, 255, 0.7);
    border: 1px solid rgba(37, 99, 235, 0.1);
    backdrop-filter: blur(8px);
    white-space: nowrap;
    margin-top: 6px;
  }
  :global(.dark) .tl-date-chip {
    background: rgba(4, 10, 24, 0.6);
    border-color: rgba(59, 130, 246, 0.15);
  }

  /* ─── Center dot column ─── */
  .tl-mid {
    display: flex;
    justify-content: center;
    padding-top: 10px;
    position: relative;
    z-index: 2;
  }

  .tl-dot {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 2px solid #2563eb;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    transition:
      transform 0.3s ease,
      box-shadow 0.3s ease;
    cursor: default;
  }
  :global(.dark) .tl-dot { background: #040a18; }

  .tl-row:hover .tl-dot {
    transform: scale(1.35);
    box-shadow: 0 0 0 6px rgba(37, 99, 235, 0.12);
  }
  :global(.dark) .tl-row:hover .tl-dot {
    box-shadow: 0 0 0 6px rgba(59, 130, 246, 0.18);
  }

  .dot-core {
    display: block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: linear-gradient(135deg, #2563eb, #0891b2);
  }
  .dot-active .dot-core {
    animation: dotPulse 1.8s ease-in-out infinite;
  }
  @keyframes dotPulse {
    0%, 100% { opacity: 1; transform: scale(1);    }
    50%       { opacity: 0.4; transform: scale(0.72); }
  }

  /* Dot accent variants */
  .accent-dot-cyan  { border-color: #0891b2; }
  .accent-dot-muted { border-color: #94a3b8; width: 14px; height: 14px; }
  .accent-dot-muted .dot-core { background: #94a3b8; width: 5px; height: 5px; }

  /* ─── Card ─── */
  .tl-card {
    position: relative;
    padding: 20px 24px;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.82);
    border: 1px solid rgba(37, 99, 235, 0.13);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    box-shadow: 0 2px 12px rgba(37, 99, 235, 0.05);
    overflow: hidden;
    transition:
      border-color 0.3s ease,
      box-shadow   0.3s ease,
      background   0.3s ease;
  }
  :global(.dark) .tl-card {
    background: rgba(7, 14, 33, 0.8);
    border-color: rgba(59, 130, 246, 0.14);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  }

  /* Top accent bar that sweeps in on hover */
  .tl-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    border-radius: 18px 18px 0 0;
    background: linear-gradient(to right, #2563eb, #0891b2);
    transform: scaleX(0);
    transform-origin: left center;
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .tl-row:hover .tl-card::before { transform: scaleX(1); }

  .tl-row:hover .tl-card {
    border-color: rgba(37, 99, 235, 0.28);
    box-shadow: 0 12px 40px rgba(37, 99, 235, 0.1);
  }
  :global(.dark) .tl-row:hover .tl-card {
    border-color: rgba(59, 130, 246, 0.3);
    box-shadow: 0 12px 40px rgba(59, 130, 246, 0.12);
  }

  /* Accent variants */
  .accent-cyan::before {
    background: linear-gradient(to right, #0891b2, #06b6d4);
  }
  .accent-muted::before {
    background: linear-gradient(to right, #94a3b8, #cbd5e1);
  }

  /* ─── Active badge ─── */
  .tl-active-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 3px 10px;
    border-radius: 999px;
    font-family: 'DM Mono', monospace;
    font-size: 0.66rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    color: #0891b2;
    background: rgba(8, 145, 178, 0.09);
    border: 1px solid rgba(8, 145, 178, 0.22);
    margin-bottom: 8px;
  }
  .badge-dot {
    display: block;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #0891b2;
    animation: dotPulse 1.8s ease-in-out infinite;
  }

  /* ─── Card typography ─── */
  .tl-year {
    font-family: 'DM Mono', monospace;
    font-size: 0.7rem;
    color: #94a3b8;
    margin-bottom: 6px;
  }
  .tl-title {
    font-family: 'Syne', sans-serif;
    font-size: 1.02rem;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 4px;
    transition: color 0.5s;
  }
  :global(.dark) .tl-title { color: #f1f5ff; }

  .tl-org {
    font-family: 'DM Mono', monospace;
    font-size: 0.74rem;
    font-weight: 500;
    margin-bottom: 10px;
  }
  .accent-text-blue  { color: #2563eb; }
  .accent-text-cyan  { color: #0891b2; }
  .accent-text-muted { color: #94a3b8; }
  :global(.dark) .accent-text-blue  { color: #60a5fa; }
  :global(.dark) .accent-text-cyan  { color: #22d3ee; }

  .tl-desc {
    font-size: 0.82rem;
    line-height: 1.68;
    color: #475569;
    transition: color 0.5s;
  }
  :global(.dark) .tl-desc { color: #94a3b8; }

  .tl-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 12px;
  }
  .tl-tag {
    padding: 3px 11px;
    border-radius: 999px;
    font-family: 'DM Mono', monospace;
    font-size: 0.68rem;
    transition: background 0.3s, border-color 0.3s;
  }
  .accent-tag-blue {
    color: #2563eb;
    background: rgba(37, 99, 235, 0.07);
    border: 1px solid rgba(37, 99, 235, 0.18);
  }
  .accent-tag-cyan {
    color: #0891b2;
    background: rgba(8, 145, 178, 0.07);
    border: 1px solid rgba(8, 145, 178, 0.2);
  }
  :global(.dark) .accent-tag-blue {
    color: #93c5fd;
    background: rgba(59, 130, 246, 0.1);
    border-color: rgba(59, 130, 246, 0.2);
  }
  :global(.dark) .accent-tag-cyan {
    color: #67e8f9;
    background: rgba(6, 182, 212, 0.1);
    border-color: rgba(6, 182, 212, 0.2);
  }

  /* ─── Mobile: single column ─── */
  @media (max-width: 700px) {
    .tl-spine { left: 20px; }
    .tl-row {
      grid-template-columns: 44px 1fr;
      grid-template-rows: auto;
    }
    .tl-slot-left  { display: none; }
    .tl-mid        { grid-column: 1; grid-row: 1; padding-top: 12px; justify-content: flex-start; }
    .tl-slot-right {
      grid-column: 2; grid-row: 1;
      padding-left: 16px;
      padding-right: 0;
    }
  }
</style>