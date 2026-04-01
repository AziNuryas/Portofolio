<script>
    import { MapPin, Briefcase, GraduationCap, ArrowUpRight, Zap, User, Gamepad2, Coffee, Headphones, Film, Code2, Dumbbell } from 'lucide-svelte';

    const hobbies = [
        { icon: Gamepad2, label: 'Gaming', desc: 'Valorant, Genshin, indie gems', accent: 'violet' },
        { icon: Coffee, label: 'Coffee', desc: 'Espresso-driven development', accent: 'amber' },
        { icon: Headphones, label: 'Music', desc: 'Lo-fi beats while coding', accent: 'cyan' },
        { icon: Film, label: 'Anime', desc: 'Attack on Titan, Jujutsu Kaisen', accent: 'pink' },
        { icon: Code2, label: 'Open Source', desc: 'Contributing & building tools', accent: 'emerald' },
        { icon: Dumbbell, label: 'Workout', desc: 'Mind & body balance', accent: 'orange' },
    ];

    const accentMap = {
        violet:  { bg: 'bg-violet-50 dark:bg-violet-900/20', border: 'border-violet-200 dark:border-violet-500/20', text: 'text-violet-600 dark:text-violet-400', iconBg: 'bg-violet-100 dark:bg-violet-800/30' },
        amber:   { bg: 'bg-amber-50 dark:bg-amber-900/20', border: 'border-amber-200 dark:border-amber-500/20', text: 'text-amber-600 dark:text-amber-400', iconBg: 'bg-amber-100 dark:bg-amber-800/30' },
        cyan:    { bg: 'bg-cyan-50 dark:bg-cyan-900/20', border: 'border-cyan-200 dark:border-cyan-500/20', text: 'text-cyan-600 dark:text-cyan-400', iconBg: 'bg-cyan-100 dark:bg-cyan-800/30' },
        pink:    { bg: 'bg-pink-50 dark:bg-pink-900/20', border: 'border-pink-200 dark:border-pink-500/20', text: 'text-pink-600 dark:text-pink-400', iconBg: 'bg-pink-100 dark:bg-pink-800/30' },
        emerald: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', border: 'border-emerald-200 dark:border-emerald-500/20', text: 'text-emerald-600 dark:text-emerald-400', iconBg: 'bg-emerald-100 dark:bg-emerald-800/30' },
        orange:  { bg: 'bg-orange-50 dark:bg-orange-900/20', border: 'border-orange-200 dark:border-orange-500/20', text: 'text-orange-600 dark:text-orange-400', iconBg: 'bg-orange-100 dark:bg-orange-800/30' },
    };
</script>

<section id="about" class="py-32 relative overflow-hidden">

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
            <div class="md:col-span-8 bento-card p-8 md:p-12 gsap-stagger-item relative group min-h-[280px]">
                <div class="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none opacity-60 dark:opacity-100" style="background: radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%);"></div>

                <div class="w-12 h-12 rounded-2xl flex items-center justify-center mb-8 border border-violet-200 dark:border-violet-500/30 bg-violet-50 dark:bg-violet-500/10">
                    <User size={20} class="text-violet-600 dark:text-violet-400" />
                </div>

                <h3 class="font-outfit text-2xl font-bold mb-5 leading-tight text-slate-900 dark:text-white">
                    Saya percaya kode bukan sekadar logika, <br class="hidden md:block"> tapi sebuah kanvas seni.
                </h3>
                <p class="leading-relaxed text-sm mb-4 max-w-2xl text-slate-600 dark:text-slate-400">
                    Sejak mengenal baris kode pertama, ketertarikan ini bertumbuh dari eksperimen sederhana menjadi sistem yang <span class="font-medium border-b border-violet-400/40 pb-px text-slate-900 dark:text-white">robust dan elegan</span>. Semester 6 di Politeknik Negeri Indramayu — menggabungkan teori algoritmik murni dengan iterasi produk nyata.
                </p>
                <p class="leading-relaxed text-sm max-w-2xl text-slate-600 dark:text-slate-400">
                    Saat ini mempertajam insting Full-Stack di CV. Net Media Komunika, merancang arsitektur API yang solid sembari memoles interaksi frontend hingga sempurna piksel.
                </p>

                <!-- Code snippet -->
                <div class="mt-8 px-5 py-4 rounded-xl font-mono text-xs border border-slate-200 dark:border-white/10 bg-slate-100/50 dark:bg-black/30">
                    <div class="flex items-center gap-2 mb-3">
                        <span class="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                        <span class="ml-auto text-[10px] tracking-widest uppercase text-slate-400 dark:text-slate-500">philosophy.js</span>
                    </div>
                    <div class="space-y-1">
                        <div><span class="text-violet-600 dark:text-violet-400">const</span><span class="text-slate-800 dark:text-white"> me</span><span class="text-slate-500"> = </span><span class="text-slate-500">{'{'}</span></div>
                        <div class="pl-4"><span class="text-cyan-600 dark:text-cyan-300">role</span><span class="text-slate-500">: </span><span class="text-emerald-600 dark:text-emerald-300">"Vibe Coder"</span><span class="text-slate-500">,</span></div>
                        <div class="pl-4"><span class="text-cyan-600 dark:text-cyan-300">stack</span><span class="text-slate-500">: </span><span class="text-emerald-600 dark:text-emerald-300">["Laravel", "React", "Svelte"]</span><span class="text-slate-500">,</span></div>
                        <div class="pl-4"><span class="text-cyan-600 dark:text-cyan-300">mode</span><span class="text-slate-500">: </span><span class="text-pink-600 dark:text-pink-300">"Build. Vibe. Ship. Repeat."</span></div>
                        <div><span class="text-slate-500">{'}'}</span><span class="text-slate-400 dark:text-slate-500"> // forever 🚀</span></div>
                    </div>
                </div>

                <!-- Tags -->
                <div class="flex flex-wrap gap-2 mt-6">
                    {#each ['Vibe Coder ✦', 'Full-Stack', 'UI/UX', 'Open Source'] as tag, i}
                    <span class="font-mono text-[11px] px-3 py-1 rounded-full font-bold 
                        {i === 0 ? 'bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-500/30' : 
                                   'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/10'}">
                        {tag}
                    </span>
                    {/each}
                </div>
            </div>

            <!-- LOCATION: 4 cols — CARBON FIBER BACKGROUND -->
            <div class="md:col-span-4 gsap-stagger-item flex flex-col justify-between group relative overflow-hidden rounded-[24px] p-8 location-card">
                <!-- Carbon fiber diagonal lines overlay -->
                <div class="carbon-lines"></div>
                <!-- Gradient overlay for text readability -->
                <div class="absolute inset-0 z-[1] pointer-events-none"
                     style="background: linear-gradient(160deg, rgba(15,23,42,0.85) 0%, rgba(30,41,59,0.75) 50%, rgba(15,23,42,0.9) 100%);"></div>
                
                <div class="relative z-10">
                    <div class="font-mono text-xs uppercase tracking-widest mb-5 flex items-center gap-2 text-slate-400">
                        <MapPin size={13} /> Location
                    </div>
                    <p class="font-outfit font-black leading-tight text-white" style="font-size: clamp(1.8rem, 3vw, 2.5rem);">
                        Brebes,
                        <span class="font-mono font-normal text-sm uppercase tracking-wider text-slate-400 block mt-1">Indonesia 🇮🇩</span>
                    </p>
                </div>
                <div class="mt-8 pt-6 border-t border-white/10 relative z-10">
                    <div class="space-y-3 font-mono text-sm">
                        <div class="flex justify-between">
                            <span class="text-slate-400">Birth Year</span>
                            <span class="font-bold text-cyan-400">2005</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-slate-400">Languages</span>
                            <span class="font-bold text-cyan-400">ID, EN</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-slate-400">Status</span>
                            <span class="font-bold flex items-center gap-1.5 text-emerald-400">
                                <span class="w-1.5 h-1.5 rounded-full animate-pulse bg-emerald-400"></span> Open to Work
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Career: 6 cols -->
            <div class="md:col-span-6 bento-card p-8 gsap-stagger-item group">
                <div class="font-mono text-xs uppercase tracking-widest mb-6 flex items-center gap-2 text-slate-500 dark:text-slate-400">
                    <Briefcase size={13} /> Career
                </div>
                <div class="flex justify-between items-start mb-2">
                    <h5 class="font-bold text-base text-slate-900 dark:text-white">Full-Stack Developer Intern</h5>
                    <span class="font-mono text-[10px] font-bold px-2 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30">Now</span>
                </div>
                <div class="font-mono text-xs mb-4 font-semibold text-violet-600 dark:text-violet-400">CV. Net Media Komunika · 2026</div>
                <p class="text-sm leading-relaxed mb-6 text-slate-600 dark:text-slate-400">Mengembangkan web enterprise dan mobile cross-platform app untuk klien bisnis nyata.</p>
                <div class="flex flex-wrap gap-2">
                    {#each ['Laravel', 'React Native', 'MySQL', 'REST API'] as tag}
                    <span class="font-mono text-[11px] px-3 py-1.5 rounded-full font-medium bg-violet-50 dark:bg-violet-900/20 border border-violet-200 dark:border-violet-500/20 text-violet-700 dark:text-violet-300">{tag}</span>
                    {/each}
                </div>
            </div>

            <!-- Education: 6 cols -->
            <div class="md:col-span-6 bento-card p-8 gsap-stagger-item group">
                <div class="font-mono text-xs uppercase tracking-widest mb-6 flex items-center gap-2 text-slate-500 dark:text-slate-400">
                    <GraduationCap size={13} /> Education
                </div>
                <div class="space-y-6">
                    <div>
                        <div class="flex justify-between items-start mb-1">
                            <h5 class="font-bold text-base text-slate-900 dark:text-white">D4 Teknik Informatika (RPL)</h5>
                            <span class="font-mono text-[10px] px-2 py-1 rounded-lg bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/30">'27</span>
                        </div>
                        <div class="font-mono text-xs mb-2 font-semibold text-cyan-600 dark:text-cyan-400">Politeknik Negeri Indramayu</div>
                        <p class="text-xs font-mono text-slate-500 dark:text-slate-400">Semester 6 · Software Arch · Algorithms</p>
                    </div>
                    <div class="pt-5 border-t border-slate-200 dark:border-white/10 group-hover:border-violet-200 dark:group-hover:border-violet-500/30">
                        <h5 class="font-bold text-base mb-1 text-slate-600 dark:text-slate-300">SMA Negeri 01 Salem</h5>
                        <div class="font-mono text-xs text-slate-500 dark:text-slate-400">MIPA · 2019 – 2023</div>
                    </div>
                </div>
            </div>

            <!-- ══════════ HOBBIES GRID: Full Width ══════════ -->
            <div class="md:col-span-12 gsap-stagger-item">
                <div class="font-mono text-xs uppercase tracking-widest mb-5 flex items-center gap-2 text-slate-500 dark:text-slate-400">
                    <Gamepad2 size={13} /> Hobbies & Lifestyle
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    {#each hobbies as hobby}
                    {@const a = accentMap[hobby.accent]}
                    <div class="hobby-item group relative rounded-2xl p-5 border {a.border} {a.bg} hover:-translate-y-1 transition-all duration-300 cursor-default overflow-hidden">
                        <div class="w-10 h-10 rounded-xl flex items-center justify-center mb-3 {a.iconBg} {a.text}">
                            <svelte:component this={hobby.icon} size={20} />
                        </div>
                        <div class="font-outfit font-bold text-sm text-slate-800 dark:text-white mb-0.5">{hobby.label}</div>
                        <div class="font-mono text-[10px] text-slate-500 dark:text-slate-400 leading-tight">{hobby.desc}</div>
                    </div>
                    {/each}
                </div>
            </div>

            <!-- Philosophy bar: full width -->
            <div class="md:col-span-12 gsap-stagger-item rounded-[24px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden border border-violet-200 dark:border-white/10 bg-gradient-to-br from-violet-100 to-cyan-50 dark:from-violet-900/20 dark:to-cyan-900/10 shadow-lg shadow-violet-100 dark:shadow-none hover:border-violet-300 dark:hover:border-violet-500">
                <div class="relative z-10">
                    <h3 class="font-outfit text-2xl font-black mb-3 flex items-center gap-3 text-slate-900 dark:text-white">
                        <Zap class="text-yellow-500 dark:text-yellow-400" size={24} /> Continuous Deployment of Skills.
                    </h3>
                    <p class="text-sm max-w-xl leading-relaxed text-slate-600 dark:text-slate-300">Design is not just what it looks like. Design is how it works. Saya membangun sistem yang andal di backend dan minimalis menawan di frontend.</p>
                </div>
                <a href="#services" class="relative z-10 shrink-0 w-16 h-16 rounded-full flex items-center justify-center font-bold transition-all hover:scale-110 active:scale-95 text-white bg-gradient-to-br from-violet-600 to-cyan-500 shadow-lg shadow-violet-500/30">
                    <ArrowUpRight size={22} />
                </a>
            </div>

        </div>
    </div>
</section>

<style>
    /* ══════════ CARBON FIBER DIAGONAL LINES ══════════ */
    .location-card {
        background: #0f172a;
        border: 1px solid rgba(255,255,255,0.08);
        box-shadow: 0 8px 30px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.03);
    }
    .location-card:hover {
        border-color: rgba(124,58,237,0.5);
        box-shadow: 0 12px 40px rgba(124,58,237,0.15);
    }
    
    .carbon-lines {
        position: absolute; inset: 0; z-index: 0; pointer-events: none;
        opacity: 0.1;
        /* Repeating diagonal stripes - classic carbon fiber */
        background: repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 4px,
            rgba(255,255,255,0.15) 4px,
            rgba(255,255,255,0.15) 5px
        );
    }

    /* Subtle hover glow on hobby items */
    .hobby-item::after {
        content: '';
        position: absolute; inset: 0; border-radius: inherit;
        opacity: 0; transition: opacity 0.3s;
        background: radial-gradient(circle at center, currentColor, transparent 70%);
        mix-blend-mode: soft-light;
    }
    .hobby-item:hover::after { opacity: 0.15; }
</style>
