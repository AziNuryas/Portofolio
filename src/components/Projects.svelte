<script>
    import { onMount, tick } from 'svelte';
    import { ExternalLink, ArrowUpRight } from 'lucide-svelte';

    const projects = [
        {
            num: '01', title: 'Stellar Hub',
            desc: 'Eksplorasi luar angkasa realtime — NASA APOD, Mars Rover Gallery, Exoplanet dataset.',
            image: 'assets/image.png',
            tags: ['React', 'NASA API', 'Chart.js'],
            link: 'https://stellar-hub-i5zx.vercel.app/',
            accent: '#7c3aed'
        },
        {
            num: '02', title: 'CUPID Photobooth',
            desc: 'Web-based photo booth interaktif dengan filter kamera live, frame, dan sharing instan.',
            image: 'assets/image1.png',
            tags: ['React', 'Canvas API', 'WebRTC'],
            link: 'https://cupidphotobooth.netlify.app/',
            accent: '#db2777'
        },
        {
            num: '03', title: 'QHealth Forum',
            desc: 'Platform forum diskusi kesehatan: tanya-jawab, voting, dan kategori spesialisasi.',
            image: 'assets/image3.png',
            tags: ['Laravel', 'MySQL', 'Bootstrap'],
            link: '#',
            accent: '#059669'
        },
        {
            num: '04', title: 'QHealth Mobile',
            desc: 'Versi mobile QHealth dengan UX dioptimasi penuh untuk native mobile experience.',
            image: 'assets/image4.png',
            tags: ['React Native', 'Laravel API', 'Redux'],
            link: '#',
            accent: '#0891b2'
        },
    ];

    let hovered = -1;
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
            <a href={proj.link} target={proj.link !== '#' ? '_blank' : '_self'}
                class="gsap-stagger-item block group relative overflow-hidden rounded-[32px] transition-all duration-500 hover:scale-[1.01] shadow-2xl shadow-slate-200/50 dark:shadow-none"
                on:mouseenter={() => hovered = i}
                on:mouseleave={() => hovered = -1}
            >
                <!-- Background Cover Image & Overlays -->
                <div class="absolute inset-0 transition-transform duration-700 ease-out" 
                    style="transform: scale({hovered === i ? 1.05 : 1});">
                    
                    <img src={proj.image} alt={proj.title} class="w-full h-full object-cover" />
                    
                    <!-- Dark gradient overlay to make text pop -->
                    <div class="absolute inset-0" 
                        style="background: linear-gradient(to right, rgba(10,10,20,0.95), rgba(10,10,20,0.6) 60%, rgba(10,10,20,0.2) 100%);"></div>
                    
                    <!-- Accent tint on hover -->
                    <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style="background: linear-gradient(135deg, {proj.accent}20 0%, transparent 60%); pointer-events:none;"></div>
                </div>

                <!-- Content -->
                <div class="relative z-10 flex items-center gap-6 md:gap-10 p-8 md:p-12 min-h-[180px] md:min-h-[220px]">
                    
                    <!-- Number -->
                    <div class="shrink-0 font-outfit font-black select-none leading-none transition-colors duration-400" 
                        style="font-size: clamp(2.5rem, 5vw, 5rem); color: {hovered === i ? proj.accent + 'bb' : 'rgba(255,255,255,0.1)'};">
                        {proj.num}
                    </div>

                    <!-- Info -->
                    <div class="flex-1 min-w-0">
                        <h3 class="font-outfit font-black text-white leading-none mb-3 transition-transform duration-500 ease-out group-hover:translate-x-3" 
                            style="font-size: clamp(1.8rem, 3.5vw, 3.5rem);">
                            {proj.title}
                        </h3>
                        <p class="text-white/60 text-sm leading-relaxed max-w-lg hidden md:block group-hover:text-white/80 transition-colors duration-400">
                            {proj.desc}
                        </p>
                    </div>

                    <!-- Right Info: Tags + CTA -->
                    <div class="shrink-0 flex flex-col items-end gap-5 translate-x-2 opacity-90 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                        
                        <!-- Premium icon button -->
                        <div class="w-14 h-14 rounded-full flex items-center justify-center transition-all duration-400"
                            style="border: 1px solid rgba(255,255,255,0.15); background: {hovered === i ? proj.accent : 'rgba(255,255,255,0.05)'}; 
                                   color: #ffffff; backdrop-filter: blur(8px);">
                            <ArrowUpRight size={22} class="transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" />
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

                <!-- Hover bottom accent line -->
                <div class="absolute bottom-0 left-0 h-1 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
                    style="width: {hovered === i ? '100%' : '0%'}; background: linear-gradient(to right, {proj.accent}, transparent);"></div>
            </a>
            {/each}
        </div>

    </div>
</section>
