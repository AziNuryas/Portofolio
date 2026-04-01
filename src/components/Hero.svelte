<script>
    import { onMount } from 'svelte';
    import { ArrowDownRight, Zap } from 'lucide-svelte';

    let typedText = '';
    let roleIdx = 0, charIdx = 0, isDeleting = false;
    const roles = ['Full-Stack Developer', 'UI/UX Designer', 'Vibe Coder', 'React Native Dev', 'Laravel Engineer'];

    onMount(() => {
        function typeLoop() {
            const current = roles[roleIdx];
            if (!isDeleting) {
                typedText = current.slice(0, ++charIdx);
                if (charIdx === current.length) { isDeleting = true; setTimeout(typeLoop, 2200); return; }
            } else {
                typedText = current.slice(0, --charIdx);
                if (charIdx === 0) { isDeleting = false; roleIdx = (roleIdx + 1) % roles.length; }
            }
            setTimeout(typeLoop, isDeleting ? 32 : 68);
        }
        typeLoop();
    });
</script>

<section id="home" class="hero-wrap min-h-screen flex items-center relative overflow-hidden" style="padding-top: 80px;">

    <div class="container mx-auto px-6 md:px-12 lg:px-16 flex flex-col lg:flex-row items-center justify-between z-10 relative">

        <!-- ── LEFT CONTENT ── -->
        <div class="relative w-full lg:w-[55%] flex flex-col justify-center text-center lg:text-left pt-10 pb-16 lg:py-16">
            
            <div class="premium-badge mb-8 lg:mb-10 w-max mx-auto lg:mx-0 gsap-reveal">
                <span class="pulse-dot"></span> Available for Hire
            </div>

            <!-- Main Name -->
            <div class="gsap-reveal mb-5 lg:mb-6 flex flex-col relative z-20">
                <div class="font-mono text-xs mb-2 lg:mb-3 tag-comment hidden lg:block">&lt;h1&gt;</div>
                <h1 class="font-outfit font-black leading-[0.9] tracking-tighter" style="font-size: clamp(4rem, 8vw, 9rem);">
                    <span class="grad-multi block">Azi</span>
                    <span class="text-slate-900 dark:text-slate-100 block">Nuryas</span>
                </h1>
                <div class="font-mono text-xs mt-3 tag-comment hidden lg:block">&lt;/h1&gt;</div>
            </div>

            <!-- Typing effect -->
            <div class="flex items-center justify-center lg:justify-start gap-2 font-mono text-[13px] lg:text-sm mb-8 lg:mb-10 gsap-reveal h-6 z-20">
                <span class="tag-comment">~$</span>
                <span class="grad-multi font-bold whitespace-nowrap">{typedText}</span>
                <span class="caret"></span>
            </div>

            <!-- Desc -->
            <p class="leading-relaxed text-[15px] lg:text-[16px] max-w-[480px] mx-auto lg:mx-0 mb-10 lg:mb-12 gsap-reveal z-20 font-medium text-slate-700 dark:text-slate-300">
                Mahasiswa <strong class="text-slate-900 dark:text-slate-100">Politeknik Negeri Indramayu</strong> — RPL Semester 6.
                Crafting <span class="font-bold text-violet-600 dark:text-violet-400">premium digital products</span> dengan clean code & award-winning UI.
            </p>

            <!-- Mini stats box -->
            <div class="flex gap-3 mb-10 gsap-reveal z-20 max-w-[450px] mx-auto lg:mx-0">
                {#each [['50+','Projects'],['3+','Yrs Exp'],['∞','Commits']] as [n, l]}
                <div class="bento-card px-4 py-3.5 flex-1 relative min-w-0 text-center transition-transform hover:-translate-y-1">
                    <div class="font-outfit font-black text-xl lg:text-2xl grad-multi leading-none mb-1">{n}</div>
                    <div class="font-mono text-[9px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">{l}</div>
                </div>
                {/each}
            </div>

            <!-- BTNs -->
            <div class="flex gap-4 flex-col sm:flex-row items-center justify-center lg:justify-start gsap-reveal z-20">
                <a href="#contact" class="btn-primary group inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-[13px] tracking-wide text-white relative overflow-hidden transition-all duration-300 w-full sm:w-auto shadow-lg shadow-violet-500/25">
                    <span class="btn-shine"></span>
                    <Zap size={16} fill="currentColor" /> Hire Me
                </a>
                <a href="#projects" class="btn-outline group inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-[13px] tracking-wide transition-all w-full sm:w-auto">
                    My Work <ArrowDownRight size={17} class="group-hover:rotate-45 group-hover:scale-110 transition-all duration-300" />
                </a>
            </div>
        </div>

        <!-- ── RIGHT EDITORIAL PHOTO ── -->
        <div class="hidden lg:flex w-[40%] justify-end gsap-reveal">
            <div class="photo-frame relative w-[420px] aspect-[4/5] rounded-[3rem] overflow-hidden border border-slate-200/60 dark:border-white/10 shadow-2xl shadow-slate-300 dark:shadow-violet-900/20 bg-white dark:bg-[#151e32] group">

                <!-- Inner soft gradient -->
                <div class="absolute inset-0 bg-gradient-to-t from-slate-200 to-transparent dark:from-[#0b1120] dark:to-transparent z-10 mix-blend-multiply opacity-50 dark:opacity-80 pointer-events-none"></div>

                <!-- Floating highlight rim -->
                <div class="absolute inset-0 rounded-[3rem] border-2 border-white/40 dark:border-white/5 pointer-events-none z-20"></div>

                <img src="/guweh.jpeg" alt="Azi Nuryas" class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] filter grayscale-[10%]" />
                
                <!-- Floating Glass Stickers -->
                <div class="absolute top-10 -left-6 rotate-[-6deg]">
                    <div class="flex items-center gap-2 px-4 py-2 font-mono text-[10px] font-bold tracking-widest text-violet-700 dark:text-violet-300 rounded-full border border-violet-200 dark:border-violet-500/30 bg-white/95 dark:bg-[#1a253c]/90 backdrop-blur-md shadow-lg">
                        ✦ Vibe Coder
                    </div>
                </div>
                
                <div class="absolute bottom-16 -right-5 rotate-[4deg]">
                    <div class="flex items-center gap-2 px-4 py-2 font-mono text-[10px] font-bold tracking-widest text-cyan-700 dark:text-cyan-300 rounded-full border border-cyan-200 dark:border-cyan-500/30 bg-white/95 dark:bg-[#1a253c]/90 backdrop-blur-md shadow-lg">
                        $ dev --premium
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Scroll Indicator -->
    <a href="#about" class="absolute bottom-8 left-1/2 -translate-x-1/2 lg:left-10 lg:translate-x-0 z-20 flex items-center gap-3 group">
        <div class="rounded-full w-[16px] h-[26px] flex justify-center py-1 border border-slate-300 dark:border-slate-600 group-hover:border-violet-500">
            <div class="w-[3px] h-[5px] rounded-full bg-slate-400 dark:bg-slate-500 group-hover:bg-violet-500 animate-[scD_2s_infinite]"></div>
        </div>
        <span class="font-mono text-[9px] font-bold uppercase tracking-widest text-slate-600 dark:text-slate-400">Scroll down</span>
    </a>
</section>

<style>
    .tag-comment { color: #a78bfa; }
    .caret { display: inline-block; width: 2px; height: 14px; background: #7c3aed; animation: blink 1s step-end infinite; }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

    .pulse-dot { display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: #10b981; animation: pulse 2s ease-in-out infinite; box-shadow: 0 0 10px rgba(16,185,129,0.8); }
    @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.4)} }

    .btn-primary { background: linear-gradient(135deg, #7c3aed, #4f46e5); }
    .btn-primary:hover { box-shadow: 0 15px 35px rgba(124,58,237,0.4); transform: translateY(-3px); }
    .btn-shine { position: absolute; inset: 0; border-radius: 999px; transition: background 0.3s; }
    .btn-primary:hover .btn-shine { background: rgba(255,255,255,0.12); }
    
    .btn-outline { border: 1px solid rgba(124,58,237,0.3); color: #7c3aed; background: rgba(255,255,255,0.8); }
    :global(.dark) .btn-outline { border-color: rgba(167,139,250,0.3); color: #a78bfa; background: rgba(255,255,255,0.05); }
    .btn-outline:hover { transform: translateY(-3px); }
    :global(.dark) .btn-outline:hover { background: rgba(167,139,250,0.15); border-color: rgba(167,139,250,0.6); }

    @keyframes scD { 0%{transform:translateY(0);opacity:1} 75%{transform:translateY(8px);opacity:0} 100%{transform:translateY(0);opacity:0} }

    :global(.dark) .photo-frame {
        box-shadow: 0 20px 60px -10px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05);
    }
</style>
