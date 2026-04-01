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

<section id="home" class="hero-wrap min-h-[100svh] flex items-center relative overflow-hidden" style="padding-top: 60px;">

    <!-- ✨ Premium Ambient Orbs ✨ -->
    <div class="absolute top-[-5%] left-[-5%] w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] bg-violet-600/30 dark:bg-violet-600/20 rounded-full blur-[120px] mix-blend-screen opacity-50 dark:opacity-60 pointer-events-none animate-[pulse_6s_ease-in-out_infinite]"></div>
    <div class="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] max-w-[500px] max-h-[500px] bg-cyan-600/30 dark:bg-cyan-600/15 rounded-full blur-[100px] mix-blend-screen opacity-50 dark:opacity-60 pointer-events-none animate-[pulse_8s_ease-in-out_infinite_2s]"></div>

    <div class="container mx-auto px-6 md:px-12 lg:px-16 flex flex-col lg:flex-row items-center justify-between z-10 relative lg:mt-0 pb-16 lg:pb-0">

        <!-- ── LEFT CONTENT ── -->
        <div class="relative w-full lg:w-[55%] flex flex-col justify-center text-center lg:text-left pt-12 pb-10 lg:py-20 lg:pt-24 order-2 lg:order-1">
            
            <div class="mb-6 lg:mb-8 w-max mx-auto lg:mx-0 gsap-reveal flex items-center gap-2 bg-white/70 dark:bg-white/5 backdrop-blur-md border border-slate-200/80 dark:border-white/10 px-4 py-2 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.04)] dark:shadow-none hover:border-violet-300 dark:hover:border-violet-500/50 transition-colors">
                <span class="pulse-dot"></span> <span class="font-mono text-[10px] font-bold tracking-[0.2em] uppercase text-slate-700 dark:text-slate-300">Available For Hire</span>
            </div>

            <!-- Main Name -->
            <div class="gsap-reveal mb-5 lg:mb-6 flex flex-col relative z-20 group">
                <div class="font-mono text-xs mb-3 lg:mb-4 tag-comment hidden lg:block opacity-60 ml-2">&lt;h1 class="premium-title"&gt;</div>
                <h1 class="font-outfit font-black leading-[0.85] tracking-tighter drop-shadow-sm transition-all duration-700 group-hover:drop-shadow-xl" style="font-size: clamp(3.2rem, 8vw, 7.5rem);">
                    <span class="text-slate-900 dark:text-slate-100 block opacity-90 transition-transform duration-700 group-hover:translate-x-2">Hai, Saya</span>
                    <span class="grad-multi block mt-1 transition-transform duration-700 group-hover:translate-x-4">Azi Nuryas.</span>
                </h1>
                <div class="font-mono text-xs mt-4 tag-comment hidden lg:block opacity-60 ml-2">&lt;/h1&gt;</div>
            </div>

            <!-- Typing effect Premium Widget -->
            <div class="flex items-center justify-center lg:justify-start gap-3 font-mono text-[13px] lg:text-base mb-8 lg:mb-10 gsap-reveal h-[38px] lg:h-[44px] z-20 bg-slate-100/80 dark:bg-[#080d1a]/80 backdrop-blur-md w-max mx-auto lg:mx-0 px-5 lg:px-6 rounded-2xl border border-slate-200/80 dark:border-white/5 shadow-inner transition-colors duration-500 hover:border-emerald-300 dark:hover:border-emerald-500/30">
                <span class="text-emerald-500 font-bold">~%</span>
                <span class="text-slate-800 dark:text-slate-200 font-semibold whitespace-nowrap tracking-tight">{typedText}</span>
                <span class="caret"></span>
            </div>

            <!-- Desc -->
            <p class="leading-relaxed text-[15px] lg:text-[17px] max-w-[540px] mx-auto lg:mx-0 mb-10 lg:mb-12 gsap-reveal z-20 font-medium text-slate-600 dark:text-slate-400">
                Mahasiswa <strong class="text-slate-900 dark:text-slate-100 relative inline-block group cursor-default">Politeknik Negeri Indramayu<span class="absolute bottom-0 left-0 w-full h-[2px] bg-violet-500/40 group-hover:h-full group-hover:bg-violet-500/10 transition-all duration-300 -z-10"></span></strong> — RPL Semester 6. 
                Membuat <span class="font-bold text-violet-600 dark:text-violet-400">produk digital interaktif</span> dengan menggabungkan komputasi backend yang tangguh dan estetik UI <i>award-winning</i>.
            </p>

            <!-- Mini stats box glass bento -->
            <div class="grid grid-cols-3 gap-3 md:gap-4 mb-10 w-full max-w-[480px] mx-auto lg:mx-0 gsap-reveal z-20">
                {#each [['50+','Projects'],['3+','Yrs Exp'],['∞','Commits']] as [n, l]}
                <div class="group/stat relative px-4 py-4 lg:py-5 flex flex-col justify-center items-center rounded-2xl lg:rounded-[24px] bg-white/60 dark:bg-[#0f172a]/40 border border-slate-200/60 dark:border-white/5 hover:border-violet-300 dark:hover:border-violet-500/30 shadow-lg shadow-black/[0.03] dark:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-500 md:hover:-translate-y-2 backdrop-blur-md overflow-hidden cursor-default">
                    <div class="absolute inset-0 bg-gradient-to-tr from-violet-500/0 via-transparent to-transparent group-hover/stat:from-violet-500/10 dark:group-hover/stat:from-violet-500/20 transition-colors duration-500"></div>
                    <div class="font-outfit font-black text-2xl lg:text-3xl text-slate-800 dark:text-white leading-none mb-1 group-hover/stat:text-violet-600 dark:group-hover/stat:text-violet-400 transition-colors duration-300 relative z-10">{n}</div>
                    <div class="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 relative z-10">{l}</div>
                </div>
                {/each}
            </div>

            <!-- BTNs -->
            <div class="flex gap-4 flex-col sm:flex-row items-center justify-center lg:justify-start gsap-reveal z-20 w-full sm:w-auto">
                <a href="#contact" class="btn-primary group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-[13px] tracking-wide text-white relative overflow-hidden transition-all duration-500 w-full sm:w-auto shadow-[0_10px_30px_-10px_rgba(124,58,237,0.6)] hover:shadow-[0_20px_40px_-15px_rgba(124,58,237,0.8)]">
                    <span class="btn-shine"></span>
                    <Zap size={16} fill="currentColor" class="group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300" /> Hire Me
                </a>
                <a href="#projects" class="btn-outline group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-[13px] tracking-wide transition-all duration-500 w-full sm:w-auto">
                    My Work <ArrowDownRight size={17} class="group-hover:rotate-[-45deg] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                </a>
            </div>
        </div>

        <!-- ── RIGHT EDITORIAL PHOTO ── -->
        <div class="w-full lg:w-[45%] flex justify-center lg:justify-end gsap-reveal mt-6 lg:mt-0 relative z-20 order-1 lg:order-2 px-4 lg:px-0">
            <div class="photo-frame relative w-full sm:w-[340px] lg:w-[440px] aspect-[4/5] rounded-[2.5rem] lg:rounded-[3.5rem] overflow-hidden border border-slate-200/80 dark:border-white/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] dark:shadow-[0_30px_80px_-20px_rgba(124,58,237,0.3)] bg-slate-100 dark:bg-[#0b1222] group lg:hover:-translate-y-3 transition-all duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)]">

                <!-- Inner soft gradient over image -->
                <div class="absolute inset-0 bg-gradient-to-t from-slate-200 via-transparent to-transparent dark:from-[#0b1120] dark:via-transparent z-10 mix-blend-multiply opacity-50 dark:opacity-80 pointer-events-none transition-opacity duration-700 group-hover:opacity-20 dark:group-hover:opacity-40"></div>

                <!-- Floating highlight rim -->
                <div class="absolute inset-0 rounded-[2.5rem] lg:rounded-[3.5rem] border-2 border-white/60 dark:border-white/5 pointer-events-none z-20 transition-colors duration-700 group-hover:border-violet-300/50 dark:group-hover:border-violet-500/30"></div>

                <!-- Actual Photo -->
                <img src="/guweh.jpeg" alt="Azi Nuryas" class="relative w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-[1.2s] ease-[cubic-bezier(0.25,1,0.5,1)] filter grayscale-[10%] group-hover:grayscale-0" />
                
                <!-- Floating Glass Stickers (Responsive positioning) -->
                <div class="absolute top-8 lg:top-12 -left-2 lg:-left-6 rotate-[-6deg] z-30 group-hover:-rotate-[-12deg] group-hover:-translate-y-2 transition-transform duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)]">
                    <div class="flex items-center gap-2 px-4 py-2 font-mono text-[9px] lg:text-[10px] font-bold tracking-[0.15em] text-violet-700 dark:text-violet-300 rounded-full border border-violet-200 dark:border-violet-500/30 bg-white/95 dark:bg-[#1a253c]/90 backdrop-blur-md shadow-[0_10px_30px_-10px_rgba(124,58,237,0.3)] pointer-events-none">
                        ✦ Vibe Coder
                    </div>
                </div>
                
                <div class="absolute bottom-12 lg:bottom-16 -right-2 lg:-right-6 rotate-[4deg] z-30 group-hover:rotate-[8deg] group-hover:translate-x-2 transition-transform duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)]">
                    <div class="flex items-center gap-2 px-4 py-2 font-mono text-[9px] lg:text-[10px] font-bold tracking-[0.15em] text-cyan-700 dark:text-cyan-300 rounded-full border border-cyan-200 dark:border-cyan-500/30 bg-white/95 dark:bg-[#1a253c]/90 backdrop-blur-md shadow-[0_10px_30px_-10px_rgba(8,145,178,0.3)] pointer-events-none">
                        $ dev --premium
                    </div>
                </div>
            </div>
        </div>
    </div>

</section>

<style>
    .tag-comment { color: #a78bfa; }
    .caret { display: inline-block; width: 3px; height: 16px; background: #10b981; animation: blink 1s step-end infinite; }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

    .pulse-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #10b981; animation: pulse 2s ease-in-out infinite; box-shadow: 0 0 12px rgba(16,185,129,0.8); }
    @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.4); box-shadow: 0 0 16px rgba(16,185,129,0.9)} }

    .btn-primary { background: linear-gradient(135deg, #7c3aed, #4f46e5); }
    .btn-primary:hover { transform: translateY(-3px) scale(1.02); }
    .btn-shine { position: absolute; inset: 0; border-radius: 999px; transition: background 0.3s; }
    .btn-primary:hover .btn-shine { background: rgba(255,255,255,0.12); }
    
    .btn-outline { border: 1.5px solid rgba(124,58,237,0.3); color: #7c3aed; background: rgba(255,255,255,0.8); backdrop-filter: blur(10px); }
    :global(.dark) .btn-outline { border-color: rgba(167,139,250,0.3); color: #a78bfa; background: rgba(255,255,255,0.05); }
    .btn-outline:hover { transform: translateY(-3px); box-shadow: 0 10px 30px -10px rgba(124,58,237,0.2); border-color: rgba(124,58,237,0.6); }
    :global(.dark) .btn-outline:hover { background: rgba(167,139,250,0.15); border-color: rgba(167,139,250,0.6); }

    :global(.dark) .photo-frame {
        box-shadow: 0 20px 60px -10px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05);
    }
</style>
