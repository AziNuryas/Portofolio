<script>
    import { ArrowRight } from 'lucide-svelte';

    const services = [
        { id: '01', title: 'Fullstack Web Dev',  desc: 'Arsitektur backend scalable (Laravel/Node) + frontend responsif premium (React/Svelte). End-to-end.', accent: '#7c3aed', border: 'rgba(124,58,237,0.3)' },
        { id: '02', title: 'Mobile Apps',         desc: 'Android & iOS native-feeling dengan React Native. Performa luar biasa, UI premium berkelas.', accent: '#0891b2', border: 'rgba(8,145,178,0.3)' },
        { id: '03', title: 'UI/UX Design',        desc: 'Design system di Figma: typography, hierarki visual, user experience award-winner level.', accent: '#db2777', border: 'rgba(219,39,119,0.3)' },
        { id: '04', title: 'Backend & DevOps',    desc: 'RESTful API, database SQL/NoSQL, CI/CD pipeline, dan server deployment ke VPS/Vercel.', accent: '#059669', border: 'rgba(5,150,105,0.3)' },
    ];
</script>

<section id="services" class="py-32 relative overflow-hidden transition-colors duration-500 bg-transparent">
    <!-- Soft ambient glow only -->
    <div class="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full pointer-events-none transition-colors duration-500 opacity-60 dark:opacity-100" style="background: radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 65%); filter: blur(90px);"></div>

    <div class="container mx-auto px-6 lg:px-12 relative z-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

            <!-- Left label -->
            <div class="lg:col-span-4 gsap-reveal">
                <div class="sec-line"><span>Specialties</span></div>
                <h2 class="font-outfit font-black tracking-tight leading-none text-slate-900 dark:text-white transition-colors duration-500" style="font-size: clamp(2.5rem, 4.5vw, 4rem);">
                    My Expert<br><span class="grad-emerald-cyan italic font-mono font-medium" style="font-size: 0.75em;">ise</span>
                </h2>
                <p class="text-sm leading-relaxed mt-6 max-w-xs text-slate-600 dark:text-slate-400 transition-colors">
                    Membangun jembatan digital antara imajinasi liar dan kenyataan teknis — baris demi baris, piksel demi piksel.
                </p>
            </div>

            <!-- Right list -->
            <div class="lg:col-span-8 flex flex-col">
                {#each services as svc}
                <div class="gsap-reveal group relative flex gap-6 md:gap-12 pb-10 mb-10 items-start border-b border-slate-200 dark:border-white/10 transition-colors duration-500 hover:border-transparent dark:hover:border-transparent">

                    <!-- Hover vertical accent -->
                    <div class="absolute left-[-8px] md:left-[-16px] top-0 bottom-0 w-[2px] scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top rounded-full pointer-events-none"
                        style="background: linear-gradient(to bottom, {svc.accent}, transparent);"></div>

                    <!-- Number -->
                    <div class="font-mono text-sm font-bold pt-2 shrink-0 w-8 text-slate-400 dark:text-slate-500 transition-colors">{svc.id}</div>

                    <!-- Content -->
                    <div class="flex-1 min-w-0">
                        <h3 class="font-outfit text-2xl md:text-3xl font-black mb-3 group-hover:translate-x-2 transition-transform duration-300 text-slate-900 dark:text-white transition-colors">
                            {svc.title}
                        </h3>
                        <p class="text-sm leading-relaxed max-w-lg transition-colors duration-300 text-slate-600 dark:text-slate-400">
                            {svc.desc}
                        </p>
                    </div>

                    <!-- Icon -->
                    <div class="shrink-0 hidden md:flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300 border border-slate-200 dark:border-white/10 group-hover:border-transparent bg-slate-50 dark:bg-slate-900/50 group-hover:bg-slate-100 dark:group-hover:bg-slate-800"
                        style="--hover-border: {svc.border};">
                        <ArrowRight size={17} class="group-hover:-rotate-45 transition-transform duration-300" style="color: {svc.accent};" />
                    </div>
                </div>
                {/each}
            </div>
        </div>
    </div>
</section>
