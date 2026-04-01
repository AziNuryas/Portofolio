<section id="experience" class="py-32 relative overflow-hidden transition-colors duration-500 bg-transparent">
    <!-- Ambient glow -->
    <div class="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none transition-opacity duration-500 opacity-60 dark:opacity-100" style="background: radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 65%); filter: blur(90px);"></div>

    <div class="container mx-auto px-6 lg:px-12 relative z-10">

        <div class="flex flex-col md:flex-row md:items-end justify-between mb-20 gsap-reveal">
            <div>
                <div class="sec-line"><span>Career Log</span></div>
                <h2 class="font-outfit font-black tracking-tight leading-[1.05] text-slate-900 dark:text-white transition-colors duration-500" style="font-size: clamp(2.8rem, 5.5vw, 5rem);">Timeline</h2>
            </div>
            <div class="font-mono text-sm mt-4 md:mt-0 text-slate-500 dark:text-slate-400 transition-colors">2019 — Present</div>
        </div>

        <div class="relative gsap-stagger-group">
            <!-- Gradient vertical line -->
            <div class="absolute left-[10px] md:left-[50%] md:-translate-x-[1px] top-0 bottom-0 w-px pointer-events-none"
                style="background: linear-gradient(to bottom, rgba(124,58,237,0.4), rgba(8,145,178,0.25) 50%, transparent 100%);"></div>

            <!-- ── Internship ── -->
            <div class="relative pl-10 md:pl-0 mb-20 md:grid md:grid-cols-2 md:gap-16 group gsap-stagger-item">
                <div class="absolute left-0 md:left-1/2 top-1 w-5 h-5 rounded-full border-2 md:-translate-x-1/2 z-10 transition-all duration-300 group-hover:scale-125 bg-slate-50 dark:bg-slate-900 border-violet-500 shadow-lg shadow-violet-500/30">
                    <div class="absolute inset-[3px] rounded-full animate-pulse bg-violet-500"></div>
                </div>

                <div class="hidden md:flex justify-end pr-10 pt-1">
                    <span class="font-mono text-[10px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 bg-violet-50 dark:bg-violet-900/20 border border-violet-200 dark:border-violet-500/30 text-violet-700 dark:text-violet-400 transition-colors duration-500">
                        <span class="w-1.5 h-1.5 rounded-full bg-violet-600 dark:bg-violet-400 animate-pulse transition-colors"></span> ACTIVE
                    </span>
                </div>

                <div class="md:pl-10">
                    <p class="font-mono text-xs mb-3 text-slate-500 dark:text-slate-400 transition-colors">2026 — Present</p>
                    <h3 class="font-outfit text-xl font-bold mb-1 text-slate-900 dark:text-white transition-colors">Full-Stack Developer</h3>
                    <p class="font-mono text-xs mb-4 font-semibold text-violet-600 dark:text-violet-400 transition-colors">CV. Net Media Komunika · Internship</p>
                    <p class="text-sm leading-relaxed mb-5 max-w-md text-slate-600 dark:text-slate-400 transition-colors">Pengembangan web enterprise dan mobile app cross-platform. Laravel, React Native, REST API.</p>
                    <div class="flex flex-wrap gap-2">
                        {#each ['Laravel', 'React Native', 'MySQL'] as t}
                        <span class="font-mono text-[11px] px-3 py-1 rounded-full bg-violet-50 dark:bg-violet-900/20 border border-violet-200 dark:border-violet-500/20 text-violet-700 dark:text-violet-400 transition-colors duration-500">{t}</span>
                        {/each}
                    </div>
                </div>
            </div>

            <!-- ── Campus ── -->
            <div class="relative pl-10 md:pl-0 mb-20 md:grid md:grid-cols-2 md:gap-16 group gsap-stagger-item">
                <div class="absolute left-0 md:left-1/2 top-1 w-5 h-5 rounded-full border-2 md:-translate-x-1/2 z-10 transition-all duration-300 group-hover:scale-125 bg-slate-50 dark:bg-slate-900 border-cyan-500 shadow-lg shadow-cyan-500/30">
                </div>

                <div class="hidden md:flex justify-end pr-10">
                    <div class="text-right">
                        <p class="font-mono text-xs mb-3 text-slate-500 dark:text-slate-400 transition-colors">2023 — Present</p>
                        <h3 class="font-outfit text-xl font-bold mb-1 text-slate-900 dark:text-white transition-colors">D4 Teknik Informatika (RPL)</h3>
                        <p class="font-mono text-xs mb-4 font-semibold text-cyan-600 dark:text-cyan-400 transition-colors">Politeknik Negeri Indramayu</p>
                        <p class="text-sm leading-relaxed mb-5 max-w-md text-right text-slate-600 dark:text-slate-400 transition-colors">Semester 6. Fokus Rekayasa Perangkat Lunak, Algorithms, System Design.</p>
                        <div class="flex flex-wrap gap-2 justify-end">
                            {#each ['RPL', 'Algorithms', 'System'] as t}
                            <span class="font-mono text-[11px] px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-900/20 border border-cyan-200 dark:border-cyan-500/20 text-cyan-700 dark:text-cyan-400 transition-colors duration-500">{t}</span>
                            {/each}
                        </div>
                    </div>
                </div>

                <div class="md:hidden">
                    <p class="font-mono text-xs mb-3 text-slate-500 dark:text-slate-400 transition-colors">2023 — Present</p>
                    <h3 class="font-outfit text-xl font-bold mb-1 text-slate-900 dark:text-white transition-colors">D4 Teknik Informatika</h3>
                    <p class="font-mono text-xs mb-4 font-semibold text-cyan-600 dark:text-cyan-400 transition-colors">Polinkra</p>
                    <div class="flex flex-wrap gap-2 mb-4">
                        {#each ['RPL','System Design'] as t}
                        <span class="font-mono text-[11px] px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-900/20 border border-cyan-200 dark:border-cyan-500/20 text-cyan-700 dark:text-cyan-400 transition-colors duration-500">{t}</span>
                        {/each}
                    </div>
                </div>

                <div class="hidden md:block"></div>
            </div>

            <!-- ── High School ── (faded) -->
            <div class="relative pl-10 md:pl-0 md:grid md:grid-cols-2 md:gap-16 group gsap-stagger-item opacity-50 dark:opacity-40 hover:opacity-100 dark:hover:opacity-100 transition-opacity duration-300">
                <div class="absolute left-0 md:left-1/2 top-1 w-4 h-4 rounded-full border md:-translate-x-1/2 z-10 bg-slate-100 dark:bg-slate-900 border-slate-300 dark:border-slate-600 transition-colors"></div>

                <div class="hidden md:flex justify-end pr-10">
                    <div class="text-right">
                        <p class="font-mono text-xs mb-2 text-slate-500 dark:text-slate-400 transition-colors">2019 — 2023</p>
                        <h3 class="font-outfit text-lg font-bold mb-1 text-slate-600 dark:text-slate-300 transition-colors">SMA Negeri 01 Salem</h3>
                        <p class="font-mono text-xs text-slate-500 dark:text-slate-400 transition-colors">MIPA Concentration</p>
                    </div>
                </div>
                <div class="md:hidden">
                    <p class="font-mono text-xs mb-2 text-slate-500 dark:text-slate-400 transition-colors">2019 — 2023</p>
                    <h3 class="font-outfit text-lg font-bold text-slate-600 dark:text-slate-300 transition-colors">SMA Negeri 01 Salem</h3>
                </div>
                <div class="hidden md:block"></div>
            </div>
        </div>
    </div>
</section>
