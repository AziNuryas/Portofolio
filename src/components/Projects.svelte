<script>
    import { onMount, tick } from 'svelte';
    import { ExternalLink, ArrowUpRight, ChevronDown } from 'lucide-svelte';
    import { slide } from 'svelte/transition';
    import { quintOut } from 'svelte/easing';

    const projects = [
        {
            num: '01', title: 'Stellar Hub',
            desc: 'Komunitas astronomi interaktif — mengubah data mentah dari NASA menjadi sebuah postingan diskusi layaknya timeline sosial media.',
            image: 'assets/image.png',
            tags: ['React', 'NASA API', 'Chart.js'],
            link: 'https://stellar-hub-i5zx.vercel.app/',
            github: '#',
            accent: '#7c3aed',
            client: 'Personal Community Build',
            role: 'Front-End Architect',
            timeline: '4 Weeks',
            problem: 'Tidak adanya platform spesifik bagi pecinta astronomi untuk mendiskusikan data dari NASA. Selama ini sumber data terpisah dan tidak memiliki fitur interaksi sosial (comments, share, post) layaknya sebuah komunitas.',
            solution: 'Mengintegrasikan NASA Open API dengan arsitektur timeline sosial menggunakan React. Data raksasa seperti APOD & Mars Rover Gallery di-parsing secara otomatis menjadi template postingan siap-diskusi. Dioptimasi dengan state management untuk interaksi real-time tanpa delay.'
        },
        {
            num: '02', title: 'CUPID Photobooth',
            desc: 'Web-based photo booth interaktif dengan filter kamera live, frame, dan sharing instan.',
            image: 'assets/image1.png',
            tags: ['React', 'Canvas API', 'WebRTC'],
            link: 'https://cupidphotobooth.netlify.app/',
            github: '#',
            accent: '#db2777',
            client: 'Digital Agency Event',
            role: 'Full-Stack Developer',
            timeline: '6 Weeks',
            problem: 'Banyak event organizer masih bergantung pada software photobooth desktop yang kaku dan lambat. Klien membutuhkan solusi 100% web-based yang bisa menempel logo/frame secara real-time dari kamera HP/webcam.',
            solution: 'Membangun SPA menggunakan React DOM dan Canvas API. Memanfaatkan WebRTC untuk live video streaming di browser dengan latensi rendah, serta algoritma custom untuk menggabungkan frame overlay dengan snapshot dalam hitungan milidetik.'
        },
        {
            num: '03', title: 'QHealth Forum',
            desc: 'Platform forum diskusi kesehatan: tanya-jawab, voting, dan kategori spesialisasi.',
            image: 'assets/image3.png',
            tags: ['Laravel', 'MySQL', 'Bootstrap'],
            link: '#',
            github: '#',
            accent: '#059669',
            client: 'Medical Startup Hub',
            role: 'Backend Engineer',
            timeline: '3 Months',
            problem: 'Pasien sulit mendapatkan verifikasi opini kedua dari dokter karena forum publik dicampur dengan informasi hoaks dan tanpa ada sistem voting kredibilitas.',
            solution: 'Mengembangkan arsitektur Backend monolithic Laravel dengan database relasional MySQL yang solid. Sistem ACL (Access Control List) custom membedakan User awam dan Dokter *verified*, serta mengimplementasi sistem upvote/downvote ala Reddit untuk validasi keakuratan medis.'
        },
        {
            num: '04', title: 'QHealth Mobile',
            desc: 'Versi mobile QHealth dengan UX dioptimasi penuh untuk native mobile experience.',
            image: 'assets/image4.png',
            tags: ['React Native', 'Laravel API', 'Redux'],
            link: '#',
            github: '#',
            accent: '#0891b2',
            client: 'Medical Startup Hub',
            role: 'Mobile App Developer',
            timeline: '2 Months',
            problem: 'User base membutuhkan interaksi lebih cepat di platform mobile ketimbang PWA atau browser mobile biasa, terutama untuk push-notification jadwal tele-konsultasi.',
            solution: 'Memporting inti logika QHealth menjadi Native App lewat React Native. Memanfaatkan Redux Toolkit untuk state management offline sementara dan REST API Laravel untuk sinkronisasi async.'
        },
    ];

    let hovered = -1;
    let activeProject = null;
    
    function toggleProject(proj) {
        if (activeProject === proj) activeProject = null;
        else activeProject = proj;
    }
</script>

<section id="projects" class="py-32 relative overflow-hidden transition-colors duration-500">

    <div class="container mx-auto px-6 lg:px-12 relative z-10">

        <!-- Header (Tailwind Dark Mode support) -->
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-16 gsap-reveal">
            <div>
                <div class="sec-line"><span>Selected Work</span></div>
                <h2 class="font-outfit font-black tracking-tight leading-[1.05] text-slate-900 dark:text-white transition-colors duration-500"
                    style="font-size: clamp(2.8rem, 5.5vw, 5rem);">
                    Projects
                </h2>
            </div>
            <p class="font-mono text-sm mt-4 md:mt-0 max-w-[260px] text-slate-500 dark:text-slate-400 transition-colors">
                Karya nyata dari sesi coding larut malam & iterasi tak terbatas.
            </p>
        </div>

        <!-- Project rows — Dark Overlay layout works universally string in light/dark mode -->
        <div class="gsap-stagger-group space-y-5">
            {#each projects as proj, i}
            <div
                class="gsap-stagger-item block group relative overflow-hidden rounded-[32px] transition-all duration-700 shadow-2xl dark:shadow-none {activeProject === proj ? 'ring-2 ring-white/10' : ''}"
                style="box-shadow: {hovered === i || activeProject === proj ? `0 25px 50px -12px ${proj.accent}33` : '0 25px 50px -12px rgba(0,0,0,0.4)'};"
                on:mouseenter={() => { hovered = i; activeProject = proj; }}
                on:mouseleave={() => { hovered = -1; activeProject = null; }}
            >
                <!-- ENTIRE CARD BACKGROUND (Expands smoothly with accordion) -->
                <div class="absolute inset-0 transition-transform duration-[1200ms] ease-out" 
                    style="transform: scale({hovered === i ? 1.05 : 1});">
                    <img src={proj.image} alt={proj.title} class="w-full h-full object-cover transition-all duration-[1200ms]" />
                    
                    <!-- Enhanced Dark gradient overlay for readability across the expanded space -->
                    <div class="absolute inset-0" style="background: linear-gradient(to right, rgba(10,10,20,0.95) 0%, rgba(10,10,20,0.85) 50%, rgba(10,10,20,0.6) 100%);"></div>
                    <!-- Additional top-to-bottom vignette for the expanded content area -->
                    <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" style="background: linear-gradient(to bottom, transparent 30%, rgba(10,10,20,0.95) 90%);"></div>
                    
                    <!-- Hobbies-style Animated Gradient Background (Bottom-Left to Top-Right) -->
                    <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-[800ms] pointer-events-none" style="background: linear-gradient(to top right, {proj.accent}4D 0%, transparent 60%);"></div>
                </div>

                <!-- Hobbies-style Side/Bottom Border Highlight -->
                <div class="absolute bottom-0 md:bottom-auto md:left-0 left-0 right-0 md:right-auto md:top-0 md:bottom-0 h-[6px] md:h-full md:w-[6px] transition-all duration-700 pointer-events-none"
                    style="background: {proj.accent}20; border-left: 2px solid {proj.accent}33; opacity: {hovered === i || activeProject === proj ? '1' : '0.4'}; background-color: {hovered === i || activeProject === proj ? proj.accent + '33' : proj.accent + '10'}; border-color: {hovered === i || activeProject === proj ? proj.accent : proj.accent + '30'};"></div>

                <!-- TOP HEADER SECTION -->
                <div class="relative w-full text-left transition-transform duration-700 {hovered === i ? 'scale-[1.01] translate-x-2' : ''}">
                    <!-- Content -->
                    <div class="relative z-10 flex items-center gap-6 md:gap-10 p-8 md:p-12 min-h-[180px] md:min-h-[220px]">
                        <!-- Number -->
                        <div class="shrink-0 font-outfit font-black select-none leading-none transition-all duration-700" 
                            style="font-size: clamp(2.5rem, 5vw, 5rem); color: {hovered === i || activeProject === proj ? proj.accent : 'rgba(255,255,255,0.1)'}; text-shadow: {hovered === i || activeProject === proj ? `0 0 15px ${proj.accent}4D` : 'none'};">
                            {proj.num}
                        </div>

                        <!-- Info -->
                        <div class="flex-1 min-w-0 py-2">
                            <h3 class="font-outfit font-black text-white leading-none mb-3 transition-transform duration-[800ms] ease-out group-hover:translate-x-3" 
                                style="font-size: clamp(1.8rem, 3.5vw, 3.5rem);">
                                {proj.title}
                            </h3>
                            <p class="text-white/60 text-sm leading-relaxed max-w-lg hidden md:block group-hover:text-white/80 transition-colors duration-400">
                                {proj.desc}
                            </p>
                        </div>

                        <!-- Right Info: Tags + CTA -->
                        <div class="shrink-0 flex flex-col items-end gap-5 translate-x-2 opacity-90 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-[800ms] ease-out">
                            <!-- Premium icon button (Subtly Glowing Arrow) -->
                            <div class="w-14 h-14 rounded-full flex items-center justify-center transition-all duration-700 shadow-xl"
                                style="border: 1px solid {hovered === i || activeProject === proj ? proj.accent + '4D' : 'rgba(255,255,255,0.15)'}; background: {activeProject === proj || hovered === i ? proj.accent + '1A' : 'rgba(255,255,255,0.05)'}; outline: {activeProject === proj || hovered === i ? `1px solid ${proj.accent}33` : 'none'}; box-shadow: {activeProject === proj || hovered === i ? `0 0 15px ${proj.accent}4D, inset 0 0 8px ${proj.accent}26` : 'none'}; color: {hovered === i || activeProject === proj ? proj.accent : '#ffffff'}; backdrop-filter: blur(8px);">
                                <ArrowUpRight size={22} class="transition-all duration-700 {activeProject === proj ? 'rotate-[45deg] scale-110' : ''}" style="filter: {hovered === i || activeProject === proj ? `drop-shadow(0 0 4px ${proj.accent}80)` : 'none'};" />
                            </div>
                            
                            <!-- Tags -->
                            <div class="hidden md:flex gap-2 justify-end">
                                {#each proj.tags as tag}
                                <span class="font-mono text-[10px] font-semibold px-3 py-1.5 rounded-full" 
                                    style="background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); color: #ffffff; backdrop-filter: blur(4px);">
                                    {tag}
                                </span>
                                {/each}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- ACCORDION EXPANDED SECTION (SEAMLESS) -->
                {#if activeProject === proj}
                    <div transition:slide={{ duration: 1100, easing: quintOut }} class="relative z-0">
                        <div class="p-8 md:p-12 lg:px-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
                            
                            <!-- Left: Metadata -->
                            <div class="md:col-span-1 space-y-8">
                                <div>
                                    <div class="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2">Role</div>
                                    <div class="font-medium text-slate-800 dark:text-slate-200">{proj.role}</div>
                                </div>
                                <div>
                                    <div class="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2">Client / Context</div>
                                    <div class="font-medium text-slate-800 dark:text-slate-200">{proj.client}</div>
                                </div>
                                <div>
                                    <div class="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2">Timeline</div>
                                    <div class="font-medium text-slate-800 dark:text-slate-200">{proj.timeline}</div>
                                </div>
                                <div class="pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col gap-3">
                                    <a href={proj.link} target="_blank" class="w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-white transition-transform hover:-translate-y-1" style="background: {proj.accent}; box-shadow: 0 10px 25px -5px {proj.accent}66;">
                                        Live Project <ArrowUpRight size={18} />
                                    </a>
                                    <a href={proj.github} target="_blank" class="w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors">
                                        GitHub Source
                                    </a>
                                </div>
                            </div>

                            <!-- Right: Story & Architecture -->
                            <div class="md:col-span-2 space-y-10">
                                <div>
                                    <h3 class="font-outfit font-bold text-2xl text-slate-900 dark:text-white mb-4 flex items-center gap-3">
                                        <span class="w-2.5 h-2.5 rounded-full bg-rose-500"></span> The Problem
                                    </h3>
                                    <p class="text-slate-600 dark:text-slate-400 leading-relaxed md:text-[1.05rem]">
                                        {proj.problem}
                                    </p>
                                </div>
                                <div>
                                    <h3 class="font-outfit font-bold text-2xl text-slate-900 dark:text-white mb-4 flex items-center gap-3">
                                        <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> The Solution & Architecture
                                    </h3>
                                    <p class="text-slate-600 dark:text-slate-400 leading-relaxed md:text-[1.05rem]">
                                        {proj.solution}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                {/if}

            </div>
            {/each}
        </div>

    </div>
</section>
