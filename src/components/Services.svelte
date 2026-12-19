<script>
    import { ArrowRight, Code2, Smartphone, PenTool, Database } from 'lucide-svelte';

    const services = [
        { 
            id: '01', title: 'Fullstack Web Dev', desc: 'Arsitektur backend scalable (Laravel/Node) + frontend responsif premium (React/Svelte). End-to-end.', 
            icon: Code2, tw: {
                glow: 'via-violet-500', border: 'hover:border-violet-500/50', shadow: 'hover:shadow-[0_20px_40px_-15px_rgba(124,58,237,0.35)]',
                text: 'text-violet-500', bg: 'group-hover:bg-violet-50 dark:group-hover:bg-violet-500/20',
                borderGlow: 'group-hover:border-violet-300 dark:group-hover:border-violet-500/50',
                textHov: 'group-hover:text-violet-600 dark:group-hover:text-violet-400',
                btnHov: 'group-hover:bg-violet-600 group-hover:border-violet-600',
                accentHex: '#7c3aed'
            }
        },
        { 
            id: '02', title: 'Mobile Apps', desc: 'Android & iOS native-feeling dengan React Native. Performa luar biasa, UI premium berkelas.', 
            icon: Smartphone, tw: {
                glow: 'via-cyan-500', border: 'hover:border-cyan-500/50', shadow: 'hover:shadow-[0_20px_40px_-15px_rgba(6,182,212,0.35)]',
                text: 'text-cyan-500', bg: 'group-hover:bg-cyan-50 dark:group-hover:bg-cyan-500/20',
                borderGlow: 'group-hover:border-cyan-300 dark:group-hover:border-cyan-500/50',
                textHov: 'group-hover:text-cyan-600 dark:group-hover:text-cyan-400',
                btnHov: 'group-hover:bg-cyan-600 group-hover:border-cyan-600',
                accentHex: '#0891b2'
            }
        },
        { 
            id: '03', title: 'UI/UX Design', desc: 'Design system di Figma: typography, hierarki visual, user experience award-winner level.', 
            icon: PenTool, tw: {
                glow: 'via-pink-500', border: 'hover:border-pink-500/50', shadow: 'hover:shadow-[0_20px_40px_-15px_rgba(236,72,153,0.35)]',
                text: 'text-pink-500', bg: 'group-hover:bg-pink-50 dark:group-hover:bg-pink-500/20',
                borderGlow: 'group-hover:border-pink-300 dark:group-hover:border-pink-500/50',
                textHov: 'group-hover:text-pink-600 dark:group-hover:text-pink-400',
                btnHov: 'group-hover:bg-pink-600 group-hover:border-pink-600',
                accentHex: '#db2777'
            }
        },
        { 
            id: '04', title: 'Backend & DevOps', desc: 'RESTful API, database SQL/NoSQL, CI/CD pipeline, dan server deployment ke VPS/Vercel.', 
            icon: Database, tw: {
                glow: 'via-emerald-500', border: 'hover:border-emerald-500/50', shadow: 'hover:shadow-[0_20px_40px_-15px_rgba(16,185,129,0.35)]',
                text: 'text-emerald-500', bg: 'group-hover:bg-emerald-50 dark:group-hover:bg-emerald-500/20',
                borderGlow: 'group-hover:border-emerald-300 dark:group-hover:border-emerald-500/50',
                textHov: 'group-hover:text-emerald-600 dark:group-hover:text-emerald-400',
                btnHov: 'group-hover:bg-emerald-600 group-hover:border-emerald-600',
                accentHex: '#059669'
            }
        }
    ];
</script>

<section id="services" class="py-20 md:py-32 relative overflow-hidden transition-colors duration-500 bg-transparent">
    <!-- Soft ambient glow -->
    <div class="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full pointer-events-none transition-colors duration-500 opacity-40 dark:opacity-70 will-change-transform" style="background: radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%); transform: translate3d(0,0,0);"></div>

    <div class="container mx-auto px-6 lg:px-12 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

            <!-- Left label -->
            <div class="lg:col-span-4 gsap-reveal">
                <div class="sec-line"><span>Specialties</span></div>
                <h2 class="font-outfit font-black tracking-tight leading-none text-slate-900 dark:text-white transition-colors duration-500" style="font-size: clamp(2.5rem, 4.5vw, 4rem);">
                    My Expert<br><span class="grad-emerald-cyan italic font-mono font-medium" style="font-size: 0.75em;">ise</span>
                </h2>
                <p class="text-sm leading-relaxed mt-6 max-w-xs text-slate-700 dark:text-slate-300 transition-colors">
                    Membangun jembatan digital antara imajinasi liar dan kenyataan teknis — baris demi baris, piksel demi piksel.
                </p>
            </div>

            <!-- Right list (Premium Thick Cards) -->
            <div class="lg:col-span-8 flex flex-col gap-6">
                {#each services as svc}
                <div class="gsap-reveal group relative p-6 md:p-8 rounded-[28px] overflow-hidden bg-white/80 dark:bg-[#0c1222]/85 border border-slate-200/80 dark:border-white/10 transition-all duration-[700ms] {svc.tw.border} hover:-translate-y-2 {svc.tw.shadow} backdrop-blur-sm cursor-default shadow-sm hover:shadow-lg dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
                    
                    <!-- Core Edge Highlight (Left gradient bar) -->
                    <div class="absolute left-0 top-0 bottom-0 w-[4px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                         style="background: linear-gradient(to bottom, {svc.tw.accentHex}, transparent);"></div>

                    <!-- Glowing ambient background on hover -->
                    <div class="absolute inset-0 opacity-0 group-hover:opacity-10 dark:group-hover:opacity-20 transition-opacity duration-[800ms] pointer-events-none bg-gradient-to-tr from-transparent {svc.tw.glow} to-transparent mix-blend-soft-light"></div>

                    <!-- Heavy giant background icon -->
                    <div class="absolute -right-8 -bottom-10 opacity-[0.03] dark:opacity-[0.04] group-hover:opacity-10 dark:group-hover:opacity-20 transform group-hover:-rotate-12 group-hover:scale-110 transition-all duration-[800ms] {svc.tw.text} pointer-events-none">
                        <svelte:component this={svc.icon} size={220} strokeWidth={1.5} />
                    </div>

                    <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-12 w-full">
                         <!-- Left info portion -->
                         <div class="flex items-start gap-4 md:gap-6 w-full">
                             <!-- Glowing Floating Icon -->
                             <div class="shrink-0 flex items-center justify-center w-14 h-14 rounded-2xl backdrop-blur-sm bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 transition-all duration-500 shadow-lg group-hover:-translate-y-1 {svc.tw.bg} {svc.tw.borderGlow}">
                                 <svelte:component this={svc.icon} size={24} class="text-slate-500 dark:text-slate-400 transition-colors duration-500 {svc.tw.textHov}" />
                             </div>
                             
                             <!-- Text Block -->
                             <div class="flex-1 min-w-0">
                                  <div class="font-mono text-[9px] uppercase tracking-[0.25em] {svc.tw.text} dark:{svc.tw.text} opacity-70 font-bold mb-1.5 transition-colors">
                                      Capability {svc.id}
                                  </div>
                                  <h3 class="font-outfit text-2xl md:text-3xl font-black mb-3 text-slate-900 dark:text-white transition-colors duration-500 group-hover:tracking-wide">
                                      {svc.title}
                                  </h3>
                                  <p class="text-sm leading-relaxed text-slate-700 dark:text-slate-300 transition-colors">
                                      {svc.desc}
                                  </p>
                             </div>
                         </div>
                         
                         <!-- Desktop Corner Arrow Link / Badge -->
                         <div class="hidden md:flex shrink-0 w-14 h-14 rounded-full border border-slate-300 dark:border-white/10 items-center justify-center bg-transparent transition-all duration-500 transform group-hover:rotate-[-45deg] group-hover:scale-110 {svc.tw.btnHov} text-slate-500 dark:text-slate-400 group-hover:text-white shadow-sm overflow-hidden relative">
                             <!-- Ripple sweep -->
                             <div class="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                             <ArrowRight size={22} class="relative z-10" />
                         </div>
                    </div>
                </div>
                {/each}
            </div>
        </div>
    </div>
</section>
