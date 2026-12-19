<script>
    const row1 = [
        { name: "React",      icon: "devicon-react-original" },
        { name: "Next.js",    icon: "devicon-nextjs-plain" },
        { name: "Svelte",     icon: "devicon-svelte-plain" },
        { name: "Astro",      icon: "devicon-astro-plain" },
        { name: "Laravel",    icon: "devicon-laravel-original" },
        { name: "Vue.js",     icon: "devicon-vuejs-plain" },
    ];

    const row2 = [
        { name: "Node.js",    icon: "devicon-nodejs-plain" },
        { name: "Tailwind",   icon: "devicon-tailwindcss-original" },
        { name: "TypeScript", icon: "devicon-typescript-plain" },
        { name: "Golang",     icon: "devicon-go-original-wordmark" },
        { name: "Docker",     icon: "devicon-docker-plain" },
        { name: "MySQL",      icon: "devicon-mysql-original" },
    ];
</script>

<section
    class="py-12 lg:py-16 relative overflow-hidden bg-slate-200/20 dark:bg-[#090d16]/60 border-y border-slate-200/50 dark:border-white/5"
>
    <div class="container mx-auto px-6 mb-8">
        <p class="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
            Architectural Arsenal & Core Stack
        </p>
    </div>

    <!-- Edge fade masks -->
    <div class="absolute inset-y-0 left-0 w-[20vw] max-w-[200px] bg-gradient-to-r from-[#f8fafc] dark:from-[#090d16] to-transparent z-10 pointer-events-none"></div>
    <div class="absolute inset-y-0 right-0 w-[20vw] max-w-[200px] bg-gradient-to-l from-[#f8fafc] dark:from-[#090d16] to-transparent z-10 pointer-events-none"></div>

    <div class="flex flex-col gap-8 relative w-full overflow-hidden shrink-0 group">

        <!-- ROW 1 — scrolls left -->
        <div class="flex w-max marquee-track-left">
            {#each [1, 2, 3, 4] as _}
                <div class="flex items-center justify-center gap-12 lg:gap-20 px-6 lg:px-10">
                    {#each row1 as tech}
                        <div class="flex items-center gap-3 lg:gap-4 shrink-0 group/item cursor-default opacity-75 hover:opacity-100 transition-opacity duration-300">
                            <i class="{tech.icon} text-4xl lg:text-5xl grayscale group-hover/item:grayscale-0 transition-all duration-500"></i>
                            <span class="font-outfit font-black text-2xl lg:text-3xl tracking-tight text-slate-800 dark:text-white">{tech.name}</span>
                        </div>
                    {/each}
                </div>
            {/each}
        </div>

        <!-- ROW 2 — scrolls right -->
        <div class="flex w-max marquee-track-right -ml-[25vw]">
            {#each [1, 2, 3, 4] as _}
                <div class="flex items-center justify-center gap-12 lg:gap-20 px-6 lg:px-10">
                    {#each row2 as tech}
                        <div class="flex items-center gap-3 lg:gap-4 shrink-0 group/item cursor-default opacity-75 hover:opacity-100 transition-opacity duration-300">
                            <i class="{tech.icon} text-4xl lg:text-5xl grayscale group-hover/item:grayscale-0 transition-all duration-500"></i>
                            <span class="font-outfit font-black text-2xl lg:text-3xl tracking-tight text-slate-800 dark:text-white">{tech.name}</span>
                        </div>
                    {/each}
                </div>
            {/each}
        </div>

    </div>
</section>

<style>
    .marquee-track-left {
        will-change: transform;
        animation: scrollLeft 45s linear infinite;
    }
    .marquee-track-right {
        will-change: transform;
        animation: scrollRight 50s linear infinite;
    }
    .group:hover .marquee-track-left,
    .group:hover .marquee-track-right {
        animation-play-state: paused;
    }
    @media (max-width: 860px) {
        /* Static stack on phones: no giant continuously-animating layer */
        .marquee-track-left,
        .marquee-track-right {
            animation: none;
            will-change: auto;
            transform: none;
        }
        .marquee-track-right { margin-left: 0 !important; }
    }
    @keyframes scrollLeft {
        0%   { transform: translate3d(0, 0, 0); }
        100% { transform: translate3d(-50%, 0, 0); }
    }
    @keyframes scrollRight {
        0%   { transform: translate3d(-50%, 0, 0); }
        100% { transform: translate3d(0%, 0, 0); }
    }
</style>
