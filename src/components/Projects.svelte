<script>
    import { onMount, tick } from 'svelte';
    import { gsap } from 'gsap';
    import { ArrowUpRight, Award } from 'lucide-svelte';

    // ── DATA (unchanged) ──────────────────────────────────────────────────
    const projects = [
        {
            num: '01', title: 'Stellar Hub',
            desc: 'Komunitas astronomi interaktif — mengubah data mentah dari NASA menjadi sebuah postingan diskusi layaknya timeline sosial media.',
            image: 'assets/project-01.jpg',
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
            image: 'assets/project-02.jpg',
            tags: ['React', 'Canvas API', 'WebRTC'],
            link: 'https://cupidphotobooth.netlify.app/',
            github: '#',
            accent: '#db2777',
            client: 'Digital Agency Event',
            role: 'Full-Stack Developer',
            timeline: '6 Weeks',
            problem: 'Banyak event organizer masih bergantung pada software photobooth desktop yang kaku dan lambat. Klien membutuhkan solusi 100% web-based yang bisa menempel logo/frame secara real-time dari kamera HP/webcam.',
            solution: 'Membangun SPA menggunakan React DOM dan Canvas API. Memanfaatkan WebRTC untuk live video streaming di browser dengan latensi rendah, serta algoritma custom untuk menggabungkan frame overlay dengan snapshot dalam hitungan milidetik.'
        },
        {
            num: '03', title: 'QHealth Forum',
            desc: 'Platform forum diskusi kesehatan: tanya-jawab, voting, dan kategori spesialisasi.',
            image: 'assets/project-03.jpg',
            tags: ['Laravel', 'MySQL', 'Bootstrap'],
            link: '#',
            github: '#',
            accent: '#059669',
            client: 'Medical Startup Hub',
            role: 'Backend Engineer',
            timeline: '3 Months',
            problem: 'Pasien sulit mendapatkan verifikasi opini kedua dari dokter karena forum publik dicampur dengan informasi hoaks dan tanpa ada sistem voting kredibilitas.',
            solution: 'Mengembangkan arsitektur Backend monolithic Laravel dengan database relasional MySQL yang solid. Sistem ACL (Access Control List) custom membedakan User awam dan Dokter *verified*, serta mengimplementasi sistem upvote/downvote ala Reddit untuk validasi keakuratan medis.'
        },
        {
            num: '04', title: 'QHealth Mobile',
            desc: 'Versi mobile QHealth dengan UX dioptimasi penuh untuk native mobile experience.',
            image: 'assets/project-04.jpg',
            tags: ['React Native', 'Laravel API', 'Redux'],
            link: '#',
            github: '#',
            accent: '#0891b2',
            client: 'Medical Startup Hub',
            role: 'Mobile App Developer',
            timeline: '2 Months',
            problem: 'User base membutuhkan interaksi lebih cepat di platform mobile ketimbang PWA atau browser mobile biasa, terutama untuk push-notification jadwal tele-konsultasi.',
            solution: 'Memporting inti logika QHealth menjadi Native App lewat React Native. Memanfaatkan Redux Toolkit untuk state management offline sementara dan REST API Laravel untuk sinkronisasi async.'
        },
        {
            num: '05', title: 'Scolify',
            desc: 'Sistem manajemen sekolah untuk SMP dan SMK berbasis Laravel dan MySQL.',
            image: 'assets/scolify.svg',
            tags: ['Laravel', 'MySQL'],
            link: '#',
            github: '#',
            accent: '#2563eb',
            client: 'SMP & SMK',
            role: 'Full-Stack Developer',
            timeline: '2026',
            problem: 'Pengelolaan sekolah untuk SMP dan SMK memerlukan sistem yang terpusat dan terstruktur untuk mengelola data dan administrasi sekolah.',
            solution: 'Membangun Scolify sebagai sistem manajemen sekolah menggunakan Laravel untuk logika aplikasi dan MySQL sebagai database relasional.'
        },
        {
            num: '06', title: 'Dead Stock Intelligence',
            desc: 'Sistem pendukung keputusan inventaris berbasis web yang mengidentifikasi produk berisiko dead stock dengan Machine Learning dan memberikan rekomendasi tindakan melalui Expert System.',
            image: 'assets/deadstock.svg',
            tags: ['Machine Learning', 'Expert System', 'Web Dashboard'],
            link: '#',
            github: '#',
            accent: '#dc2626',
            client: 'Kandidat Skripsi — Semester Akhir',
            role: 'Full-Stack Developer',
            timeline: 'Semester Akhir (Skripsi)',
            problem: 'Pemilik toko dan bisnis retail sering menumpuk produk yang lama tidak terjual, sehingga modal tertahan dalam stok yang tidak produktif.',
            solution: 'Machine Learning mengklasifikasikan kondisi stok (Fast Moving, Normal, Slow Moving, Dead Stock) dari data penjualan dan inventaris, lalu Expert System berbasis aturan bisnis memberikan rekomendasi tindakan seperti menghentikan restock sementara atau mempertimbangkan diskon.'
        },
    ];

    const certificates = [
        { title:'Magang Web Developer Intern',         issuer:'CV Netmedia Komunika',     year:'2026', accent:'#e11d48', number:'SU/NETD/26/IX/04', period:'19 Jan – 30 Jun 2026' },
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

    // Two empty placeholder slots so the cert strip always shows at least 2 thumbs
    const certPlaceholders = [
        { id: 'cert-ph-0', kind: 'cert-placeholder', title: '—', num: '+', issuer: '', year: '', accent: '#94a3b8' },
        { id: 'cert-ph-1', kind: 'cert-placeholder', title: '—', num: '+', issuer: '', year: '', accent: '#94a3b8' },
    ];

    // ── STATE ─────────────────────────────────────────────────────────────
    let mode        = 'projects';
    let activeIndex = 0;
    let expandedId  = null;
    let busy        = false;
    // Latest click intent queued while an animation is running (latest wins)
    let pendingIndex = null;
    let pendingMode  = null;

    // ── DOM REFS ──────────────────────────────────────────────────────────
    let spreadEl, spreadImgEl, spreadNumEl, spreadTitleEl, spreadTagsEl,
        thumbsEl, descWrapEl;
    let thumbEls = {};

    // ── QUICKTO HANDLES (parallax) ────────────────────────────────────────
    let qtRotX, qtRotY;

    // ── REACTIVE ──────────────────────────────────────────────────────────
    $: items      = mode === 'projects' ? projectItems : [...certItems, ...certPlaceholders];
    $: activeItem = items[activeIndex] ?? items[0];

    // ── HELPERS ───────────────────────────────────────────────────────────
    const prefersReduced = () =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ── LAYOUT SPREAD ────────────────────────────────────────────────────
    // Only the image panel is written imperatively: it has no
    // Svelte-rendered children, so it is safe to manage directly.
    // The body panel (number/title/tags/desc) is rendered by Svelte
    // reactivity from activeItem — writing textContent/innerHTML into those
    // Svelte-owned nodes destroys Svelte's anchors and crashes the next
    // update that needs to create a node (e.g. a project with more tags
    // than the previous one: "Cannot read properties of null (reading
    // 'insertBefore')", after which the component freezes).
    // When animate===false or reduced-motion: also resets spread transform.
    // Otherwise: data injection only — animation is driven by selectItem.
    async function layoutSpread(animate = true) {
        if (!spreadEl || !activeItem) return;

        // Inject image / cert motif
        if (spreadImgEl) {
            if (activeItem.kind === 'project') {
                const existingImg = spreadImgEl.querySelector('img');
                const existingNum = spreadImgEl.querySelector('.em-img-num');
                if (existingImg && existingNum) {
                    // Reuse the same <img> node: switching projects only swaps the
                    // (preloaded) source instead of re-creating and re-decoding it.
                    existingImg.src = activeItem.image;
                    existingImg.alt = activeItem.title;
                    existingNum.textContent = activeItem.num;
                } else {
                    spreadImgEl.innerHTML = `
                        <img src="${activeItem.image}" alt="${activeItem.title}"
                             style="width:100%;height:100%;object-fit:cover;display:block;" loading="lazy" decoding="async"/>
                        <div class="em-img-overlay"></div>
                        <span class="em-img-num">${activeItem.num}</span>`;
                }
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

        // For projects, only resolve once the (possibly swapped) image has
        // actually loaded, so the title/tags can never describe a different
        // project than the picture on screen. The timeout guards failures.
        const spreadImg = spreadImgEl?.querySelector('img');
        if (spreadImg && !(spreadImg.complete && spreadImg.naturalWidth > 0)) {
            await new Promise((resolve) => {
                const done = () => resolve();
                spreadImg.addEventListener('load', done, { once: true });
                spreadImg.addEventListener('error', done, { once: true });
                setTimeout(done, 600);
            });
        }

        if (!animate || prefersReduced()) {
            gsap.set(spreadEl, { opacity: 1, rotateY: 0, x: 0, transformPerspective: 1200 });
        }
    }

    // ── PENDING INTENT (latest click wins) ───────────────────────────────
    // Clicks arriving mid-animation used to be dropped by the busy guard, so
    // the spread settled on an earlier project than the last one clicked.
    // Queue only the latest intent and run it when the transition finishes.
    function flushPending() {
        if (busy) return;
        if (pendingMode && pendingMode !== mode) {
            const m = pendingMode;
            pendingMode = null;
            pendingIndex = null;
            switchMode(m);
            return;
        }
        pendingMode = null;
        if (pendingIndex !== null && pendingIndex !== activeIndex) {
            const i = pendingIndex;
            pendingIndex = null;
            selectItem(i);
            return;
        }
        pendingIndex = null;
    }
    function finishBusy() {
        busy = false;
        flushPending();
    }

    // ── CATEGORY SWITCH ───────────────────────────────────────────────────
    // Stagger-animates old thumbs + spread out, swaps mode, stagger-animates
    // new thumbs + spread in. Guards against re-entrant calls via `busy`.
    async function switchMode(next) {
        if (busy) { pendingMode = next; return; }
        if (next === mode) return;
        busy = true;

        if (prefersReduced()) {
            mode = next;
            activeIndex = 0;
            expandedId = null;
            await tick();
            await layoutSpread(false);
            finishBusy();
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
                tick().then(() => layoutSpread(false)).then(() => {
                    // Collect incoming: new thumbs + spread panel
                    const incoming = [...Object.values(thumbEls).filter(Boolean), spreadEl];
                    gsap.fromTo(incoming,
                        { opacity: 0, y: 28 },
                        {
                            opacity: 1, y: 0,
                            duration: 0.45, ease: 'expo.out', stagger: 0.05,
                            onComplete: () => { finishBusy(); },
                        }
                    );
                });
            },
        });
    }

    // ── ITEM SELECTION ────────────────────────────────────────────────────
    // Page-flip transition: flip-out current spread, swap data, flip-in new.
    function selectItem(i) {
        const next = Math.max(0, Math.min(items.length - 1, i));
        if (items[next]?.kind === 'cert-placeholder') return;
        // Mid-animation clicks are queued (latest wins) instead of dropped,
        // so the spread always settles on the last project actually clicked.
        if (busy) { pendingIndex = next; return; }
        if (next === activeIndex) return;
        busy = true;

        if (prefersReduced()) {
            activeIndex = next;
            expandedId = null;
            tick().then(() => layoutSpread(false)).then(() => finishBusy());
            return;
        }

        const tl = gsap.timeline();

        // Flip out
        tl.to(spreadEl, {
            rotateY: -15, x: -40, opacity: 0, transformPerspective: 1200,
            duration: 0.22, ease: 'power2.in',
        }, 'em-flip-out');

        // At 0.18s: swap data and flip in
        tl.call(() => {
            activeIndex = next;
            expandedId = null;
            tick().then(() => layoutSpread(false)).then(() => {
                gsap.fromTo(spreadEl,
                    { rotateY: 15, x: 40, opacity: 0, transformPerspective: 1200 },
                    { rotateY: 0, x: 0, opacity: 1, transformPerspective: 1200, duration: 0.3, ease: 'expo.out',
                      onComplete: () => { finishBusy(); } }
                );
            });
        }, null, 0.18);

        // Marker label for test assertion
        tl.addLabel('em-flip-in', 0.18);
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

    // ── MOBILE SWIPE (prev / next project on the spread image) ───────────
    let touchStartX = 0;
    let touchStartY = 0;
    function handleSpreadTouchStart(e) {
        const t = e.changedTouches[0];
        touchStartX = t.clientX;
        touchStartY = t.clientY;
    }
    function handleSpreadTouchEnd(e) {
        const t = e.changedTouches[0];
        const dx = t.clientX - touchStartX;
        const dy = t.clientY - touchStartY;
        if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
        const next = activeIndex + (dx < 0 ? 1 : -1);
        if (next < 0 || next >= items.length) return;
        if (items[next]?.kind === 'cert-placeholder') return;
        selectItem(next);
    }

    // ── PARALLAX ──────────────────────────────────────────────────────────
    function handleParallax(e) {
        if (!spreadEl || !qtRotX || !qtRotY) return;
        const rect = spreadImgEl.getBoundingClientRect();
        const rx = ((e.clientY - rect.top)  / rect.height - 0.5) * -6; // ±3 deg — kept subtle so the image never feels zoomed/distorted
        const ry = ((e.clientX - rect.left) / rect.width  - 0.5) *  8; // ±4 deg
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

        // Preload the (now lightweight) project images once so switching
        // projects swaps a cached source instead of fetching/decoding cold.
        projectItems.forEach((p) => {
            const im = new Image();
            im.decoding = 'async';
            im.src = p.image;
        });

        // Parallax tilt only for fine pointers (mouse/trackpad) and when the
        // user has not asked for reduced motion; quickTo = transform-only/rAF.
        if (window.matchMedia('(pointer: fine)').matches && !prefersReduced()) {
            qtRotX = gsap.quickTo(spreadImgEl, 'rotationX', { duration: 0.35, ease: 'power3.out' });
            qtRotY = gsap.quickTo(spreadImgEl, 'rotationY', { duration: 0.35, ease: 'power3.out' });
        }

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

<section id="projects" class="py-20 md:py-32 relative overflow-hidden">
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
                     on:mouseleave={resetParallax}
                     on:touchstart={handleSpreadTouchStart}
                     on:touchend={handleSpreadTouchEnd}>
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
                        {:else if activeItem.period || activeItem.number}
                            <div class="em-meta">
                                {#if activeItem.period}<span>{activeItem.period}</span>{/if}
                                {#if activeItem.number}<span>{activeItem.number}</span>{/if}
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
                <button
                    class="em-thumb"
                    class:on={i === activeIndex}
                    class:placeholder={item.kind === 'cert-placeholder'}
                    bind:this={thumbEls[item.id]}
                    on:click={() => item.kind !== 'cert-placeholder' && selectItem(i)}
                    aria-label={item.kind === 'cert-placeholder' ? 'Empty slot' : item.title}
                    disabled={item.kind === 'cert-placeholder' || undefined}
                    aria-disabled={item.kind === 'cert-placeholder'}>
                    {#if item.kind === 'project'}
                        <img src={item.image} alt={item.title} loading="lazy" decoding="async"/>
                    {:else if item.kind === 'cert'}
                        <div class="em-thumb-cert" style="background:linear-gradient(135deg,{item.accent}33,{item.accent}55);">
                            <Award size={20} color={item.accent}/>
                        </div>
                    {:else}
                        <div class="em-thumb-ph">+</div>
                    {/if}
                    <div class="em-thumb-overlay"></div>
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
        /* Panel is 16/9 and every cover asset is now 16/9 too, so cover fills
           the panel exactly — no side gaps, and nothing gets cropped. */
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
        gap: 10px;
        flex-wrap: wrap;
    }

    .em-thumb {
        position: relative;
        width: 88px;
        height: 50px; /* 88/50 ≈ 16/9 — matches cover assets, so thumbs fill without crop or side gaps */
        border-radius: 12px;
        overflow: hidden;
        flex-shrink: 0;
        border: 2px solid transparent;
        padding: 0;
        cursor: pointer;
        background: rgba(148, 163, 184, 0.15);
        transform-origin: center bottom;
        transition: transform 0.25s ease,
                    border-color 0.25s ease,
                    box-shadow 0.25s ease;
    }
    .em-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }

    /* Hover — slight lift only, no zoom/scale */
    .em-thumb:hover:not(.placeholder) {
        transform: translateY(-3px);
    }

    /* Active — lift with violet glow ring, no zoom/scale */
    .em-thumb.on {
        transform: translateY(-5px);
        border-color: #7c3aed;
        box-shadow: 0 8px 24px rgba(124, 58, 237, 0.35),
                    0 0 0 3px rgba(124, 58, 237, 0.2);
    }
    .em-thumb.on img {
        transform: scale(1.0);
    }
    :global(.dark) .em-thumb.on {
        border-color: #a78bfa;
        box-shadow: 0 8px 24px rgba(167, 139, 250, 0.4),
                    0 0 0 3px rgba(167, 139, 250, 0.25);
    }

    /* Overlay — subtle dark scrim, disappears on active */
    .em-thumb-overlay {
        position: absolute;
        inset: 0;
        background: rgba(15, 23, 42, 0.3);
        transition: opacity 0.25s ease;
        pointer-events: none;
    }
    .em-thumb.on .em-thumb-overlay,
    .em-thumb:hover .em-thumb-overlay {
        opacity: 0;
    }

    /* Cert thumbnail */
    .em-thumb-cert {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    /* Placeholder slot */
    .em-thumb.placeholder {
        opacity: 0.3;
        cursor: default;
        border-style: dashed;
        border-color: rgba(148, 163, 184, 0.4);
    }
    .em-thumb-ph {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        color: #94a3b8;
    }

    /* ── Dark mode card backgrounds ───────────────────────────────────── */
    :global(.dark) .em-spread-body {
        /* inherits from parent — no additional bg needed here */
    }

    /* ── Mobile polish ────────────────────────────────────────────────── */
    @media (max-width: 767px) {
        .em-spread { gap: 22px; }
        .em-spread-image { border-radius: 16px; touch-action: pan-y; }
        .em-spread-title { font-size: 1.35rem; }
        .em-spread-body { gap: 12px; }
        .em-switch button { padding: 10px 22px; }
        .em-desc-toggle { padding: 10px 20px; }
        /* Thumbnail strip becomes a swipeable snap rail */
        .em-thumb-strip {
            flex-wrap: nowrap;
            overflow-x: auto;
            overflow-y: hidden;
            scroll-snap-type: x proximity;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            -ms-overflow-style: none;
            padding: 6px 2px 12px;
            margin: -6px -2px -12px;
        }
        .em-thumb-strip::-webkit-scrollbar { display: none; }
        .em-thumb { width: 78px; height: 44px; scroll-snap-align: center; }
        .em-thumb:hover:not(.placeholder) { transform: none; }
        .em-thumb.on { transform: translateY(-3px); }
    }

    /* ── Reduced motion ───────────────────────────────────────────────── */
    @media (prefers-reduced-motion: reduce) {
        .em-switch button,
        .em-desc-toggle,
        .em-thumb,
        .em-thumb img,
        .em-thumb-overlay {
            transition: none;
            animation: none;
        }
        /* Do NOT remove clip-path from .em-desc-wrap here —
           its open/closed state is controlled by GSAP set() so
           the toggle still works without animation. */
    }
</style>
