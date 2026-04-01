<script>
    import { onMount, tick } from 'svelte';
    import { Sun, Moon } from 'lucide-svelte';

    const items = [
        { label: 'Home',     href: '#home',       id: 'home' },
        { label: 'About',    href: '#about',      id: 'about' },
        { label: 'Work',     href: '#projects',   id: 'projects' },
        { label: 'Services', href: '#services',   id: 'services' },
        { label: 'Timeline', href: '#experience', id: 'experience' },
        { label: 'Contact',  href: '#contact',    id: 'contact' },
    ];

    let isDark = false;
    let activeSection = 'home';
    let visible = false;
    
    let navRefs = [];
    let indicatorStyle = 'left: 0px; width: 0px; opacity: 0;';

    onMount(() => {
        isDark = document.documentElement.classList.contains('dark');
        setTimeout(() => { visible = true; updateIndicator(); }, 150);

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting && e.intersectionRatio > 0.3) {
                    activeSection = e.target.id;
                    updateIndicator();
                }
            });
        }, { rootMargin: '-30% 0px -60% 0px', threshold: [0.3] });

        document.querySelectorAll('section[id]').forEach(s => observer.observe(s));
        window.addEventListener('resize', updateIndicator);

        return () => { observer.disconnect(); window.removeEventListener('resize', updateIndicator); };
    });

    async function updateIndicator() {
        await tick();
        const idx = items.findIndex(i => i.id === activeSection);
        if (idx !== -1 && navRefs[idx]) {
            const el = navRefs[idx];
            indicatorStyle = `left: ${el.offsetLeft}px; width: ${el.offsetWidth}px; opacity: 1;`;
        }
    }

    function toggleTheme() {
        isDark = !isDark;
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    }
</script>

<nav class="fixed top-6 left-1/2 z-[9999] transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)]"
    style="transform: translateX(-50%) translateY({visible ? 0 : -150}%); opacity: {visible ? 1 : 0};">

    <!-- Premium glass container responsive to true Light/Dark -->
    <div class="nav-container flex items-center transition-colors duration-500">
        
        <!-- Sliding Indicator -->
        <div class="active-indicator" style={indicatorStyle}></div>

        <div class="flex items-center relative z-10 px-1 py-1">
            {#each items as item, i}
                <a href={item.href} bind:this={navRefs[i]} on:click={() => {activeSection = item.id; updateIndicator();}}
                    class="nav-link relative px-4 md:px-5 py-2 md:py-2.5 rounded-full text-[12px] md:text-[13px] font-bold tracking-wide transition-colors duration-400"
                    class:active={activeSection === item.id}>
                    {item.label}
                </a>
            {/each}
        </div>

        <div class="w-px h-6 bg-slate-300/50 dark:bg-white/10 mx-1 md:mx-2 transition-colors duration-500"></div>

        <button on:click={toggleTheme} aria-label="Toggle theme"
            class="theme-btn relative z-10 w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full transition-colors mr-1">
            {#if isDark}
                <Sun size={17} strokeWidth={2.5} class="text-slate-300 hover:text-white transition-colors" />
            {:else}
                <Moon size={17} strokeWidth={2.5} class="text-slate-500 hover:text-violet-600 transition-colors" />
            {/if}
        </button>
    </div>
</nav>

<style>
    .nav-container {
        position: relative;
        background: rgba(255, 255, 255, 0.85);
        border: 1px solid rgba(255, 255, 255, 0.9);
        border-radius: 999px;
        backdrop-filter: blur(28px) saturate(200%);
        -webkit-backdrop-filter: blur(28px) saturate(200%);
        box-shadow: 0 10px 40px -10px rgba(124, 58, 237, 0.15), 0 1px 3px rgba(0, 0, 0, 0.05);
    }
    :global(.dark) .nav-container {
        background: rgba(10, 15, 28, 0.6);
        border-color: rgba(255, 255, 255, 0.08);
        box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.05);
    }

    .active-indicator {
        position: absolute; top: 4px; bottom: 4px; z-index: 0;
        background: linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%);
        box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3), inset 0 1px 1px rgba(255,255,255,0.2);
        border-radius: 999px;
        transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    :global(.dark) .active-indicator {
        background: linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%);
        box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4), inset 0 1px 1px rgba(255,255,255,0.2);
    }

    .nav-link { color: #64748b; }
    :global(.dark) .nav-link { color: #94a3b8; }
    
    .nav-link.active { color: #ffffff !important; }

    .nav-link:not(.active):hover { color: #7c3aed; }
    :global(.dark) .nav-link:not(.active):hover { color: #ffffff; }

    .theme-btn:hover { background: rgba(124, 58, 237, 0.08); }
    :global(.dark) .theme-btn:hover { background: rgba(255, 255, 255, 0.1); }
</style>
