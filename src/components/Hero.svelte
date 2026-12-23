<script>
    import { onMount } from "svelte";
    import {
        ArrowDownRight,
        Zap,
        Hexagon,
        Component,
        Cpu,
    } from "lucide-svelte";

    let typedText = "";
    let roleIdx = 0,
        charIdx = 0,
        isDeleting = false;
    const roles = [
        "Full-Stack Developer",
        "UI/UX Designer",
        "Software Architect",
        "React Native Dev",
        "Laravel Engineer",
    ];

    onMount(() => {
        // Phones / reduced-motion: skip the entry timeline and typewriter
        // timers so the hero paints instantly and stays idle while scrolling.
        const lightMode =
            window.matchMedia("(max-width: 860px)").matches ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (lightMode) {
            typedText = roles[0];
            return;
        }

        function typeLoop() {
            const current = roles[roleIdx];
            if (!isDeleting) {
                typedText = current.slice(0, ++charIdx);
                if (charIdx === current.length) {
                    isDeleting = true;
                    setTimeout(typeLoop, 2200);
                    return;
                }
            } else {
                typedText = current.slice(0, --charIdx);
                if (charIdx === 0) {
                    isDeleting = false;
                    roleIdx = (roleIdx + 1) % roles.length;
                }
            }
            setTimeout(typeLoop, isDeleting ? 32 : 68);
        }
        typeLoop();
    });
</script>

<section
    id="home"
    class="hero-wrap min-h-[100svh] flex items-center relative overflow-hidden"
    style="padding-top: 60px;"
>
    <!-- ✨ Hero ambient backdrop (pure gradient layers — cheap to paint) ✨ -->
    <div class="hero-bg" aria-hidden="true"></div>

    <div
        class="container mx-auto px-6 md:px-12 lg:px-16 flex flex-col lg:flex-row items-center justify-between z-10 relative lg:mt-0 pb-16 lg:pb-0"
    >
        <!-- ── LEFT CONTENT ── -->
        <div
            class="relative w-full lg:w-[55%] flex flex-col justify-center text-center lg:text-left pt-12 pb-10 lg:py-20 lg:pt-24 order-2 lg:order-1"
        >
            <div
                class="mb-6 lg:mb-8 w-max mx-auto lg:mx-0 gsap-reveal flex items-center gap-2 bg-white/80 dark:bg-white/5 backdrop-blur-sm border border-slate-300/80 dark:border-white/10 px-4 py-2 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.04)] dark:shadow-none hover:border-violet-400 dark:hover:border-violet-500/50 transition-colors"
            >
                <span class="pulse-dot"></span>
                <span
                    class="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-slate-800 dark:text-slate-200"
                    >Available For Hire</span
                >
            </div>

            <!-- Main Name -->
            <div
                class="gsap-reveal mb-5 lg:mb-6 flex flex-col relative z-20 group"
            >
                <div
                    class="font-mono text-xs mb-3 lg:mb-4 tag-comment hidden lg:block opacity-60 ml-2"
                >
                    &lt;h1 class="premium-title"&gt;
                </div>
                <h1
                    class="font-outfit font-black leading-[0.85] tracking-tighter drop-shadow-sm transition-all duration-700 group-hover:drop-shadow-xl"
                    style="font-size: clamp(3.2rem, 8vw, 7.5rem);"
                >
                    <span
                        class="text-slate-900 dark:text-slate-100 block opacity-90 transition-transform duration-700 group-hover:translate-x-2"
                        >Hai, Saya</span
                    >
                    <span
                        class="grad-multi block mt-1 transition-transform duration-700 group-hover:translate-x-4"
                        >Azi Nuryas.</span
                    >
                </h1>
                <div
                    class="font-mono text-xs mt-4 tag-comment hidden lg:block opacity-60 ml-2"
                >
                    &lt;/h1&gt;
                </div>
            </div>

            <!-- Typing effect Premium Widget -->
            <div
                class="flex items-center justify-center lg:justify-start gap-3 font-mono text-[13px] lg:text-base mb-8 lg:mb-10 gsap-reveal h-[38px] lg:h-[44px] z-20 bg-slate-200/70 dark:bg-[#0c1222]/90 backdrop-blur-sm w-max mx-auto lg:mx-0 px-5 lg:px-6 rounded-2xl border border-slate-300/80 dark:border-white/10 shadow-sm transition-colors duration-500 hover:border-emerald-400 dark:hover:border-emerald-500/40"
            >
                <span class="text-emerald-600 dark:text-emerald-400 font-bold">~%</span>
                <span
                    class="text-slate-900 dark:text-slate-100 font-semibold whitespace-nowrap tracking-tight"
                    >{typedText}</span
                >
                <span class="caret"></span>
            </div>

            <!-- Desc -->
            <p
                class="leading-relaxed text-[15px] lg:text-[17px] max-w-[540px] mx-auto lg:mx-0 mb-10 lg:mb-12 gsap-reveal z-20 font-medium text-slate-700 dark:text-slate-300"
            >
                Mahasiswa <strong
                    class="text-slate-900 dark:text-white relative inline-block group cursor-default"
                    >Politeknik Negeri Indramayu<span
                        class="absolute bottom-0 left-0 w-full h-[2px] bg-violet-500/40 group-hover:h-full group-hover:bg-violet-500/10 transition-all duration-300 -z-10"
                    ></span></strong
                >
                — RPL Semester 8 (Semester Akhir). Membuat
                <span class="font-bold text-violet-600 dark:text-violet-400"
                    >produk digital interaktif</span
                >
                dengan menggabungkan komputasi backend yang tangguh dan estetik UI
                <i>award-winning</i>.
            </p>

            <!-- Mini stats box glass bento -->
            <div
                class="grid grid-cols-3 gap-3 md:gap-4 mb-10 w-full max-w-[480px] mx-auto lg:mx-0 gsap-reveal z-20"
            >
                {#each [["50+", "Projects"], ["3+", "Yrs Exp"], ["∞", "Commits"]] as [n, l]}
                    <div
                        class="group/stat relative px-4 py-4 lg:py-5 flex flex-col justify-center items-center rounded-2xl lg:rounded-[24px] bg-white/90 dark:bg-[#0f172a]/70 border border-slate-200 dark:border-white/10 hover:border-violet-400 dark:hover:border-violet-500/40 shadow-sm hover:shadow-md dark:shadow-[0_8px_30px_rgba(0,0,0,0.2)] transition-all duration-500 md:hover:-translate-y-2 backdrop-blur-md overflow-hidden cursor-default"
                    >
                        <div
                            class="absolute inset-0 bg-gradient-to-tr from-violet-500/0 via-transparent to-transparent group-hover/stat:from-violet-500/10 dark:group-hover/stat:from-violet-500/20 transition-colors duration-500"
                        ></div>
                        <div
                            class="font-outfit font-black text-2xl lg:text-3xl text-slate-900 dark:text-white leading-none mb-1 group-hover/stat:text-violet-600 dark:group-hover/stat:text-violet-400 transition-colors duration-300 relative z-10"
                        >
                            {n}
                        </div>
                        <div
                            class="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 relative z-10"
                        >
                            {l}
                        </div>
                    </div>
                {/each}
            </div>

            <!-- BTNs -->
            <div
                class="flex gap-4 flex-col sm:flex-row items-center justify-center lg:justify-start gsap-reveal z-20 w-full sm:w-auto"
            >
                <a
                    href="#contact"
                    class="btn-primary group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-[13px] tracking-wide text-white relative overflow-hidden transition-all duration-500 w-full sm:w-auto shadow-[0_10px_30px_-10px_rgba(124,58,237,0.6)] hover:shadow-[0_20px_40px_-15px_rgba(124,58,237,0.8)]"
                >
                    <span class="btn-shine"></span>
                    <Zap
                        size={16}
                        fill="currentColor"
                        class="group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300"
                    /> Hire Me
                </a>
                <a
                    href="#projects"
                    class="btn-outline group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-[13px] tracking-wide transition-all duration-500 w-full sm:w-auto"
                >
                    My Work <ArrowDownRight
                        size={17}
                        class="group-hover:rotate-[-45deg] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                    />
                </a>
            </div>
        </div>

        <!-- ── RIGHT EDITORIAL PHOTO (FASHION COLLAGE) ── -->
        <div
            class="w-full lg:w-[45%] flex justify-center lg:justify-end gsap-reveal mt-6 lg:mt-0 relative z-20 order-1 lg:order-2 px-4 lg:px-4"
        >
            <!-- Collage Canvas area -->
            <div
                class="hero-visual relative w-full sm:w-[400px] lg:w-[480px] aspect-[3.5/4] flex items-center justify-center pointer-events-none"
            >
                <!-- Soft aurora halo behind the portrait -->
                <div class="hero-halo" aria-hidden="true"></div>

                <!-- Subtle 3D orbital rings (animated on desktop, static on mobile) -->
                <div class="hero-orbit" aria-hidden="true">
                    <span class="orbit-ring r1"></span>
                    <span class="orbit-ring r2"></span>
                    <span class="orbit-ring r3"></span>
                </div>

                <!-- Floating liquid-glass orbs -->
                <span class="glass-orb g1" aria-hidden="true"></span>
                <span class="glass-orb g2" aria-hidden="true"></span>
                <span class="glass-orb g3" aria-hidden="true"></span>

                <!-- Cutout portrait -->
                <div class="hero-portrait-wrap relative w-[110%] sm:w-[125%] lg:w-[140%] pointer-events-auto transform transition-transform duration-[1200ms] hover:-translate-y-4 hover:scale-[1.02] z-20 flex justify-center translate-y-6 lg:translate-y-12">
                    <img src="/guweh.webp" srcset="/guweh-700.webp 700w, /guweh.webp 1086w" sizes="(max-width: 640px) 115vw, 480px" alt="Azi Nuryas" width="1086" height="1448" fetchpriority="high" decoding="async" class="w-full h-auto object-cover object-top filter contrast-[1.15] saturate-[1.05] grayscale-[5%] transition-all duration-700 ease-out" style="-webkit-mask-image: linear-gradient(to bottom, black 65%, transparent 98%); mask-image: linear-gradient(to bottom, black 65%, transparent 98%);" />
                </div>
            </div>
        </div>
    </div>
</section>

<style>
    /* ── Hero ambient gradient backdrop (no blur filters = smooth scroll) ── */
    .hero-bg {
        position: absolute;
        inset: 0;
        z-index: 0;
        pointer-events: none;
        background:
            radial-gradient(44vw 44vw at 10% 16%, rgba(124, 58, 237, 0.16), transparent 62%),
            radial-gradient(38vw 38vw at 90% 82%, rgba(6, 182, 212, 0.13), transparent 64%),
            radial-gradient(28vw 28vw at 74% 6%, rgba(219, 39, 119, 0.07), transparent 66%);
    }
    :global(.dark) .hero-bg {
        background:
            radial-gradient(44vw 44vw at 10% 16%, rgba(124, 58, 237, 0.26), transparent 62%),
            radial-gradient(38vw 38vw at 90% 82%, rgba(6, 182, 212, 0.2), transparent 64%),
            radial-gradient(28vw 28vw at 74% 6%, rgba(219, 39, 119, 0.12), transparent 66%);
    }

    /* ── Hero visual composition ── */
    .hero-visual { isolation: isolate; }

    .hero-halo {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 92%;
        aspect-ratio: 1;
        transform: translate(-50%, -50%);
        border-radius: 50%;
        z-index: 0;
        pointer-events: none;
        background:
            radial-gradient(circle at 34% 30%, rgba(167, 139, 250, 0.34), rgba(124, 58, 237, 0.12) 42%, transparent 68%),
            radial-gradient(circle at 72% 74%, rgba(34, 211, 238, 0.24), transparent 58%);
        opacity: 0.9;
    }
    :global(.dark) .hero-halo { opacity: 0.72; }

    .hero-orbit {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        perspective: 900px;
        z-index: 1;
        pointer-events: none;
    }
    .orbit-ring {
        position: absolute;
        border-radius: 50%;
        border: 1px solid rgba(124, 58, 237, 0.26);
        box-shadow: 0 0 36px rgba(124, 58, 237, 0.12);
        will-change: auto;
    }
    .orbit-ring::after {
        content: '';
        position: absolute;
        top: -3.5px;
        left: 50%;
        width: 7px;
        height: 7px;
        margin-left: -3.5px;
        border-radius: 50%;
        background: #a78bfa;
        box-shadow: 0 0 14px rgba(167, 139, 250, 0.95);
    }
    .r1 {
        width: 100%;
        height: 74%;
        transform: rotateX(66deg) rotateZ(0deg);
    }
    .r2 {
        width: 86%;
        height: 64%;
        border-color: rgba(6, 182, 212, 0.26);
        box-shadow: 0 0 36px rgba(6, 182, 212, 0.12);
        transform: rotateX(-62deg) rotateZ(120deg);
    }
    .r2::after {
        background: #22d3ee;
        box-shadow: 0 0 14px rgba(34, 211, 238, 0.95);
    }
    .r3 {
        width: 70%;
        height: 84%;
        border-color: rgba(219, 39, 119, 0.18);
        box-shadow: 0 0 30px rgba(219, 39, 119, 0.1);
        transform: rotateY(66deg) rotateZ(30deg);
    }
    .r3::after {
        background: #fb7185;
        box-shadow: 0 0 12px rgba(251, 113, 133, 0.9);
    }
    @media (min-width: 861px) {
        .r1 { animation: orbitA 28s linear infinite; }
        .r2 { animation: orbitB 36s linear infinite; }
        .r3 { animation: orbitC 44s linear infinite; }
    }
    @keyframes orbitA {
        from { transform: rotateX(66deg) rotateZ(0deg); }
        to   { transform: rotateX(66deg) rotateZ(360deg); }
    }
    @keyframes orbitB {
        from { transform: rotateX(-62deg) rotateZ(120deg); }
        to   { transform: rotateX(-62deg) rotateZ(480deg); }
    }
    @keyframes orbitC {
        from { transform: rotateY(66deg) rotateZ(30deg); }
        to   { transform: rotateY(66deg) rotateZ(390deg); }
    }

    .glass-orb {
        position: absolute;
        border-radius: 50%;
        z-index: 5;
        pointer-events: none;
        border: 1px solid rgba(255, 255, 255, 0.26);
        background: radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.72), rgba(196, 181, 253, 0.34) 32%, rgba(124, 58, 237, 0.12) 58%, transparent 72%);
        box-shadow: inset 0 2px 4px rgba(255, 255, 255, 0.3), 0 10px 26px rgba(15, 23, 42, 0.14);
    }
    .g1 { width: 62px; height: 62px; top: 5%; left: 1%; }
    .g2 {
        width: 88px;
        height: 88px;
        bottom: 7%;
        right: -1%;
        background: radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.68), rgba(103, 232, 249, 0.32) 34%, rgba(6, 182, 212, 0.12) 60%, transparent 74%);
    }
    .g3 {
        width: 32px;
        height: 32px;
        top: 42%;
        right: 2%;
        background: radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.72), rgba(251, 113, 133, 0.34) 36%, rgba(225, 29, 72, 0.12) 62%, transparent 76%);
    }
    @media (min-width: 861px) {
        .g1 { animation: floatA 9s ease-in-out infinite; }
        .g2 { animation: floatB 11s ease-in-out infinite; }
        .g3 { animation: floatC 7s ease-in-out infinite; }
    }
    @keyframes floatA {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-12px); }
    }
    @keyframes floatB {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(10px); }
    }
    @keyframes floatC {
        0%, 100% { transform: translateY(0) translateX(0); }
        50% { transform: translateY(-8px) translateX(-5px); }
    }
    @media (max-width: 640px) {
        .g1 { width: 44px; height: 44px; top: 2%; left: -1%; }
        .g2 { width: 62px; height: 62px; bottom: 4%; right: -2%; }
        .g3 { display: none; }
    }

    .tag-comment {
        color: #a78bfa;
    }
    .caret {
        display: inline-block;
        width: 3px;
        height: 16px;
        background: #10b981;
        animation: blink 1s step-end infinite;
    }
    @keyframes blink {
        0%,
        100% {
            opacity: 1;
        }
        50% {
            opacity: 0;
        }
    }

    .pulse-dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #10b981;
        animation: pulse 2s ease-in-out infinite;
        box-shadow: 0 0 12px rgba(16, 185, 129, 0.8);
    }
    @keyframes pulse {
        0%,
        100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.4);
            box-shadow: 0 0 16px rgba(16, 185, 129, 0.9);
        }
    }

    .btn-primary {
        background: linear-gradient(135deg, #7c3aed, #4f46e5);
    }
    .btn-primary:hover {
        transform: translateY(-3px) scale(1.02);
    }
    .btn-shine {
        position: absolute;
        inset: 0;
        border-radius: 999px;
        transition: background 0.3s;
    }
    .btn-primary:hover .btn-shine {
        background: rgba(255, 255, 255, 0.12);
    }

    .btn-outline {
        border: 1.5px solid rgba(124, 58, 237, 0.3);
        color: #7c3aed;
        background: rgba(255, 255, 255, 0.8);
        backdrop-filter: blur(10px);
    }
    .hero-portrait-wrap {
        filter: drop-shadow(0 30px 45px rgba(0, 0, 0, 0.3));
    }
    @media (max-width: 860px) {
        .hero-portrait-wrap { filter: none; }
        .btn-outline {
            backdrop-filter: none;
            -webkit-backdrop-filter: none;
            background: rgba(255, 255, 255, 0.9);
        }
        :global(.dark) .btn-outline { background: rgba(255, 255, 255, 0.08); }
    }
    :global(.dark) .btn-outline {
        border-color: rgba(167, 139, 250, 0.3);
        color: #a78bfa;
        background: rgba(255, 255, 255, 0.05);
    }
    .btn-outline:hover {
        transform: translateY(-3px);
        box-shadow: 0 10px 30px -10px rgba(124, 58, 237, 0.2);
        border-color: rgba(124, 58, 237, 0.6);
    }
    :global(.dark) .btn-outline:hover {
        background: rgba(167, 139, 250, 0.15);
        border-color: rgba(167, 139, 250, 0.6);
    }
</style>
