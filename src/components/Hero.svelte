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

    const henshinCards = [
        { name: "JavaScript", label: "JS",     icon: "devicon-javascript-plain" },
        { name: "Python",     label: "PY",     icon: "devicon-python-plain" },
        { name: "React",      label: "REACT",  icon: "devicon-react-original" },
        { name: "Git",        label: "GIT",    icon: "devicon-git-plain" },
        { name: "TypeScript", label: "TS",     icon: "devicon-typescript-plain" },
        { name: "Machine Learning", label: "ML", icon: "devicon-tensorflow-original" },
        { name: "Node.js",    label: "NODE",   icon: "devicon-nodejs-plain" },
        { name: "Docker",     label: "DOCKER", icon: "devicon-docker-plain" },
        { name: "MySQL",      label: "SQL",    icon: "devicon-mysql-original" },
        { name: "Tailwind",   label: "TW",     icon: "devicon-tailwindcss-original" },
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
                <div class="hero-aura" aria-hidden="true"></div>

                <!-- Kamen Rider Decade-style henshin: holographic Rider Cards
                     orbiting in a 3D ring around the body. Front cards pass
                     over the portrait, back cards pass behind it. -->
                <div class="henshin-scene" aria-hidden="true">
                    <div class="henshin-tilt">
                        <div class="henshin-carousel">
                            {#each henshinCards as card, i}
                                <span class="ride-card" style={`--i:${i}`}>
                                    <span class="rc-strip"></span>
                                    <span class="rc-icon"><i class={`${card.icon} colored`}></i></span>
                                    <span class="rc-label">{card.label}</span>
                                </span>
                            {/each}
                        </div>
                    </div>
                </div>

                <!-- Cutout portrait -->
                <div class="hero-portrait-wrap relative w-[110%] sm:w-[125%] lg:w-[140%] pointer-events-auto transform transition-transform duration-[1200ms] hover:-translate-y-4 hover:scale-[1.02] flex justify-center translate-y-6 lg:translate-y-12">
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
    .hero-visual {
        perspective: 1200px;
        transform-style: preserve-3d;
    }

    .hero-aura {
        position: absolute;
        top: 58%;
        left: 50%;
        width: 96%;
        aspect-ratio: 1.55;
        transform: translate(-50%, -50%);
        pointer-events: none;
        background: radial-gradient(
            ellipse at center,
            rgba(255, 43, 214, 0.14),
            rgba(34, 211, 238, 0.07) 42%,
            transparent 70%
        );
    }

    /* ── Decade henshin: 10 holographic Rider Cards orbiting the body ── */
    .henshin-scene {
        position: absolute;
        top: 58%;
        left: 50%;
        width: 120%;
        aspect-ratio: 1;
        margin-left: -60%;
        margin-top: -60%;
        pointer-events: none;
        transform-style: preserve-3d;
    }
    .henshin-tilt {
        position: absolute;
        inset: 0;
        transform-style: preserve-3d;
        transform: rotateX(-16deg);
    }
    .henshin-carousel {
        --ring-r: 222px;
        --cw: 58px;
        --ch: 80px;
        --icon-size: 25px;
        --label-size: 7px;
        position: absolute;
        inset: 0;
        transform-style: preserve-3d;
        transform: rotateY(-18deg);
    }

    .ride-card {
        position: absolute;
        top: 50%;
        left: 50%;
        width: var(--cw);
        height: var(--ch);
        margin: calc(var(--ch) / -2) 0 0 calc(var(--cw) / -2);
        border-radius: 6px;
        overflow: hidden;
        border: 1px solid rgba(255, 255, 255, 0.58);
        background:
            repeating-linear-gradient(
                0deg,
                rgba(255, 255, 255, 0.06) 0 1px,
                transparent 1px 3px
            ),
            linear-gradient(
                155deg,
                rgba(255, 43, 214, 0.2),
                rgba(9, 7, 22, 0.72) 48%,
                rgba(34, 211, 238, 0.17)
            );
        box-shadow:
            0 0 0 1px rgba(255, 43, 214, 0.4),
            0 0 18px rgba(255, 43, 214, 0.3),
            inset 0 0 14px rgba(255, 255, 255, 0.08);
        transform: rotateY(calc(var(--i) * 36deg)) translateZ(var(--ring-r));
        backface-visibility: visible;
    }
    .ride-card:nth-child(3n + 2) {
        border-color: rgba(190, 250, 255, 0.62);
        background:
            repeating-linear-gradient(
                0deg,
                rgba(255, 255, 255, 0.06) 0 1px,
                transparent 1px 3px
            ),
            linear-gradient(
                155deg,
                rgba(34, 211, 238, 0.2),
                rgba(9, 7, 22, 0.72) 50%,
                rgba(255, 43, 214, 0.17)
            );
        box-shadow:
            0 0 0 1px rgba(34, 211, 238, 0.4),
            0 0 18px rgba(34, 211, 238, 0.3),
            inset 0 0 14px rgba(255, 255, 255, 0.08);
    }
    .ride-card::after {
        content: '';
        position: absolute;
        inset: 3px;
        border-radius: 4px;
        border: 1px solid rgba(255, 255, 255, 0.24);
        pointer-events: none;
    }

    /* Card top barcode strip */
    .rc-strip {
        position: absolute;
        top: calc(var(--ch) * 0.085);
        left: calc(var(--cw) * 0.11);
        right: calc(var(--cw) * 0.11);
        height: calc(var(--ch) * 0.095);
        opacity: 0.9;
        background: repeating-linear-gradient(
            90deg,
            rgba(255, 255, 255, 0.92) 0 1px,
            transparent 1px 2.4px,
            rgba(255, 43, 214, 0.9) 2.4px 3.4px,
            transparent 3.4px 4.8px
        );
    }

    /* Tech-stack logo in the center */
    .rc-icon {
        position: absolute;
        top: 45%;
        left: 50%;
        display: grid;
        place-items: center;
        width: 72%;
        height: 46%;
        transform: translate(-50%, -50%);
        border-radius: 4px;
        background: radial-gradient(
            circle at center,
            rgba(255, 255, 255, 0.1),
            transparent 72%
        );
        line-height: 1;
    }
    .rc-icon i {
        display: block;
        font-size: var(--icon-size);
        line-height: 1;
    }

    /* Tech name strip at the bottom */
    .rc-label {
        position: absolute;
        left: calc(var(--cw) * 0.1);
        right: calc(var(--cw) * 0.1);
        bottom: calc(var(--ch) * 0.09);
        padding: calc(var(--ch) * 0.035) 0;
        border-radius: 2px;
        font-family: 'Space Mono', monospace;
        font-size: var(--label-size);
        font-weight: 700;
        letter-spacing: 0.08em;
        line-height: 1;
        text-align: center;
        text-transform: uppercase;
        color: rgba(255, 255, 255, 0.88);
        background: linear-gradient(
            90deg,
            rgba(255, 43, 214, 0.26),
            rgba(255, 255, 255, 0.08) 50%,
            rgba(34, 211, 238, 0.26)
        );
    }

    /* Orbit only on desktop; mobile keeps the card ring static to stay light. */
    @media (min-width: 861px) {
        .henshin-carousel {
            animation: henshinOrbit 26s linear infinite;
            will-change: transform;
        }
    }
    @keyframes henshinOrbit {
        from { transform: rotateY(-18deg); }
        to   { transform: rotateY(342deg); }
    }

    @media (max-width: 1023px) {
        .henshin-carousel {
            --ring-r: 186px;
            --cw: 50px;
            --ch: 68px;
            --icon-size: 21px;
            --label-size: 6px;
        }
    }
    @media (max-width: 860px) {
        .henshin-scene { top: 56%; }
        .henshin-carousel {
            --ring-r: 158px;
            --cw: 43px;
            --ch: 58px;
            --icon-size: 18px;
            --label-size: 5.5px;
        }
    }
    @media (max-width: 420px) {
        .henshin-carousel {
            --ring-r: 150px;
            --cw: 40px;
            --ch: 54px;
            --icon-size: 17px;
            --label-size: 5px;
        }
    }
    @media (prefers-reduced-motion: reduce) {
        .henshin-carousel { animation: none; }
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
