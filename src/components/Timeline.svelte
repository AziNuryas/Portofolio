<script>
  import { onMount } from 'svelte';

  // Fallback IntersectionObserver — ensures cards become visible even if
  // GSAP ScrollTrigger misses them (e.g. when component hydrates late via client:visible)
  onMount(() => {
    const cards = document.querySelectorAll('.tl-card');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.style.opacity = '1';
            e.target.style.transform = 'translateY(0)';
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
    );

    cards.forEach(card => io.observe(card));

    return () => io.disconnect();
  });

  const columns = [
    { group: 'education',  label: 'Pendidikan' },
    { group: 'experience', label: 'Pengalaman' },
  ];

  const entries = [
    // ── Pendidikan (kiri) ──────────────────────────────────────────────
    {
      group:   'education',
      year:    '2023 — Present',
      title:   'D4 Teknik Informatika (RPL)',
      org:     'Politeknik Negeri Indramayu',
      desc:    'Semester 8 (semester akhir). Fokus Rekayasa Perangkat Lunak, Algorithms, System Design, dan pengembangan aplikasi berbasis web & mobile.',
      tags:    ['RPL', 'Algorithms', 'System Design'],
      active:  false,
      accent:  'cyan',            // 'blue' | 'cyan' | 'muted'
    },
    {
      group:   'education',
      year:    '2019 — 2023',
      title:   'SMA Negeri 01 Salem',
      org:     'IPS Concentration',
      desc:    'Latar belakang jurusan IPS yang bertransformasi menjadi Software Engineer melalui kemandirian eksplorasi teknologi dan coding.',
      tags:    ['Self-Taught', 'Eksplorasi Mandiri'],
      active:  false,
      accent:  'muted',
    },
    {
      group:   'education',
      year:    '2016 — 2019',
      title:   'SMPN 01 Salem',
      org:     'Sekolah Menengah Pertama',
      desc:    'Jenjang Sekolah Menengah Pertama sebelum melanjutkan ke SMA Negeri 01 Salem.',
      tags:    [],
      active:  false,
      accent:  'muted',
    },
    // ── Pengalaman (kanan) ─────────────────────────────────────────────
    {
      group:   'experience',
      year:    '2026 · Selesai',
      title:   'Full-Stack Developer',
      org:     'CV. Net Media Komunika · Internship',
      desc:    'Pengembangan web enterprise dan mobile app cross-platform. Fokus pada performa, skalabilitas, dan user experience yang optimal dengan Laravel dan React Native. Internship telah selesai pada semester 7.',
      tags:    ['Laravel', 'React Native', 'MySQL', 'REST API'],
      active:  false,
      accent:  'blue',
    },
    {
      group:   'experience',
      year:    '2024',
      title:   'FORMADIKSI',
      org:     'Politeknik Negeri Indramayu',
      desc:    'Pengalaman organisasi kampus pada tahun 2024 (semester 4).',
      tags:    ['Organisasi'],
      active:  false,
      accent:  'blue',
    },
    {
      group:   'experience',
      year:    '2024',
      title:   'POPI',
      org:     'Persatuan Olahraga Politeknik Negeri Indramayu',
      desc:    'Pengalaman organisasi pada tahun 2024 (semester 4).',
      tags:    ['Organisasi', 'Olahraga'],
      active:  false,
      accent:  'cyan',
    },
    {
      group:   'experience',
      year:    'Apr — Jun 2023',
      title:   'Kurir Paket',
      org:     'Pengiriman Paket',
      desc:    'Bekerja sebagai kurir paket pada April–Juni 2023.',
      tags:    [],
      active:  false,
      accent:  'muted',
    },
  ];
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
      <p class="sec-meta">2016 — Present</p>
    </div>

    <!-- Two columns: Pendidikan (left) | Pengalaman (right) -->
    <div class="tl-cols gsap-stagger-group">
      {#each columns as col}
        <div class="tl-col">
          <h3 class="tl-col-title"><span class="tl-col-bar" aria-hidden="true"></span>{col.label}</h3>
          <div class="tl-col-list">
            {#each entries.filter(e => e.group === col.group) as entry, i}
              <article
                class="tl-card accent-{entry.accent} gsap-stagger-item"
                style="--delay: {i * 0.1}s"
              >
                {#if entry.active}
                  <div class="tl-active-badge">
                    <span class="badge-dot" aria-hidden="true"></span>
                    ACTIVE
                  </div>
                {/if}
                <p class="tl-year">{entry.year}</p>
                <h4 class="tl-title">{entry.title}</h4>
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
              </article>
            {/each}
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
  @media (max-width: 640px) {
    .tl-section { padding: 4.5rem 1.15rem; }
    .tl-header { margin-bottom: 2.5rem; }
  }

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
    max-width: 1040px;
    margin: 0 auto;
    position: relative;
    z-index: 1;
  }

  /* ─── Header ─── */
  .tl-header {
    text-align: center;
    margin-bottom: 3.5rem;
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
    font-family: 'Space Mono', monospace;
    font-size: 0.68rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #3b82f6;
  }
  :global(.dark) .eyebrow-text { color: #60a5fa; }

  .sec-title {
    font-family: 'Outfit', sans-serif;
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
    font-family: 'Space Mono', monospace;
    font-size: 0.72rem;
    color: #94a3b8;
  }

  /* ─── Two columns: Pendidikan | Pengalaman ─── */
  .tl-cols {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2.5rem;
    align-items: start;
  }

  .tl-col-title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: 'Outfit', sans-serif;
    font-size: 1.15rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    color: #0f172a;
    margin-bottom: 1.4rem;
    transition: color 0.5s;
  }
  :global(.dark) .tl-col-title { color: #f1f5ff; }

  .tl-col-bar {
    display: block;
    width: 26px;
    height: 3px;
    border-radius: 2px;
    background: linear-gradient(to right, #2563eb, #0891b2);
    flex-shrink: 0;
  }

  /* Vertical rail per column, cards sit to its right with a dot */
  .tl-col-list {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 1.15rem;
    padding-left: 1.5rem;
  }
  .tl-col-list::before {
    content: '';
    position: absolute;
    left: 5px;
    top: 8px;
    bottom: 8px;
    width: 1px;
    background: linear-gradient(
      to bottom,
      rgba(37, 99, 235, 0.45),
      rgba(8, 145, 178, 0.25),
      transparent
    );
  }
  :global(.dark) .tl-col-list::before {
    background: linear-gradient(
      to bottom,
      rgba(59, 130, 246, 0.55),
      rgba(6, 182, 212, 0.3),
      transparent
    );
  }

  /* ─── Card ─── */
  .tl-card {
    position: relative;
    padding: 20px 24px;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.82);
    border: 1px solid rgba(37, 99, 235, 0.13);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    box-shadow: 0 2px 12px rgba(37, 99, 235, 0.05);
    overflow: hidden;
    transition:
      border-color 0.3s ease,
      box-shadow   0.3s ease,
      background   0.3s ease,
      transform    0.3s ease;
  }
  :global(.dark) .tl-card {
    background: rgba(7, 14, 33, 0.8);
    border-color: rgba(59, 130, 246, 0.14);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  }
  @media (max-width: 860px) {
    .tl-card {
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }
    :global(.dark) .tl-card { background: rgba(7, 14, 33, 0.92); }
  }

  /* Rail dot */
  .tl-card::after {
    content: '';
    position: absolute;
    left: -1.5rem;
    top: 26px;
    width: 11px;
    height: 11px;
    margin-left: -1px;
    border-radius: 50%;
    border: 2px solid #2563eb;
    background: #ffffff;
  }
  :global(.dark) .tl-card::after { background: #040a18; }
  .accent-cyan::after  { border-color: #0891b2; }
  .accent-muted::after { border-color: #94a3b8; width: 9px; height: 9px; top: 27px; }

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
  .tl-card:hover::before { transform: scaleX(1); }

  .tl-card:hover {
    border-color: rgba(37, 99, 235, 0.28);
    box-shadow: 0 12px 40px rgba(37, 99, 235, 0.1);
    transform: translateY(-2px);
  }
  :global(.dark) .tl-card:hover {
    border-color: rgba(59, 130, 246, 0.3);
    box-shadow: 0 12px 40px rgba(59, 130, 246, 0.12);
  }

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
    font-family: 'Space Mono', monospace;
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
  @keyframes dotPulse {
    0%, 100% { opacity: 1; transform: scale(1);    }
    50%       { opacity: 0.4; transform: scale(0.72); }
  }

  /* ─── Card typography ─── */
  .tl-year {
    font-family: 'Space Mono', monospace;
    font-size: 0.7rem;
    color: #94a3b8;
    margin-bottom: 6px;
  }
  .tl-title {
    font-family: 'Outfit', sans-serif;
    font-size: 1.02rem;
    font-weight: 700;
    color: #0f172a;
    margin-bottom: 4px;
    transition: color 0.5s;
  }
  :global(.dark) .tl-title { color: #f1f5ff; }

  .tl-org {
    font-family: 'Space Mono', monospace;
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
    font-family: 'Space Mono', monospace;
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
  .accent-tag-muted {
    color: #64748b;
    background: rgba(148, 163, 184, 0.08);
    border: 1px solid rgba(148, 163, 184, 0.2);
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

  /* ─── Mobile: columns stack (Pendidikan first, then Pengalaman) ─── */
  @media (max-width: 700px) {
    .tl-cols { grid-template-columns: 1fr; gap: 3rem; }
  }

  @media (prefers-reduced-motion: reduce) {
    .tl-card,
    .tl-card::before,
    .badge-dot {
      transition: none;
      animation: none;
    }
  }
</style>
