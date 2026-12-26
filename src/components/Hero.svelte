<script>
    import { onMount } from "svelte";
    import { gsap } from "gsap";
    import { ScrollTrigger } from "gsap/ScrollTrigger";
    import {
        ArrowDownRight,
        Zap,
        Hexagon,
        Component,
        Cpu,
    } from "lucide-svelte";

    gsap.registerPlugin(ScrollTrigger);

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
        { name: "JAVASCRIPT", icon: "devicon-javascript-plain",    accent: "#f7df1e" },
        { name: "PYTHON",     icon: "devicon-python-plain",        accent: "#4b8bbe" },
        { name: "REACT",      icon: "devicon-react-original",      accent: "#61dafb" },
        { name: "GIT",        icon: "devicon-git-plain",           accent: "#f05033" },
        { name: "TYPESCRIPT", icon: "devicon-typescript-plain",    accent: "#3178c6" },
        { name: "ML / TF",    icon: "devicon-tensorflow-original", accent: "#ff6f00" },
        { name: "NODE.JS",    icon: "devicon-nodejs-plain",        accent: "#68a063" },
        { name: "DOCKER",     icon: "devicon-docker-plain",        accent: "#2496ed" },
        { name: "MYSQL",      icon: "devicon-mysql-original",      accent: "#00758f" },
        { name: "TAILWIND",   icon: "devicon-tailwindcss-original", accent: "#38bdf8" },
    ];

    let heroEl;
    let bgEl;
    let visualEl;
    let tiltEl;
    let carouselEl;
    let portraitScrollEl;
    let auraEl;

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

        // ── GSAP 3D henshin sequence (desktop only) ───────────────────────
        // Entry: cards materialize from the center and the ring spins up.
        // Scroll: the ring keeps orbiting, tilts toward the camera and the
        // portrait drifts back — a scrubbed "video" tied to scroll progress.
        const mm = gsap.matchMedia();

        mm.add(
            "(min-width: 861px) and (prefers-reduced-motion: no-preference)",
            () => {
                const cardInner = gsap.utils.toArray(".ride-card-in");

                // Continuous orbit (replaces the old CSS keyframe spin) so
                // scroll velocity can speed it up.
                const spin = gsap.to(carouselEl, {
                    rotateY: "+=360",
                    duration: 30,
                    ease: "none",
                    repeat: -1,
                    transformOrigin: "50% 50%",
                });

                // Entry: cards unfold out of the ring. Transforms live on the
                // inner wrapper so they never overwrite the ring's `transform`.
                const entry = gsap.timeline({
                    defaults: { ease: "power3.out" },
                });
                entry
                    .from(visualEl, { opacity: 0, duration: 0.9 })
                    .from(
                        cardInner,
                        {
                            scale: 0.2,
                            opacity: 0,
                            duration: 0.9,
                            stagger: { amount: 0.5, from: "random" },
                            ease: "back.out(1.7)",
                        },
                        "-=0.6",
                    )
                    .from(
                        portraitScrollEl,
                        { opacity: 0, duration: 0.9, ease: "power2.out" },
                        "-=0.8",
                    )
                    .from(auraEl, { scale: 0.6, duration: 1.2 }, "-=0.9");

                // Scroll-driven 3D camera move. Each element below is tweened
                // by exactly one timeline, so nothing fights over transforms.
                const resetSpeed = () => spin.timeScale(1);
                const tl = gsap.timeline({
                    defaults: { ease: "none" },
                    scrollTrigger: {
                        trigger: heroEl,
                        start: "top top",
                        end: "bottom top",
                        scrub: 0.6,
                        invalidateOnRefresh: true,
                        onUpdate: (self) => {
                            // Scroll velocity accelerates the ring, like a
                            // rider card deck whipping past the lens.
                            const boost =
                                1 + Math.min(Math.abs(self.getVelocity()) / 2500, 3);
                            spin.timeScale(boost);
                        },
                        onScrubComplete: resetSpeed,
                        onLeave: resetSpeed,
                        onLeaveBack: resetSpeed,
                    },
                });

                tl.to(tiltEl, { rotateX: -40, rotateZ: 7, duration: 1 }, 0)
                    .to(visualEl, { scale: 0.9, yPercent: -8, duration: 1 }, 0)
                    .to(portraitScrollEl, { yPercent: 12, duration: 1 }, 0)
                    .to(auraEl, { opacity: 0.4, duration: 1 }, 0)
                    .to(bgEl, { opacity: 0.55, duration: 1 }, 0);

                return () => {
                    entry.kill();
                    spin.kill();
                };
            },
        );

        return () => mm.revert();
    });
</script>

<section
    id="home"
    bind:this={heroEl}
    class="hero-wrap min-h-[100svh] flex items-center relative overflow-hidden"
    style="padding-top: 60px;"
>
    <!-- ✨ Hero ambient backdrop (pure gradient layers — cheap to paint) ✨ -->
    <div class="hero-bg" bind:this={bgEl} aria-hidden="true"></div>

    <div
        class="container mx-auto px-6 md:px-12 lg:px-16 flex flex-col lg:flex-row items-center justify-between z-10 relative lg:mt-0 pb-16 lg:pb-0"
    >
        <!-- ── LEFT CONTENT ── -->
        <div
            class="relative w-full lg:w-[50%] flex flex-col justify-center text-center lg:text-left pt-12 pb-10 lg:py-20 lg:pt-24 order-2 lg:order-1"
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
            class="w-full lg:w-[50%] flex justify-center lg:justify-end mt-6 lg:mt-0 relative z-20 order-1 lg:order-2 px-4 lg:px-0"
        >
            <!-- Collage Canvas area -->
            <div
                bind:this={visualEl}
                class="hero-visual relative w-full max-w-[420px] lg:max-w-[600px] aspect-[3.5/4] flex items-center justify-center pointer-events-none"
            >
                <div class="hero-aura" bind:this={auraEl} aria-hidden="true"></div>

                <!-- Kamen Rider Decade-style henshin: holographic Rider Cards
                     orbiting in a 3D ring around the body. Front cards pass
                     over the portrait, back cards pass behind it. -->
                <div class="henshin-scene" aria-hidden="true">
                    <div class="henshin-tilt" bind:this={tiltEl}>
                        <div class="henshin-carousel" bind:this={carouselEl}>
                            {#each henshinCards as card, i}
                                <span class="ride-card" style={`--i:${i}; --accent:${card.accent}`}>
                                    <span class="ride-card-in">
                                        <span class="rc-barcode"></span>
                                        <span class="rc-spine"></span>
                                        <span class="rc-art"><i class={`${card.icon} colored`}></i></span>
                                        <span class="rc-name">{card.name}</span>
                                        <span class="rc-ride">TECH RIDE</span>
                                        <span class="rc-crest"><i class={`${card.icon} colored`}></i></span>
                                    </span>
                                </span>
                            {/each}
                        </div>
                    </div>
                </div>

                <!-- Cutout portrait (GSAP scroll layer keeps the hover lift intact) -->
                <div class="hero-portrait-scroll" bind:this={portraitScrollEl}>
                    <div class="hero-portrait-wrap relative w-[116%] sm:w-[118%] lg:w-[116%] shrink-0 pointer-events-auto transform transition-transform duration-[1200ms] hover:-translate-y-4 hover:scale-[1.02] flex justify-center translate-y-6 lg:translate-y-10">
                        <img src="/guweh.webp" srcset="/guweh-700.webp 700w, /guweh.webp 1086w" sizes="(max-width: 640px) 118vw, (max-width: 1024px) 500px, 700px" alt="Azi Nuryas" width="1086" height="1448" fetchpriority="high" decoding="async" class="w-full h-auto object-cover object-top filter contrast-[1.15] saturate-[1.05] grayscale-[5%] transition-all duration-700 ease-out" style="-webkit-mask-image: linear-gradient(to bottom, black 65%, transparent 98%); mask-image: linear-gradient(to bottom, black 65%, transparent 98%);" />
                    </div>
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
        perspective: 900px;
        transform-style: preserve-3d;
    }

    /* Wrapper for the GSAP scroll layer — keeps the hover lift on the inner
       element from fighting the scroll tween. */
    .hero-portrait-scroll {
        position: relative;
        display: flex;
        justify-content: center;
        width: 100%;
        pointer-events: auto;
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
        /* Card ring sized for the larger hero visual (≈1.2× the old 480px
           layout). Breakpoints below scale it back down. */
        --ring-r: 268px;
        --cw: 72px;
        --ch: 103px;
        --icon-size: 30px;
        --crest-icon: 10.5px;
        --name-size: 6.7px;
        --ride-size: 4.6px;
        position: absolute;
        inset: 0;
        transform-style: preserve-3d;
        transform: rotateY(-18deg);
    }

    /* Rider-card inspired frame: top barcode band, segmented spine,
       art panel, name strip, TECH RIDE bar and round crest. The outer
       `.ride-card` owns the ring transform, the inner wrapper owns the
       frame + GSAP entry/scroll scaling. */
    .ride-card {
        position: absolute;
        top: 50%;
        left: 50%;
        width: var(--cw);
        height: var(--ch);
        margin: calc(var(--ch) / -2) 0 0 calc(var(--cw) / -2);
        transform: rotateY(calc(var(--i) * 36deg)) translateZ(var(--ring-r));
        backface-visibility: visible;
        transform-style: preserve-3d;
    }
    .ride-card-in {
        --card-main: #ff2bd6;
        position: absolute;
        inset: 0;
        display: block;
        border-radius: 4px;
        overflow: hidden;
        border: 1px solid rgba(255, 255, 255, 0.68);
        background:
            linear-gradient(140deg, rgba(255, 255, 255, 0.14), transparent 34%),
            linear-gradient(180deg, #181226 0%, #0b0818 58%, #06040f 100%);
        box-shadow:
            0 0 18px rgba(255, 43, 214, 0.32),
            0 10px 26px rgba(0, 0, 0, 0.35),
            inset 0 0 12px rgba(255, 255, 255, 0.08);
    }
    .ride-card:nth-child(3n + 2) .ride-card-in {
        --card-main: #22d3ee;
        border-color: rgba(200, 250, 255, 0.74);
        box-shadow:
            0 0 18px rgba(34, 211, 238, 0.32),
            0 10px 26px rgba(0, 0, 0, 0.35),
            inset 0 0 12px rgba(255, 255, 255, 0.08);
    }
    .ride-card-in::after {
        content: '';
        position: absolute;
        inset: 2.5px;
        border-radius: 2.5px;
        border: 1px solid rgba(255, 255, 255, 0.22);
        box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.28);
        pointer-events: none;
        z-index: 8;
    }

    /* Top barcode band */
    .rc-barcode {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 15%;
        background-color: var(--card-main);
        background-image:
            repeating-linear-gradient(
                90deg,
                rgba(7, 5, 15, 0.92) 0 1px,
                transparent 1px 2.4px,
                rgba(7, 5, 15, 0.92) 2.4px 3.8px,
                transparent 3.8px 5.2px,
                rgba(7, 5, 15, 0.92) 5.2px 6.2px,
                transparent 6.2px 8.4px
            ),
            linear-gradient(90deg, transparent 55%, rgba(0, 0, 0, 0.28));
        border-bottom: 1px solid rgba(255, 255, 255, 0.42);
    }

    /* Left segmented spine */
    .rc-spine {
        position: absolute;
        top: 15%;
        bottom: 22%;
        left: 0;
        width: 9%;
        background-color: rgba(6, 4, 14, 0.92);
        background-image: repeating-linear-gradient(
            180deg,
            rgba(222, 232, 255, 0.84) 0 2px,
            transparent 2px 4.6px
        );
        border-right: 1px solid rgba(255, 255, 255, 0.22);
        opacity: 0.9;
    }

    /* Main holographic logo panel */
    .rc-art {
        position: absolute;
        top: 17%;
        left: 11%;
        right: 4%;
        bottom: 33%;
        display: grid;
        place-items: center;
        overflow: hidden;
        border: 1px solid rgba(255, 255, 255, 0.17);
        background:
            linear-gradient(135deg, rgba(255, 255, 255, 0.11), transparent 42%),
            radial-gradient(circle at 50% 48%, rgba(255, 255, 255, 0.12), transparent 68%);
        clip-path: polygon(0 0, 100% 0, 100% 84%, 90% 100%, 0 100%);
    }
    .rc-art::before {
        content: '';
        position: absolute;
        inset: 0;
        background: repeating-linear-gradient(
            0deg,
            rgba(255, 255, 255, 0.045) 0 1px,
            transparent 1px 3px
        );
        pointer-events: none;
    }
    .rc-art::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 22%;
        height: 30%;
        background: var(--accent);
        clip-path: polygon(0 0, 100% 0, 0 100%);
        opacity: 0.9;
    }
    .rc-art i {
        position: relative;
        z-index: 1;
        display: block;
        font-size: var(--icon-size);
        line-height: 1;
    }

    /* Tech name strip */
    .rc-name {
        position: absolute;
        top: 67%;
        left: 11%;
        right: 4%;
        height: 9%;
        display: flex;
        align-items: center;
        padding-left: 4px;
        overflow: hidden;
        white-space: nowrap;
        border-left: 2px solid var(--accent);
        background: linear-gradient(90deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.02));
        font-family: 'Outfit', sans-serif;
        font-size: var(--name-size);
        font-weight: 800;
        letter-spacing: 0.03em;
        line-height: 1;
        text-transform: uppercase;
        color: #ffffff;
    }

    /* Bottom TECH RIDE bar (KAMENRIDE style) */
    .rc-ride {
        position: absolute;
        top: 78%;
        left: 11%;
        right: 31%;
        height: 9%;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        white-space: nowrap;
        border-radius: 1px;
        background: linear-gradient(90deg, var(--card-main), rgba(255, 255, 255, 0.2));
        font-family: 'Space Mono', monospace;
        font-size: var(--ride-size);
        font-weight: 700;
        letter-spacing: 0.08em;
        line-height: 1;
        text-transform: uppercase;
        color: #ffffff;
        text-shadow: 0 0 4px rgba(0, 0, 0, 0.55);
    }

    /* Circular rider crest badge */
    .rc-crest {
        position: absolute;
        right: 4%;
        bottom: 5%;
        width: 27%;
        aspect-ratio: 1;
        display: grid;
        place-items: center;
        border-radius: 50%;
        border: 1px solid var(--accent);
        background:
            radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.26), transparent 46%),
            linear-gradient(160deg, #221b38, #080612);
        box-shadow:
            0 0 0 2px rgba(255, 255, 255, 0.18),
            0 0 10px rgba(255, 43, 214, 0.35),
            inset 0 0 0 2px rgba(0, 0, 0, 0.5);
        z-index: 4;
    }
    .rc-crest i {
        display: block;
        font-size: var(--crest-icon);
        line-height: 1;
    }

    /* Orbit is driven by GSAP on desktop (see onMount) so scroll velocity can
       speed it up; mobile keeps the card ring static to stay light. */
    @media (prefers-reduced-motion: reduce) {
        .henshin-carousel { animation: none; }
    }

    @media (max-width: 1279px) {
        .henshin-carousel {
            --ring-r: 224px;
            --cw: 60px;
            --ch: 86px;
            --icon-size: 25px;
            --crest-icon: 9px;
            --name-size: 5.6px;
            --ride-size: 3.8px;
        }
    }
    @media (max-width: 1023px) {
        .henshin-carousel {
            --ring-r: 196px;
            --cw: 52px;
            --ch: 75px;
            --icon-size: 22px;
            --crest-icon: 8px;
            --name-size: 5px;
            --ride-size: 3.4px;
        }
    }
    @media (max-width: 860px) {
        .henshin-scene { top: 56%; }
        .henshin-carousel {
            --ring-r: 160px;
            --cw: 44px;
            --ch: 63px;
            --icon-size: 18px;
            --crest-icon: 7px;
            --name-size: 4px;
            --ride-size: 3px;
        }
    }
    @media (max-width: 420px) {
        .henshin-carousel {
            --ring-r: 152px;
            --cw: 41px;
            --ch: 59px;
            --icon-size: 17px;
            --crest-icon: 6.5px;
            --name-size: 3.7px;
            --ride-size: 2.7px;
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
