<script>
    import { onMount } from "svelte";
    import { gsap } from "gsap";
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

        // Entry Animation
        const tl = gsap.timeline();
        tl.from(".hero-reveal", {
            y: 40,
            opacity: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: "power4.out",
            delay: 0.2
        });

        tl.from(".hero-orb", {
            scale: 0.5,
            opacity: 0,
            duration: 2,
            stagger: 0.4,
            ease: "power2.out"
        }, "-=1");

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
    <!-- ✨ Ambient Orbs (Hardware-Accelerated) ✨ -->
    <div
        class="hero-orb absolute top-[-5%] left-[-5%] w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] bg-violet-600/20 dark:bg-violet-600/15 rounded-full blur-[50px] opacity-40 dark:opacity-50 pointer-events-none will-change-transform"
        style="transform: translate3d(0,0,0);"
    ></div>
    <div
        class="hero-orb absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] max-w-[500px] max-h-[500px] bg-cyan-600/20 dark:bg-cyan-600/12 rounded-full blur-[40px] opacity-40 dark:opacity-50 pointer-events-none will-change-transform"
        style="transform: translate3d(0,0,0);"
    ></div>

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
                class="relative w-full sm:w-[400px] lg:w-[480px] aspect-[3.5/4] flex items-center justify-center pointer-events-none group lg:hover:-translate-y-4 transition-transform duration-[1200ms] ease-[cubic-bezier(0.25,1,0.5,1)]"
            >
                <!-- Pastel Abstract Shapes -->
                <div
                    class="absolute -top-6 -left-8 w-44 h-44 rounded-full bg-[#fcd4a1]/80 dark:bg-[#fcd4a1]/30 mix-blend-multiply dark:mix-blend-screen opacity-90 transition-transform duration-[1500ms] group-hover:-translate-x-6 group-hover:-translate-y-4"
                ></div>
                <div
                    class="absolute -bottom-8 -right-4 w-52 h-52 rounded-full bg-[#fdf2b3]/80 dark:bg-[#fdf2b3]/30 mix-blend-multiply dark:mix-blend-screen opacity-90 transition-transform duration-[1500ms] delay-75 group-hover:translate-x-4 group-hover:translate-y-6"
                ></div>

                <!-- Halftone Dots Pattern -->
                <div
                    class="absolute top-1/4 -left-12 w-32 h-40 opacity-30 dark:opacity-40 [-webkit-mask-image:radial-gradient(circle,black_50%,transparent_50%)] mask-image:radial-gradient(circle,black_50%,transparent_50%)"
                    style="background-image: radial-gradient(#64748b 2px, transparent 2px); background-size: 10px 10px; clip-path: polygon(0 0, 100% 0, 100% 70%, 0 100%);"
                ></div>

                <!-- Tropical Leaf Silhouette SVG -->
                <div
                    class="absolute top-0 right-0 w-48 h-48 opacity-[0.06] dark:opacity-[0.1] -rotate-[15deg] transition-transform duration-[2000ms] group-hover:rotate-[5deg] group-hover:-translate-y-4 origin-bottom-right"
                >
                    <svg
                        viewBox="0 0 512 512"
                        fill="currentColor"
                        class="text-slate-900 dark:text-white"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M496.3 35.8c-12-16.5-35.1-23.7-54-16.9-29.2 10.5-62.7 27.6-96.1 52.6-32.9 24.6-64 56.6-88.7 94.6-11.8-8.2-24.1-15.6-36.8-22.3-12.7-6.7-25.9-12.6-39.7-17.6 15.6-34 19.3-71 11-106.8C183.7-3.1 144.3-8.8 112 11c-29.8 18.2-46.8 53-48 94C62.8 141.5 86 173.3 118.8 196.4c-9.6 1.8-19.1 4-28.5 6.6-9.5 2.6-18.9 5.6-28.2 9 8.2-28 3.5-59.4-15.6-83-16.2-20-41.5-29.8-67.9-27.4-24.3 2.1-46.4 17.5-58.4 40.5-11.5 22.1-12.5 49.3-2.6 74.3 22 55.4 75.3 88.5 133 92.5 10.1 77.2 59.8 146.4 135 186l14.4 7.6 13.9-8.4c48-28.8 84.7-77 100.9-132.8 30.6-25 57-55.5 76-90 19-34.5 31-72.7 34.6-113V151c1-39.3-13.4-80-36.2-115.2M172 386.3c-41-31.5-67.3-81.5-72.3-140.2 6.5-2 13-4 19.6-5.8 5.7 6.4 12.3 12.3 19.8 17.6 46.5 32.7 101.4 34.2 144.1 11.2C251 306 210.4 345.5 172 386.3zm121-124.9c-29.6 12.6-65 14-100 2.2-7.5-2.5-15.2-6-23-10.4-5.2-2.9-10.4-6.4-15.5-10.4 37-23 79.5-31 120.3-25.1 11.2 1.6 22 4.4 32.3 8-1.5 12-6 24.3-14.1 35.7zm134.7-28c-18.7 33-44.4 62-75 86.2l-23 18.2V279c17.5-36 21-72.6 10-104-5.3-14.9-14-27.5-25.2-37.2v-27.1c25.4-37 53.6-67.8 83-90.5 28.3-21.7 54.7-36 76.5-44l11 15c20.1 27.5 31.7 58.7 31.7 87v6c-4.4 38.6-16.8 77-36 110z"
                        />
                    </svg>
                </div>

                <!-- True Antigravity Organic Cutout (Half-Body Zoom) -->
                <!-- The image is enlarged to prioritize the upper body, and the lower body smoothly fades out to transparency to simulate a half-body bust shot. -->
                <div class="hero-portrait-wrap relative w-[110%] sm:w-[125%] lg:w-[140%] pointer-events-auto transform transition-transform duration-[1200ms] hover:-translate-y-4 hover:scale-[1.02] z-20 flex justify-center translate-y-6 lg:translate-y-12">
                    <img src="/guweh.webp" srcset="/guweh-700.webp 700w, /guweh.webp 1086w" sizes="(max-width: 640px) 115vw, 480px" alt="Azi Nuryas" width="1086" height="1448" fetchpriority="high" decoding="async" class="w-full h-auto object-cover object-top filter contrast-[1.15] saturate-[1.05] grayscale-[5%] transition-all duration-700 ease-out" style="-webkit-mask-image: linear-gradient(to bottom, black 65%, transparent 98%); mask-image: linear-gradient(to bottom, black 65%, transparent 98%);" />
                </div>
            </div>
        </div>
    </div>
</section>

<style>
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
