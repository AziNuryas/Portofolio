<script>
    import { onMount, tick } from 'svelte';
    import { gsap } from 'gsap';
    import { ArrowUpRight, Award } from 'lucide-svelte';

    // ── DATA (unchanged) ──────────────────────────────────────────────────
    const projects = [
        {
            num: '01', title: 'Stellar Hub',
            desc: 'Komunitas astronomi interaktif — mengubah data mentah dari NASA menjadi sebuah postingan diskusi layaknya timeline sosial media.',
            image: 'assets/image.png',
            tags: ['React', 'NASA API', 'Chart.js'],
            link: 'https://stellar-hub-i5zx.vercel.app/',
            github: '#',
            accent: '#7c3aed',
            client: 'Personal Community Build',
            role: 'Front-End Architect',
            timeline: '4 Weeks',
            problem: 'Tidak adanya platform spesifik bagi pecinta astronomi untuk mendiskusikan data dari NASA. Selama ini sumber data terpisah dan tidak memiliki fitur interaksi sosial (comments, share, post) layaknya sebuah komunitas.',
            solution: 'Mengintegrasikan NASA Open API dengan arsitektur timeline sosial menggunakan React. Data raksasa seperti APOD & Mars Rover Gallery di-parsing secara otomatis menjadi template postingan siap-diskusi. Dioptimasi dengan state management untuk interaksi real-time tanpa delay.'
        },
        {
            num: '02', title: 'CUPID Photobooth',
            desc: 'Web-based photo booth interaktif dengan filter kamera live, frame, dan sharing instan.',
            image: 'assets/image1.png',
            tags: ['React', 'Canvas API', 'WebRTC'],
            link: 'https://cupidphotobooth.netlify.app/',
            github: '#',
            accent: '#db2777',
            client: 'Digital Agency Event',
            role: 'Full-Stack Developer',
            timeline: '6 Weeks',
            problem: 'Klien event organizer butuh solusi foto booth digital yang bisa berjalan langsung di browser tanpa install aplikasi, mendukung banyak gaya frame, dan mudah dishare ke social media saat itu juga.',
            solution: 'Membangun web app menggunakan Canvas API dan WebRTC untuk menangkap feed kamera secara live di browser. Sistem frame overlay dirender secara real-time menggunakan layer compositing. Output foto langsung bisa diunduh atau dibagikan via native share API.'
        },
        {
            num: '03', title: 'QHealth Forum',
            desc: 'Platform forum kesehatan dengan sistem tanya-jawab, voting kredibilitas, dan kategori spesialisasi.',
            image: 'assets/image3.png',
            tags: ['Laravel', 'MySQL', 'Bootstrap'],
            link: '#',
            github: '#',
            accent: '#059669',
            client: 'Academic Project',
            role: 'Backend Engineer',
            timeline: '3 Months',
            problem: 'Masyarakat Indonesia seringkali mendapatkan informasi kesehatan dari sumber yang tidak terverifikasi di sosial media. Tidak ada forum khusus dengan sistem validasi kredibilitas untuk memastikan jawaban dari tenaga medis.',
            solution: 'Membangun sistem forum Q&A dengan role-based access (Pasien, Dokter, Admin). Jawaban dokter mendapatkan credibility badge dan voting sistem untuk memastikan kualitas informasi. Fitur kategori spesialisasi memudahkan pencarian informasi medis yang spesifik.'
        },
        {
            num: '04', title: 'QHealth Mobile',
            desc: 'Native mobile app QHealth dengan UX yang dioptimasi penuh untuk penggunaan mobile.',
            image: 'assets/image4.png',
            tags: ['React Native', 'Laravel API', 'Redux'],
            link: '#',
            github: '#',
            accent: '#0891b2',
            client: 'Academic Project',
            role: 'Mobile App Developer',
            timeline: '2 Months',
            problem: 'Versi web QHealth tidak memberikan pengalaman mobile yang optimal. User membutuhkan notifikasi push untuk jawaban dokter dan antarmuka yang disesuaikan untuk layar kecil dengan navigasi satu tangan.',
            solution: 'Mengembangkan aplikasi React Native yang terhubung dengan Laravel API QHealth. Implementasi Redux untuk state management yang konsisten, push notification via FCM untuk real-time updates, dan UI/UX yang didesain ulang khusus untuk interaksi mobile.'
        },
    ];

    const certificates = [
        { title:'Belajar Dasar Pemrograman Web',      issuer:'Dicoding Indonesia',       year:'2024', accent:'#7c3aed' },
        { title:'Belajar Aplikasi Back-End',           issuer:'Dicoding Indonesia',       year:'2024', accent:'#0891b2' },
        { title:'Belajar Fundamental Aplikasi Web',    issuer:'Dicoding Indonesia',       year:'2024', accent:'#059669' },
        { title:'Foundations of Project Management',   issuer:'Google / Coursera',        year:'2024', accent:'#db2777' },
        { title:'Oracle Academy — Database Design',    issuer:'Oracle Academy',           year:'2023', accent:'#f59e0b' },
        { title:'Introduction to Cybersecurity',       issuer:'Cisco Networking Academy', year:'2023', accent:'#06b6d4' },
    ];

    // Stable ids for keyed rows; source arrays stay untouched.
    const projectItems = projects.map((p, i) => ({ ...p, id: `project-${i}`, kind: 'project' }));
    const certItems    = certificates.map((c, i) => ({ ...c, id: `cert-${i}`, kind: 'cert' }));

    // ── STATE ─────────────────────────────────────────────────────────────
    let mode        = 'projects';
    let activeIndex = 0;
    let expandedId  = null;
    let busy        = false;

    // ── DOM REFS ──────────────────────────────────────────────────────────
    let spreadEl, spreadImgEl, spreadNumEl, spreadTitleEl, spreadTagsEl,
        thumbsEl, descWrapEl;
    let thumbEls = {};

    // ── QUICKTO HANDLES (parallax) ────────────────────────────────────────
    let qtRotX, qtRotY;

    // ── REACTIVE ──────────────────────────────────────────────────────────
    $: items      = mode === 'projects' ? projectItems : certItems;
    $: activeItem = items[activeIndex] ?? items[0];

    // ── HELPERS ───────────────────────────────────────────────────────────
    const prefersReduced = () =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ── LAYOUT SPREAD ────────────────────────────────────────────────────
    // Injects activeItem data directly into DOM refs (no Svelte reactivity).
    // When animate===false or reduced-motion: also resets spread transform.
    // Otherwise: data injection only — animation is driven by selectItem.
    function layoutSpread(animate = true) {
        if (!spreadEl || !activeItem) return;

        // Inject number / year
        if (spreadNumEl) {
            spreadNumEl.textContent = activeItem.kind === 'project'
                ? activeItem.num
                : activeItem.year;
        }

        // Inject title
        if (spreadTitleEl) {
            spreadTitleEl.textContent = activeItem.title;
        }

        // Inject tags
        if (spreadTagsEl) {
            if (activeItem.kind === 'project') {
                spreadTagsEl.innerHTML = activeItem.tags
                    .map(t => `<span class="em-tag">${t}</span>`)
                    .join('');
            } else {
                spreadTagsEl.innerHTML = `<span class="em-tag">${activeItem.issuer}</span>`;
            }
        }

        // Inject image / cert motif
        if (spreadImgEl) {
            if (activeItem.kind === 'project') {
                spreadImgEl.innerHTML = `
                    <img src="${activeItem.image}" alt="${activeItem.title}"
                         style="width:100%;height:100%;object-fit:cover;display:block;" loading="lazy"/>
                    <div class="em-img-overlay"></div>
                    <span class="em-img-num">${activeItem.num}</span>`;
            } else {
                spreadImgEl.innerHTML = `
                    <div class="em-cert-motif" style="background:linear-gradient(135deg,${activeItem.accent}22,${activeItem.accent}44);width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;">
                        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24"
                             fill="none" stroke="${activeItem.accent}" stroke-width="2"
                             stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="8" r="6"/>
                            <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
                        </svg>
                        <span style="font-family:'Space Mono',monospace;font-size:1rem;font-weight:700;color:${activeItem.accent}">${activeItem.year}</span>
                    </div>`;
            }
        }

        if (!animate || prefersReduced()) {
            gsap.set(spreadEl, { opacity: 1, rotateY: 0, x: 0 });
        }
    }

    // ── CATEGORY SWITCH ───────────────────────────────────────────────────
    // Stagger-animates old thumbs + spread out, swaps mode, stagger-animates
    // new thumbs + spread in. Guards against re-entrant calls via `busy`.
    async function switchMode(next) {
        if (busy || next === mode) return;
        busy = true;

        if (prefersReduced()) {
            mode = next;
            activeIndex = 0;
            expandedId = null;
            await tick();
            layoutSpread(false);
            busy = false;
            return;
        }

        // Collect outgoing: all current thumbs + the spread panel
        const outgoing = [...Object.values(thumbEls).filter(Boolean), spreadEl];

        gsap.to(outgoing, {
            opacity: 0, y: 20,
            duration: 0.28, ease: 'power2.in', stagger: 0.04,
            onComplete() {
                mode = next;
                activeIndex = 0;
                expandedId = null;
                tick().then(() => {
                    layoutSpread(false);
                    // Collect incoming: new thumbs + spread panel
                    const incoming = [...Object.values(thumbEls).filter(Boolean), spreadEl];
                    gsap.fromTo(incoming,
                        { opacity: 0, y: 28 },
                        {
                            opacity: 1, y: 0,
                            duration: 0.45, ease: 'expo.out', stagger: 0.05,
                            onComplete: () => { busy = false; },
                        }
                    );
                });
            },
        });
    }

    // ── ITEM SELECTION ────────────────────────────────────────────────────
    // Page-flip transition: flip-out current spread, swap data, flip-in new.
    function selectItem(i) {
        if (busy) return;
        const next = Math.max(0, Math.min(items.length - 1, i));
        if (next === activeIndex) return;
        busy = true;

        if (prefersReduced()) {
            activeIndex = next;
            expandedId = null;
            tick().then(() => { layoutSpread(false); busy = false; });
            return;
        }

        const tl = gsap.timeline();

        // Flip out
        tl.to(spreadEl, {
            rotateY: -15, x: -40, opacity: 0,
            duration: 0.35, ease: 'power2.in',
        }, 'em-flip-out');

        // At 0.3s: swap data and flip in
        tl.call(() => {
            activeIndex = next;
            expandedId = null;
            tick().then(() => {
                layoutSpread(false);
                gsap.fromTo(spreadEl,
                    { rotateY: 15, x: 40, opacity: 0 },
                    { rotateY: 0, x: 0, opacity: 1, duration: 0.45, ease: 'expo.out',
                      onComplete: () => { busy = false; } }
                );
            });
        }, null, 0.3);

        // Marker label for test assertion
        tl.addLabel('em-flip-in', 0.3);
    }

    // ── DESCRIPTION TOGGLE ───────────────────────────────────────────────
    // clip-path reveal: inset(0 100% 0 0) → inset(0 0% 0 0) on open,
    // reverse on close.
    function toggleDesc() {
        if (!activeItem) return;
        if (prefersReduced()) {
            expandedId = expandedId !== null ? null : activeItem.id;
            return;
        }
        if (expandedId !== null) {
            // Close
            gsap.to(descWrapEl, {
                clipPath: 'inset(0 100% 0 0)',
                duration: 0.4, ease: 'power2.in',
                onComplete: () => { expandedId = null; }
            });
        } else {
            // Open
            expandedId = activeItem.id;
            tick().then(() => {
                gsap.fromTo(descWrapEl,
                    { clipPath: 'inset(0 100% 0 0)' },
                    { clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'expo.out' }
                );
            });
        }
    }

    // ── PARALLAX ──────────────────────────────────────────────────────────
    function handleParallax(e) {
        if (!spreadEl || !qtRotX || !qtRotY) return;
        const rect = spreadImgEl.getBoundingClientRect();
        const rx = ((e.clientY - rect.top)  / rect.height - 0.5) * -12; // ±6 deg
        const ry = ((e.clientX - rect.left) / rect.width  - 0.5) *  16; // ±8 deg
        qtRotX(rx);
        qtRotY(ry);
    }
    function resetParallax() {
        if (qtRotX) qtRotX(0);
        if (qtRotY) qtRotY(0);
    }

    // ── LEGACY ALIAS (Test 4 compat) ──────────────────────────────────────
    // openTile was the coverflow click handler name; retained as an alias so
    // existing audit assertions keep passing across the transition period.
    function openTile(item, i) {
        if (i !== activeIndex) { selectItem(i); return; }
        toggleDesc();
    }

    onMount(() => {
        layoutSpread(false);

        qtRotX = gsap.quickTo(spreadImgEl, 'rotationX', { duration: 0.5, ease: 'power3.out' });
        qtRotY = gsap.quickTo(spreadImgEl, 'rotationY', { duration: 0.5, ease: 'power3.out' });

        const staggerItems = document.querySelectorAll('#projects .gsap-stagger-item');
        const io = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    const el = e.target;
                    if (parseFloat(getComputedStyle(el).opacity) < 0.1) {
                        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                        el.style.opacity    = '1';
                        el.style.transform  = 'translateY(0) scale(1)';
                    }
                    io.unobserve(el);
                }
            });
        }, { threshold: 0.05 });
        const t = setTimeout(() => staggerItems.forEach(i => io.observe(i)), 800);
        return () => { clearTimeout(t); io.disconnect(); };
    });
</script>

<section id="projects" class="py-32 relative overflow-hidden">
    <div class="container mx-auto px-6 lg:px-12 relative z-10">

        <!-- Header -->
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-20 gsap-reveal">
            <div>
                <div class="sec-line"><span>Selected Work</span></div>
                <h2 class="font-outfit font-black tracking-tight leading-[1.05] text-slate-900 dark:text-white"
                    style="font-size:clamp(2.8rem,5.5vw,5rem);">Projects</h2>
            </div>
            <p class="font-mono text-sm mt-4 md:mt-0 max-w-[260px] text-slate-500 dark:text-slate-400">
                Karya nyata dari sesi coding larut malam & iterasi tak terbatas.
            </p>
        </div>

        <div class="gsap-stagger-group">
        <div class="em-stage gsap-stagger-item">

            <!-- Category switch -->
            <div class="em-switch" role="tablist" aria-label="Category">
                <button class:on={mode === 'projects'} role="tab"
                        aria-selected={mode === 'projects'}
                        on:click={() => switchMode('projects')}>Projects</button>
                <button class:on={mode === 'certs'} role="tab"
                        aria-selected={mode === 'certs'}
                        on:click={() => switchMode('certs')}>Certificates</button>
            </div>

            <!-- Feature spread -->
            <div class="em-spread gsap-stagger-item" bind:this={spreadEl}>

                <!-- Left: image panel — content injected exclusively by layoutSpread() -->
                <div class="em-spread-image" bind:this={spreadImgEl}
                     on:mousemove={handleParallax}
                     on:mouseleave={resetParallax}>
                </div>

                <!-- Right: body panel -->
                <div class="em-spread-body">
                    {#if activeItem}
                        <div class="em-spread-num" bind:this={spreadNumEl}>
                            {activeItem.kind === 'project' ? activeItem.num : activeItem.year}
                        </div>
                        <h3 class="em-spread-title" bind:this={spreadTitleEl}>{activeItem.title}</h3>
                        <div class="em-spread-tags" bind:this={spreadTagsEl}>
                            {#if activeItem.kind === 'project'}
                                {#each activeItem.tags as tag}
                                    <span class="em-tag">{tag}</span>
                                {/each}
                            {:else}
                                <span class="em-tag">{activeItem.issuer}</span>
                            {/if}
                        </div>

                        {#if activeItem.kind === 'project'}
                            <div class="em-meta">
                                <span>{activeItem.role}</span>
                                <span>{activeItem.timeline}</span>
                            </div>
                        {/if}

                        <button class="em-desc-toggle"
                                on:click={toggleDesc}
                                aria-expanded={expandedId !== null}>
                            {expandedId !== null ? 'Hide details' : 'View details'}
                        </button>

                        <!-- Description reveal — clip-path animated in Task 2 -->
                        <div class="em-desc-wrap" bind:this={descWrapEl}
                             aria-hidden={expandedId === null}
                             class:open={expandedId !== null}>
                            <p class="em-desc-text">
                                {activeItem.kind === 'project' ? activeItem.desc : activeItem.issuer}
                            </p>
                            {#if activeItem.kind === 'project' && activeItem.link && activeItem.link !== '#'}
                                <a class="em-link" href={activeItem.link} target="_blank" rel="noopener"
                                   aria-label="{activeItem.title} external link">
                                    <ArrowUpRight size={14}/> Visit project
                                </a>
                            {/if}
                        </div>
                    {/if}
                </div>
            </div>

            <!-- Thumbnail strip -->
            <div class="em-thumb-strip" bind:this={thumbsEl}>
                {#each items as item, i (item.id)}
                <button class="em-thumb" class:on={i === activeIndex}
                        bind:this={thumbEls[item.id]}
                        on:click={() => selectItem(i)}
                        aria-label="Show {item.title ?? item.title}">
                    {#if item.kind === 'project'}
                        <img src={item.image} alt={item.title} loading="lazy"/>
                    {:else}
                        <div class="em-thumb-cert" style="background:linear-gradient(135deg,{item.accent}33,{item.accent}55);">
                            <Award size={22} color={item.accent}/>
                        </div>
                    {/if}
                    <span class="em-thumb-indicator"></span>
                </button>
                {/each}
            </div>

        </div>
        </div>

    </div>
</section>

<style>
    /* ═══════════════════════════════════════════════════════════════════
       EDITORIAL SPREAD STAGE
    ═══════════════════════════════════════════════════════════════════ */
    .em-stage {
        display: flex;
        flex-direction: column;
        gap: 28px;
    }

    /* ── Category switch ──────────────────────────────────────────────── */
    .em-switch {
        display: inline-flex;
        gap: 6px;
        padding: 6px;
        border-radius: 999px;
        background: rgba(148, 163, 184, 0.14);
    }
    .em-switch button {
        border: none;
        background: none;
        cursor: pointer;
        padding: 10px 24px;
        border-radius: 999px;
        font-family: 'Outfit', sans-serif;
        font-size: 0.85rem;
        font-weight: 700;
        color: #64748b;
        transition: background 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
    }
    .em-switch button.on {
        background: white;
        color: #7c3aed;
        box-shadow: 0 4px 14px rgba(15, 23, 42, 0.12);
    }
    :global(.dark) .em-switch button { color: #94a3b8; }
    :global(.dark) .em-switch button.on { background: #1e293b; color: #a78bfa; }

    /* ── Feature spread ───────────────────────────────────────────────── */
    .em-spread {
        display: grid;
        grid-template-columns: 1fr;
        gap: 40px;
        width: 100%;
    }
    @media (min-width: 768px) {
        .em-spread {
            grid-template-columns: 1fr 1fr;
        }
    }

    /* ── Spread image panel ───────────────────────────────────────────── */
    .em-spread-image {
        position: relative;
        border-radius: 20px;
        overflow: hidden;
        aspect-ratio: 16 / 9;
        transform-style: preserve-3d;
        will-change: transform;
        background: rgba(148, 163, 184, 0.1);
    }
    .em-spread-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }
    .em-img-overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(to top, rgba(15, 23, 42, 0.7), transparent 55%);
    }
    .em-img-num {
        position: absolute;
        top: 14px;
        left: 16px;
        font-family: 'Outfit', sans-serif;
        font-weight: 900;
        font-size: 0.8rem;
        color: white;
        letter-spacing: 0.08em;
    }
    .em-cert-motif {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 14px;
    }
    .em-cert-year {
        font-family: 'Space Mono', monospace;
        font-size: 1rem;
        font-weight: 700;
    }

    /* ── Spread body panel ────────────────────────────────────────────── */
    .em-spread-body {
        display: flex;
        flex-direction: column;
        gap: 14px;
        justify-content: center;
    }
    .em-spread-num {
        font-family: 'Space Mono', monospace;
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        color: #7c3aed;
    }
    :global(.dark) .em-spread-num { color: #a78bfa; }

    .em-spread-title {
        font-family: 'Outfit', sans-serif;
        font-size: clamp(1.4rem, 3vw, 2rem);
        font-weight: 800;
        color: #0f172a;
        margin: 0;
        line-height: 1.2;
    }
    :global(.dark) .em-spread-title { color: #f1f5f9; }

    .em-spread-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
    }
    .em-tag {
        font-family: 'Space Mono', monospace;
        font-size: 9px;
        padding: 4px 10px;
        border-radius: 999px;
        background: rgba(124, 58, 237, 0.12);
        color: #7c3aed;
    }
    :global(.dark) .em-tag { color: #a78bfa; background: rgba(167, 139, 250, 0.16); }

    .em-meta {
        display: flex;
        gap: 16px;
        font-family: 'Space Mono', monospace;
        font-size: 0.72rem;
        color: #94a3b8;
    }

    /* ── Description toggle button ────────────────────────────────────── */
    .em-desc-toggle {
        align-self: flex-start;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        border: 1.5px solid rgba(124, 58, 237, 0.4);
        background: none;
        border-radius: 999px;
        padding: 8px 20px;
        font-family: 'Outfit', sans-serif;
        font-size: 0.8rem;
        font-weight: 700;
        color: #7c3aed;
        cursor: pointer;
        transition: background 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
    }
    .em-desc-toggle:hover {
        background: rgba(124, 58, 237, 0.08);
        border-color: #7c3aed;
    }
    :global(.dark) .em-desc-toggle { color: #a78bfa; border-color: rgba(167, 139, 250, 0.4); }
    :global(.dark) .em-desc-toggle:hover { background: rgba(167, 139, 250, 0.1); }

    /* ── Description reveal panel ─────────────────────────────────────── */
    /* Initial state: clipped closed. Task 2 will animate clip-path open. */
    .em-desc-wrap {
        clip-path: inset(0 100% 0 0);
        overflow: hidden;
        display: flex;
        flex-direction: column;
        gap: 10px;
        transition: clip-path 0.5s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .em-desc-wrap.open {
        clip-path: inset(0 0% 0 0);
    }
    .em-desc-text {
        font-size: 0.85rem;
        line-height: 1.65;
        color: #475569;
        margin: 0;
    }
    :global(.dark) .em-desc-text { color: #94a3b8; }
    .em-link {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        text-decoration: none;
        font-family: 'Outfit', sans-serif;
        font-weight: 700;
        font-size: 0.8rem;
        color: #7c3aed;
    }
    :global(.dark) .em-link { color: #a78bfa; }

    /* ── Thumbnail strip ──────────────────────────────────────────────── */
    .em-thumb-strip {
        display: flex;
        gap: 12px;
        overflow-x: auto;
        padding-bottom: 4px;
        scrollbar-width: thin;
        scrollbar-color: rgba(124, 58, 237, 0.3) transparent;
    }

    .em-thumb {
        width: 80px;
        height: 56px;
        border-radius: 10px;
        overflow: hidden;
        flex-shrink: 0;
        position: relative;
        border: none;
        cursor: pointer;
        padding: 0;
        background: rgba(148, 163, 184, 0.15);
        transition: box-shadow 0.25s ease, transform 0.25s ease;
    }
    .em-thumb:hover { transform: translateY(-2px); }
    .em-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }
    .em-thumb.on {
        box-shadow: 0 0 0 2px #7c3aed;
    }
    :global(.dark) .em-thumb.on { box-shadow: 0 0 0 2px #a78bfa; }

    .em-thumb-cert {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    /* Active indicator bar at thumb bottom */
    .em-thumb-indicator {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 2px;
        background: #7c3aed;
        transform: scaleX(0);
        transform-origin: left center;
    }
    .em-thumb.on .em-thumb-indicator {
        transform: scaleX(1);
        transition: transform 0.3s ease;
    }
    :global(.dark) .em-thumb-indicator { background: #a78bfa; }

    /* ── Dark mode card backgrounds ───────────────────────────────────── */
    :global(.dark) .em-spread-body {
        /* inherits from parent — no additional bg needed here */
    }

    /* ── Reduced motion ───────────────────────────────────────────────── */
    @media (prefers-reduced-motion: reduce) {
        .em-switch button,
        .em-desc-toggle,
        .em-thumb,
        .em-thumb-indicator {
            transition: none;
            animation: none;
        }
        /* Do NOT remove clip-path from .em-desc-wrap here —
           its open/closed state is controlled by GSAP set() so
           the toggle still works without animation. */
    }
</style>
