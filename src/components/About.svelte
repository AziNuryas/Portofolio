<script>
    import { onMount } from 'svelte';
    import { MapPin, Briefcase, GraduationCap, ArrowUpRight, Zap, Headphones, Film, Code2, Globe, Fingerprint, Sparkles, Smartphone } from 'lucide-svelte';

    // Fallback: ensure bento cards are visible if GSAP misses them (client:visible hydration)
    onMount(() => {
        const items = document.querySelectorAll('#about .gsap-stagger-item');
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach(e => {
                    if (e.isIntersecting) {
                        const el = e.target;
                        if (parseFloat(getComputedStyle(el).opacity) < 0.1) {
                            el.style.transition = 'opacity 0.6s cubic-bezier(0.22,1,0.36,1), transform 0.6s cubic-bezier(0.22,1,0.36,1)';
                            el.style.opacity = '1';
                            el.style.transform = 'translateY(0) scale(1)';
                        }
                        io.unobserve(el);
                    }
                });
            },
            { threshold: 0.03 }
        );
        const timer = setTimeout(() => { items.forEach(item => io.observe(item)); }, 600);
        return () => { clearTimeout(timer); io.disconnect(); };
    });

    const hobbies = [
        { icon: Headphones, label: 'Music', desc: 'Lo-fi & Focus Beats', accent: 'violet' },
        { icon: Film, label: 'Nonton', desc: 'Movies & Anime Series', accent: 'cyan' },
        { icon: Code2, label: 'Open Source', desc: 'Building & Exploring', accent: 'emerald' },
        { icon: Smartphone, label: 'Oprek OS', desc: 'Custom ROM & Rooting', accent: 'amber' }
    ];

    const accentMap = {
        violet:  { bg: 'bg-violet-50 dark:bg-violet-900/20', border: 'border-violet-200 dark:border-violet-500/20', text: 'text-violet-600 dark:text-violet-400 group-hover:text-violet-600 group-hover:dark:text-violet-400', iconBg: 'bg-violet-100 dark:bg-violet-800/30', glow: 'from-violet-500/40' },
        amber:   { bg: 'bg-amber-50 dark:bg-amber-900/20', border: 'border-amber-200 dark:border-amber-500/20', text: 'text-amber-600 dark:text-amber-400 group-hover:text-amber-600 group-hover:dark:text-amber-400', iconBg: 'bg-amber-100 dark:bg-amber-800/30', glow: 'from-amber-500/40' },
        cyan:    { bg: 'bg-cyan-50 dark:bg-cyan-900/20', border: 'border-cyan-200 dark:border-cyan-500/20', text: 'text-cyan-600 dark:text-cyan-400 group-hover:text-cyan-600 group-hover:dark:text-cyan-400', iconBg: 'bg-cyan-100 dark:bg-cyan-800/30', glow: 'from-cyan-500/40' },
        pink:    { bg: 'bg-pink-50 dark:bg-pink-900/20', border: 'border-pink-200 dark:border-pink-500/20', text: 'text-pink-600 dark:text-pink-400 group-hover:text-pink-600 group-hover:dark:text-pink-400', iconBg: 'bg-pink-100 dark:bg-pink-800/30', glow: 'from-pink-500/40' },
        emerald: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', border: 'border-emerald-200 dark:border-emerald-500/20', text: 'text-emerald-600 dark:text-emerald-400 group-hover:text-emerald-600 group-hover:dark:text-emerald-400', iconBg: 'bg-emerald-100 dark:bg-emerald-800/30', glow: 'from-emerald-500/40' },
        orange:  { bg: 'bg-orange-50 dark:bg-orange-900/20', border: 'border-orange-200 dark:border-orange-500/20', text: 'text-orange-600 dark:text-orange-400 group-hover:text-orange-600 group-hover:dark:text-orange-400', iconBg: 'bg-orange-100 dark:bg-orange-800/30', glow: 'from-orange-500/40' },
    };

    const expertise = [
        { label: 'Full-Stack Web' },
        { label: 'Mobile App' },
        { label: 'Backend & DevOps' },
        { label: 'AI-Assisted Dev' },
        { label: 'System Design' },
    ];
</script>

<section id="about" class="py-20 md:py-32 relative overflow-hidden">

    <div class="container mx-auto px-6 lg:px-12 relative z-10">

        <!-- Section Header -->
        <div class="mb-20 gsap-reveal">
            <div class="sec-line"><span>Behind The Screen</span></div>
            <h2 class="font-outfit font-black leading-[1.05] tracking-tight text-slate-900 dark:text-white" style="font-size: clamp(2.8rem, 5.5vw, 5rem);">
                About <span class="grad-violet-cyan italic font-mono font-medium" style="font-size: 0.8em;">Me</span>
            </h2>
        </div>

        <!-- Bento Grid -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-5 gsap-stagger-group">

            <!-- BIO CARD: 8 cols -->
            <div class="md:col-span-8 bento-card p-8 md:p-10 gsap-stagger-item relative group min-h-[320px] overflow-hidden">
                <div class="absolute top-0 right-0 w-72 h-72 rounded-full pointer-events-none opacity-50" style="background: radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%);"></div>

                <!-- Top badge only — no icon card -->
                <div class="flex items-center gap-2 mb-7 w-fit px-3 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-900/20">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span class="font-mono text-[10px] font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">Open to Work</span>
                </div>

                <!-- Main headline -->
                <h3 class="font-outfit text-xl md:text-2xl font-bold mb-5 leading-snug text-slate-900 dark:text-white max-w-lg">
                    Mahasiswa teknik informatika yang membangun produk nyata, bukan sekadar proyek akademik.
                </h3>

                <!-- Description prose — professional -->
                <p class="text-sm leading-relaxed mb-6 max-w-2xl text-slate-600 dark:text-slate-400">
                    Saat ini menempuh <span class="font-semibold text-violet-600 dark:text-violet-400">D4 Rekayasa Perangkat Lunak semester 8 (semester akhir)</span> di Politeknik Negeri Indramayu. Sebelumnya telah menyelesaikan internship sebagai Full-Stack Developer di CV. Net Media Komunika pada semester 7. Memiliki latar belakang IPS yang kemudian beralih ke dunia teknologi secara mandiri — dari mempelajari dasar-dasar pemrograman hingga mampu merancang arsitektur sistem, mengelola server, dan menerapkan CI/CD pipeline di lingkungan produksi.
                </p>

                <!-- Expertise chips — text only -->
                <div class="flex flex-wrap gap-2">
                    {#each expertise as ex}
                    <span class="px-3 py-1.5 rounded-full text-[11px] font-semibold font-mono border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300 transition-all duration-200 hover:border-violet-300 dark:hover:border-violet-500/40 hover:text-violet-600 dark:hover:text-violet-400">
                        {ex.label}
                    </span>
                    {/each}
                </div>
            </div>

            <!-- LOCATION: 4 cols -->
            <div class="md:col-span-4 gsap-stagger-item flex flex-col justify-between group relative overflow-hidden rounded-[24px] p-8 bg-black shadow-[0_8px_30px_rgba(0,0,0,0.6)] border border-white/10 hover:border-violet-500/30 transition-all duration-700">
                
                <div class="absolute -top-24 -right-24 w-64 h-64 bg-violet-600/20 rounded-full blur-[40px] group-hover:bg-violet-500/30 transition-colors duration-700"></div>
                <div class="absolute -bottom-24 -left-24 w-64 h-64 bg-cyan-600/10 rounded-full blur-[30px] group-hover:bg-cyan-500/20 transition-colors duration-700"></div>
                <div class="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[glassSweep_2s_ease-in-out] pointer-events-none"></div>

                <div class="flex items-center justify-between relative z-10 w-full mb-8">
                    <div class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                        <MapPin size={12} class="text-violet-400" />
                        <span class="font-mono text-[9px] uppercase tracking-widest font-bold text-slate-300">Location Base</span>
                    </div>
                    <div class="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-sm">
                        <Sparkles size={14} class="text-cyan-400" />
                    </div>
                </div>

                <div class="relative z-10 w-full flex-1 flex flex-col items-start justify-center">
                    <h4 class="font-outfit font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-500 tracking-tight leading-none mb-2" style="font-size: clamp(2.5rem, 4vw, 3.5rem);">
                        Brebes.
                    </h4>
                    <p class="font-mono text-sm uppercase tracking-[0.3em] font-medium text-slate-400 flex items-center gap-2">
                        Indonesia <Globe size={14} class="text-slate-500 opacity-60" />
                    </p>
                </div>

                <div class="relative z-10 w-full mt-10 grid grid-cols-2 gap-3">
                    <div class="col-span-2 p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm flex items-center justify-between group-hover:bg-white/10 transition-colors">
                        <span class="font-mono text-[10px] uppercase tracking-widest text-slate-400">Availability</span>
                        <span class="font-bold text-[11px] flex items-center gap-1.5 text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">
                            <span class="w-1.5 h-1.5 rounded-full animate-pulse bg-emerald-400"></span> Open to Work
                        </span>
                    </div>
                    <div class="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col justify-between group-hover:bg-white/10 transition-colors relative overflow-hidden">
                        <Fingerprint size={32} class="absolute -right-2 -bottom-2 text-white/5" />
                        <span class="font-mono text-[9px] uppercase tracking-widest text-slate-500 mb-2">Since</span>
                        <span class="font-outfit font-bold text-lg text-white">2005</span>
                    </div>
                    <div class="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col justify-between group-hover:bg-white/10 transition-colors">
                        <span class="font-mono text-[9px] uppercase tracking-widest text-slate-500 mb-2">Langs</span>
                        <span class="font-outfit font-bold text-lg text-white">ID, EN</span>
                    </div>
                </div>
            </div>

            <!-- Career: 6 cols -->
            <div class="md:col-span-6 bento-card p-8 gsap-stagger-item group relative overflow-hidden bg-gradient-to-br from-violet-500/5 to-transparent border border-white/5 hover:border-violet-500/40 hover:shadow-[0_8px_30px_rgba(124,58,237,0.15)] transition-all duration-500">
                <div class="absolute -right-24 -top-24 w-56 h-56 bg-violet-600/10 rounded-full blur-[30px] group-hover:bg-violet-600/30 transition-all duration-700 pointer-events-none"></div>
                <div class="relative z-10">
                    <div class="font-mono text-xs uppercase tracking-widest mb-6 flex items-center gap-2 text-slate-500 dark:text-slate-400">
                        <Briefcase size={13} class="text-violet-500" /> Career
                    </div>
                    <div class="flex justify-between items-start mb-2">
                        <h5 class="font-bold text-base text-slate-900 dark:text-white">Full-Stack Developer Intern</h5>
                        <span class="font-mono text-[10px] font-bold px-2 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/40">Selesai</span>
                    </div>
                    <div class="font-mono text-xs mb-4 font-semibold text-violet-600 dark:text-violet-400">CV. Net Media Komunika · 2026</div>
                    <p class="text-sm leading-relaxed mb-6 text-slate-600 dark:text-slate-400">Mengembangkan web enterprise dan mobile cross-platform app untuk klien bisnis nyata. Internship telah selesai pada semester 7.</p>
                    <div class="flex flex-wrap gap-2">
                        {#each ['Laravel', 'React Native', 'MySQL', 'REST API'] as tag}
                        <span class="font-mono text-[11px] px-3 py-1.5 rounded-full font-semibold bg-violet-50 dark:bg-violet-900/30 border border-violet-200 dark:border-violet-500/30 text-violet-700 dark:text-violet-300">{tag}</span>
                        {/each}
                    </div>
                </div>
            </div>

            <!-- Education: 6 cols -->
            <div class="md:col-span-6 bento-card p-8 gsap-stagger-item group relative overflow-hidden bg-gradient-to-br from-cyan-500/5 to-transparent border border-white/5 hover:border-cyan-500/40 hover:shadow-[0_8px_30px_rgba(6,182,212,0.15)] transition-all duration-500">
                <div class="absolute -right-24 -top-24 w-56 h-56 bg-cyan-600/10 rounded-full blur-[30px] group-hover:bg-cyan-600/30 transition-all duration-700 pointer-events-none"></div>
                <div class="relative z-10">
                    <div class="font-mono text-xs uppercase tracking-widest mb-6 flex items-center gap-2 text-slate-500 dark:text-slate-400">
                        <GraduationCap size={13} class="text-cyan-500" /> Education
                    </div>
                    <div class="space-y-6">
                        <div>
                            <div class="flex justify-between items-start mb-1">
                                <h5 class="font-bold text-base text-slate-900 dark:text-white">D4 Teknik Informatika (RPL)</h5>
                                <span class="font-mono text-[10px] font-bold px-2 py-1 rounded-lg bg-cyan-100 dark:bg-cyan-900/40 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/40">'27</span>
                            </div>
                            <div class="font-mono text-xs mb-2 font-semibold text-cyan-600 dark:text-cyan-400">Politeknik Negeri Indramayu</div>
                            <p class="text-xs font-mono text-slate-500 dark:text-slate-400">Semester 8 (Semester Akhir) · IPK 3,5 · Software Arch · Algorithms</p>
                        </div>
                        <div class="pt-5 border-t border-slate-200 dark:border-white/10 group-hover:border-cyan-200 dark:group-hover:border-cyan-500/40 transition-colors">
                            <h5 class="font-bold text-base mb-1 text-slate-600 dark:text-slate-300">SMA Negeri 01 Salem</h5>
                            <div class="font-mono text-xs text-slate-500 dark:text-slate-400">IPS · 2019 – 2023</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- HOBBIES -->
            <div class="md:col-span-12 gsap-stagger-item mt-4">
                <div class="font-mono text-xs uppercase tracking-[0.2em] mb-6 flex items-center gap-2 text-slate-500 dark:text-slate-400 font-bold">
                    <Smartphone size={13} /> Hobbies & Lifestyle
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-row gap-4 min-h-[320px] md:h-[350px] w-full mt-2">
                    {#each hobbies as hobby}
                    {@const a = accentMap[hobby.accent]}
                    <div class="group relative flex-1 min-h-[140px] md:min-h-0 md:hover:flex-[3.5] transition-all duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)] rounded-[24px] overflow-hidden bg-white/80 dark:bg-[#0f172a]/70 shadow-sm hover:shadow-md dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)] border border-slate-200/80 dark:border-white/10 cursor-default backdrop-blur-sm">
                        <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-[800ms] bg-gradient-to-tr {a.glow} via-transparent to-transparent pointer-events-none"></div>
                        <div class="absolute bottom-0 md:bottom-auto md:left-0 left-0 right-0 md:right-auto md:top-0 md:bottom-0 h-[6px] md:h-full md:w-[6px] opacity-100 transition-all duration-700 {a.bg} border-l-2 border-t-2 md:border-t-0 {a.border}"></div>
                        <div class="absolute -right-8 -bottom-8 opacity-[0.03] dark:opacity-[0.05] group-hover:opacity-10 dark:group-hover:opacity-20 transform group-hover:-rotate-12 group-hover:scale-110 transition-all duration-[800ms] {a.text} pointer-events-none">
                             <svelte:component this={hobby.icon} size={200} />
                        </div>
                        <div class="absolute inset-0 p-6 md:p-8 flex flex-col justify-end z-10 w-full overflow-hidden">
                            <div class="flex items-center gap-4 mb-2">
                                <div class="w-12 h-12 shrink-0 rounded-[14px] flex items-center justify-center bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 group-hover:{a.iconBg} group-hover:{a.border} transition-all duration-500 shadow-lg md:shadow-xl group-hover:-translate-y-1">
                                    <svelte:component this={hobby.icon} size={20} class="text-slate-500 dark:text-slate-400 {a.text} transition-colors" />
                                </div>
                                <div class="font-outfit font-black text-2xl md:text-3xl text-slate-800 dark:text-white md:opacity-0 md:-translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-[700ms] delay-[50ms] whitespace-nowrap overflow-hidden">
                                    {hobby.label}
                                </div>
                            </div>
                            <div class="font-mono text-[10px] md:text-xs text-slate-500 dark:text-slate-400 opacity-100 md:opacity-0 group-hover:opacity-100 transform md:translate-y-4 group-hover:translate-y-0 transition-all duration-[700ms] delay-[150ms] uppercase tracking-[0.15em] pl-0 md:pl-16 whitespace-nowrap overflow-hidden">
                                {hobby.desc}
                            </div>
                        </div>
                        <div class="hidden md:flex absolute inset-0 py-8 px-[1.12rem] flex-col justify-end items-center opacity-100 group-hover:opacity-0 transition-opacity duration-300 pointer-events-none">
                             <div class="font-outfit font-bold text-lg text-slate-400 dark:text-slate-500 whitespace-nowrap -rotate-90 origin-bottom mb-32 tracking-[0.3em] uppercase">
                                 {hobby.label}
                             </div>
                        </div>
                    </div>
                    {/each}
                </div>
            </div>

            <!-- Philosophy bar -->
            <div class="md:col-span-12 gsap-stagger-item rounded-[24px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden border border-violet-300 dark:border-violet-500/30 bg-gradient-to-br from-violet-100 to-cyan-50 dark:from-violet-900/40 dark:to-cyan-900/20 shadow-[0_10px_40px_-10px_rgba(124,58,237,0.3)] hover:border-violet-400 dark:hover:border-violet-400/60 transition-all duration-700 group">
                <div class="absolute -left-20 -top-20 w-80 h-80 bg-violet-600/30 rounded-full blur-[40px] group-hover:bg-violet-600/50 transition-all duration-700 pointer-events-none"></div>
                <div class="absolute -right-20 -bottom-20 w-80 h-80 bg-cyan-600/30 rounded-full blur-[40px] group-hover:bg-cyan-600/50 transition-all duration-700 pointer-events-none"></div>
                <div class="relative z-10">
                    <h3 class="font-outfit text-2xl font-black mb-3 flex items-center gap-3 text-slate-900 dark:text-white">
                        <Zap class="text-yellow-500 dark:text-yellow-400" size={24} /> Continuous Deployment of Skills.
                    </h3>
                    <p class="text-sm max-w-xl leading-relaxed text-slate-600 dark:text-slate-300">Design is not just what it looks like. Design is how it works. Saya membangun sistem yang andal di backend dan minimalis menawan di frontend.</p>
                </div>
                <a href="#services" class="relative z-10 shrink-0 w-16 h-16 rounded-full flex items-center justify-center font-bold transition-all hover:scale-110 active:scale-95 text-white bg-gradient-to-br from-violet-600 to-cyan-500 shadow-[0_4px_30px_rgba(124,58,237,0.6)]">
                    <ArrowUpRight size={22} />
                </a>
            </div>

        </div>
    </div>
</section>

<style>
    @keyframes glassSweep {
        0% { transform: translateX(-100%) skewX(-15deg); }
        100% { transform: translateX(200%) skewX(-15deg); }
    }
</style>
