<script>
  import { onMount, tick } from 'svelte';
  import { Sun, Moon, Home, User, Briefcase, Layers, Clock, Mail } from 'lucide-svelte';

  const items = [
    { label: 'Home',     href: '#home',       id: 'home',       icon: Home },
    { label: 'About',    href: '#about',      id: 'about',      icon: User },
    { label: 'Work',     href: '#projects',   id: 'projects',   icon: Briefcase },
    { label: 'Services', href: '#services',   id: 'services',   icon: Layers },
    { label: 'Timeline', href: '#experience', id: 'experience', icon: Clock },
    { label: 'Contact',  href: '#contact',    id: 'contact',    icon: Mail },
  ];

  let isDark = false;
  let activeSection = 'home';
  let visible = false;
  let scrolled = false;

  let navRefs = [];
  let pillStyle = 'left:0;width:0;opacity:0;';

  onMount(() => {
    isDark = document.documentElement.classList.contains('dark');

    setTimeout(() => {
      visible = true;
      updatePill();
    }, 200);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting && e.intersectionRatio > 0.25) {
            activeSection = e.target.id;
            updatePill();
          }
        });
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: [0.25] }
    );
    document.querySelectorAll('section[id]').forEach(s => io.observe(s));

    const onScroll = () => { scrolled = window.scrollY > 24; };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updatePill);

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updatePill);
    };
  });

  async function updatePill() {
    await tick();
    const idx = items.findIndex(i => i.id === activeSection);
    if (idx !== -1 && navRefs[idx]) {
      const el = navRefs[idx];
      pillStyle = `left:${el.offsetLeft}px;width:${el.offsetWidth}px;opacity:1;`;
    }
  }

  function handleNav(e, id) {
    activeSection = id;
    updatePill();
    
    // Explicitly use Lenis for scrolling if available (fallback to default if not)
    const target = document.getElementById(id);
    if (target && window.lenis) {
      e.preventDefault();
      window.lenis.scrollTo(target, { offset: -70, duration: 1.2 });
    }
  }

  function toggleTheme() {
    isDark = !isDark;
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }
</script>

<nav
  class="navbar"
  class:visible
  class:scrolled
  aria-label="Main navigation"
>
  <div class="nav-inner">

    <!-- Sliding active pill -->
    <div class="nav-pill" style={pillStyle} aria-hidden="true"></div>

    <!-- Nav links -->
    <div class="nav-links">
      {#each items as item, i}
        <a
          href={item.href}
          bind:this={navRefs[i]}
          class="nav-link"
          class:active={activeSection === item.id}
          on:click={(e) => handleNav(e, item.id)}
          aria-current={activeSection === item.id ? 'page' : undefined}
        >
          <div class="nav-icon-wrap">
            <svelte:component this={item.icon} size={20} strokeWidth={2.5} class="nav-icon" />
          </div>
          <span class="nav-label">{item.label}</span>
        </a>
      {/each}
    </div>

    <div class="nav-sep" aria-hidden="true" style="display: none;"></div>

    <!-- Theme toggle -->
    <button
      class="nav-theme"
      on:click={toggleTheme}
      aria-label="Toggle {isDark ? 'light' : 'dark'} mode"
    >
      {#if isDark}
        <Sun size={15} strokeWidth={2.5} />
      {:else}
        <Moon size={15} strokeWidth={2.5} />
      {/if}
    </button>

  </div>
</nav>

<style>
  /* ─── Slide-in entrance ─── */
  .navbar {
    position: fixed;
    top: 18px;
    left: 50%;
    z-index: 9999;
    transform: translateX(-50%) translateY(-28px);
    opacity: 0;
    pointer-events: none;
    transition:
      transform 0.4s cubic-bezier(0.23, 1, 0.32, 1),
      opacity   0.4s cubic-bezier(0.23, 1, 0.32, 1);
  }
  .navbar.visible {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
    pointer-events: all;
  }

  /* ─── Glass container ─── */
  .nav-inner {
    position: relative;
    display: flex;
    align-items: center;
    gap: 2px;
    padding: 5px 6px;
    border-radius: 999px;

    background: rgba(255, 255, 255, 0.88);
    border: 1px solid rgba(37, 99, 235, 0.14);
    box-shadow:
      0 4px 28px rgba(37, 99, 235, 0.09),
      0 1px 4px rgba(0, 0, 0, 0.04),
      inset 0 1px 0 rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(16px) saturate(160%);
    -webkit-backdrop-filter: blur(16px) saturate(160%);

    transition:
      background 0.5s ease,
      border-color 0.5s ease,
      box-shadow 0.4s ease;
  }

  :global(.dark) .nav-inner {
    background: rgba(4, 10, 24, 0.85);
    border-color: rgba(59, 130, 246, 0.18);
    box-shadow:
      0 8px 40px rgba(0, 0, 0, 0.5),
      0 0 0 1px rgba(59, 130, 246, 0.07),
      inset 0 1px 0 rgba(255, 255, 255, 0.04);
  }

  .navbar.scrolled .nav-inner {
    box-shadow:
      0 8px 40px rgba(37, 99, 235, 0.14),
      0 2px 8px rgba(0, 0, 0, 0.06),
      inset 0 1px 0 rgba(255, 255, 255, 1);
  }
  :global(.dark) .navbar.scrolled .nav-inner {
    box-shadow:
      0 12px 48px rgba(0, 0, 0, 0.6),
      0 0 0 1px rgba(59, 130, 246, 0.1),
      inset 0 1px 0 rgba(255, 255, 255, 0.05);
  }

  /* ─── Sliding pill ─── */
  .nav-pill {
    position: absolute;
    top: 5px;
    bottom: 5px;
    border-radius: 999px;
    z-index: 0;
    pointer-events: none;
    background: linear-gradient(135deg, #2563eb 0%, #0891b2 100%);
    box-shadow:
      0 2px 14px rgba(37, 99, 235, 0.4),
      inset 0 1px 0 rgba(255, 255, 255, 0.22);
    /* Bouncy spring transition */
    transition:
      left    0.48s cubic-bezier(0.34, 1.56, 0.64, 1),
      width   0.48s cubic-bezier(0.34, 1.56, 0.64, 1),
      opacity 0.25s ease;
  }
  :global(.dark) .nav-pill {
    background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%);
    box-shadow:
      0 2px 18px rgba(59, 130, 246, 0.55),
      inset 0 1px 0 rgba(255, 255, 255, 0.18);
  }

  /* ─── Links wrapper ─── */
  .nav-links {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    padding: 0 1px;
  }

  /* ─── Link ─── */
  .nav-link {
    position: relative;
    z-index: 1;
    display: block;
    padding: 9px 17px;
    border-radius: 999px;
    font-family: 'Outfit', sans-serif;
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.01em;
    text-decoration: none;
    white-space: nowrap;
    color: #64748b;
    transition: color 0.25s ease;
  }

  .nav-icon-wrap {
    display: none;
  }
  .nav-label {
    display: block;
  }
  .nav-link:hover:not(.active) { color: #2563eb; }
  .nav-link.active { color: #ffffff; }

  :global(.dark) .nav-link { color: #64748b; }
  :global(.dark) .nav-link:hover:not(.active) { color: #93c5fd; }
  :global(.dark) .nav-link.active { color: #ffffff; }

  /* ─── Separator ─── */
  .nav-sep {
    width: 1px;
    height: 22px;
    flex-shrink: 0;
    margin: 0 4px;
    background: linear-gradient(to bottom,
      transparent,
      rgba(37, 99, 235, 0.22),
      transparent
    );
  }
  :global(.dark) .nav-sep {
    background: linear-gradient(to bottom,
      transparent,
      rgba(59, 130, 246, 0.25),
      transparent
    );
  }


  /* ─── Theme button ─── */
  .nav-theme {
    width: 36px;
    height: 36px;
    flex-shrink: 0;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: none;
    cursor: pointer;
    color: #94a3b8;
    transition:
      background 0.2s ease,
      color      0.2s ease,
      transform  0.25s ease;
  }
  .nav-theme:hover {
    background: rgba(37, 99, 235, 0.09);
    color: #2563eb;
    transform: rotate(18deg) scale(1.08);
  }
  .nav-theme:active { transform: scale(0.9); }

  :global(.dark) .nav-theme:hover {
    background: rgba(59, 130, 246, 0.13);
    color: #93c5fd;
  }

  /* ─── Mobile: iOS Bottom Dock ─── */
  @media (max-width: 860px) {
    .navbar {
      top: auto;
      bottom: max(14px, env(safe-area-inset-bottom));
      transform: translateX(-50%) translateY(40px);
      width: 94vw;
      max-width: 440px;
    }
    .navbar.visible {
      transform: translateX(-50%) translateY(0);
    }

    .nav-inner {
      padding: 6px 6px;
      border-radius: 20px;
      width: 100%;
      display: flex;
      justify-content: space-between;
      gap: 2px;
    }

    .nav-links {
      flex: 1;
      display: flex;
      justify-content: space-around;
      padding: 0;
    }

    .nav-link {
      flex: 1;
      padding: 8px 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      border-radius: 14px;
    }

    .nav-icon-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      transform: scale(1.05);
    }
    
    .nav-link.active .nav-icon-wrap {
      transform: translateY(-2px) scale(1.15);
    }

    .nav-label {
      font-size: 9.5px;
      font-weight: 700;
      letter-spacing: 0.02em;
      line-height: 1;
    }

    .nav-sep { 
      height: 32px; 
      margin: auto 4px;
    }

    .nav-theme {
      width: 44px;
      height: 44px;
      border-radius: 14px;
    }
    
    .nav-pill {
      border-radius: 14px;
    }
    
    /* Move shadow angle to top for bottom dock */
    .navbar.scrolled .nav-inner {
      box-shadow: 0 -8px 40px rgba(37,99,235,0.1), 0 -2px 10px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,1);
    }
    :global(.dark) .navbar.scrolled .nav-inner {
      box-shadow: 0 -8px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(59,130,246,0.1), inset 0 1px 0 rgba(255,255,255,0.05);
    }
  }
</style>