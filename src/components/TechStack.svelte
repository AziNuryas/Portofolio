<script>
    const row1 = [
        { name: "React", icon: "devicon-react-original" },
        { name: "Next.js", icon: "devicon-nextjs-plain" },
        { name: "Svelte", icon: "devicon-svelte-plain" },
        { name: "Astro", icon: "devicon-astro-plain" },
        { name: "Laravel", icon: "devicon-laravel-original" }
    ];
    
    const row2 = [
        { name: "Node.js", icon: "devicon-nodejs-plain" },
        { name: "Tailwind", icon: "devicon-tailwindcss-original" },
        { name: "TypeScript", icon: "devicon-typescript-plain" },
        { name: "Golang", icon: "devicon-go-original-wordmark" },
        { name: "Docker", icon: "devicon-docker-plain" }
    ];
</script>

<section class="py-12 lg:py-16 relative overflow-hidden bg-slate-200/20 dark:bg-[#0b1120]/40 border-y border-slate-200/50 dark:border-white/5">
    <div class="container mx-auto px-6 mb-8 text-center md:text-left">
        <p class="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
            Architectural Arsenal & Core Stack
        </p>
    </div>

    <!-- Edge masks for smooth fade out -->
    <div class="absolute inset-y-0 left-0 w-[20vw] max-w-[200px] bg-gradient-to-r from-[#f0f4f8] dark:from-[#0b1120] to-transparent z-10 pointer-events-none"></div>
    <div class="absolute inset-y-0 right-0 w-[20vw] max-w-[200px] bg-gradient-to-l from-[#f0f4f8] dark:from-[#0b1120] to-transparent z-10 pointer-events-none"></div>

    <div class="flex flex-col gap-8 relative w-full overflow-hidden shrink-0 group">
        
        <!-- ROW 1 (Scrolls Left) -->
        <div class="flex w-max marquee-track-left">
            <!-- Repeat 4 times for seamless infinite scroll on ultra-wide screens -->
            {#each [1,2,3,4] as _}
                <div class="flex items-center justify-center gap-12 lg:gap-20 px-6 lg:px-10">
                    {#each row1 as tech}
                        <div class="flex items-center gap-3 lg:gap-4 shrink-0 group/item cursor-default opacity-80 hover:opacity-100 transition-opacity duration-300">
                            <i class="{tech.icon} text-4xl lg:text-5xl grayscale group-hover/item:grayscale-0 transition-all duration-500"></i>
                            <span class="font-outfit font-black text-2xl lg:text-3xl tracking-tight text-slate-800 dark:text-white transition-colors duration-500">
                                {tech.name}
                            </span>
                        </div>
                    {/each}
                </div>
            {/each}
        </div>

        <!-- ROW 2 (Scrolls Right) -->
        <div class="flex w-max marquee-track-right -ml-[25vw]">
            {#each [1,2,3,4] as _}
                <div class="flex items-center justify-center gap-12 lg:gap-20 px-6 lg:px-10">
                    {#each row2 as tech}
                        <div class="flex items-center gap-3 lg:gap-4 shrink-0 group/item cursor-default opacity-80 hover:opacity-100 transition-opacity duration-300">
                            <i class="{tech.icon} text-4xl lg:text-5xl grayscale group-hover/item:grayscale-0 transition-all duration-500"></i>
                            <span class="font-outfit font-black text-2xl lg:text-3xl tracking-tight text-slate-800 dark:text-white transition-colors duration-500">
                                {tech.name}
                            </span>
                        </div>
                    {/each}
                </div>
            {/each}
        </div>

    </div>
</section>

<style>
    .marquee-track-left {
        animation: scrollLeft 45s linear infinite;
    }
    .marquee-track-right {
        animation: scrollRight 45s linear infinite;
    }
    .group:hover .marquee-track-left,
    .group:hover .marquee-track-right {
        animation-play-state: paused;
    }
    @keyframes scrollLeft {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
    }
    @keyframes scrollRight {
        0% { transform: translateX(-50%); }
        100% { transform: translateX(0%); }
    }
</style>
