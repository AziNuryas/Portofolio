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
  let innerEl = null;
  let linksEl = null;
  let pillStyle = 'left:0;width:0;opacity:0;';

  // ── Swipe gesture state (iOS-style pill dock) ────────────────────────
  let dragStartX = null;
  let dragStartY = null;
  let dragging = false;
  let dragDx = 0;
  let lastDragEnd = 0;

  const isMobile = () =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 860px)').matches;

  onMount(() => {
    isDark = document.documentElement.classList.contains('dark');

    setTimeout(() => {
      visible = true;
      updatePill();
    }, 200);

    // Scroll spy driven by section positions (a narrow IntersectionObserver
    // band never reaches the threshold on tall sections, so the pill stayed
    // stuck on Home while scrolling About/Projects/etc.).
    let spyTicking = false;
    const updateActiveFromScroll = () => {
      spyTicking = false;
      const probe = window.innerHeight * 0.38;
      // Section DOM order differs from nav order (Projects renders after
      // Timeline), so pick the section nearest above the probe by position.
      let current = items[0].id;
      let bestTop = -Infinity;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= probe && top > bestTop) {
          bestTop = top;
          current = item.id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = items[items.length - 1].id;
      }
      if (current !== activeSection) {
        activeSection = current;
        updatePill();
      }
    };

    const onScroll = () => {
      scrolled = window.scrollY > 24;
      if (!spyTicking) {
        spyTicking = true;
        requestAnimationFrame(updateActiveFromScroll);
      }
    };
    const onResize = () => { updatePill(); updateActiveFromScroll(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    updateActiveFromScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  });

  async function updatePill(keepVisible = true) {
    await tick();
    const idx = items.findIndex(i => i.id === activeSection);
    if (idx !== -1 && navRefs[idx] && innerEl) {
      const el = navRefs[idx];
      const r = el.getBoundingClientRect();
      const ir = innerEl.getBoundingClientRect();
      if (r.width === 0) return;
      pillStyle = `left:${r.left - ir.left}px;width:${r.width}px;opacity:1;`;

      // Keep the active item centered when the mobile pill strip scrolls
      if (keepVisible && isMobile() && linksEl && linksEl.scrollWidth > linksEl.clientWidth + 2) {
        const targetLeft = el.offsetLeft - (linksEl.clientWidth - el.offsetWidth) / 2;
        linksEl.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      }
    }
  }

  function goTo(id, smooth = true) {
    activeSection = id;
    updatePill();
    const target = document.getElementById(id);
    if (target && window.lenis) {
      window.lenis.scrollTo(target, { offset: -70, duration: 1.2 });
    } else if (target) {
      target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
    }
  }

  function handleNav(e, id) {
    // A swipe just ended — don't treat the trailing click as a tap
    if (Date.now() - lastDragEnd < 350) {
      e.preventDefault();
      return;
    }
    activeSection = id;
    updatePill();

    // Explicitly use Lenis for scrolling if available (fallback to default if not)
    const target = document.getElementById(id);
    if (target && window.lenis) {
      e.preventDefault();
      window.lenis.scrollTo(target, { offset: -70, duration: 1.2 });
    }
  }

  // ── Touch / pointer swipe on the pill dock ────────────────────────────
  function onDockPointerDown(e) {
    if (!isMobile()) return;
    if (e.target.closest('.nav-theme')) return;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragDx = 0;
    dragging = false;
  }
  function onDockPointerMove(e) {
    if (!isMobile() || dragStartX === null) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    if (!dragging && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
      dragging = true;
      dragDx = dx;
    }
    if (dragging) {
      dragDx = dx;
      const pill = innerEl?.querySelector('.nav-pill');
      if (pill) pill.style.transform = `translateX(${dx * 0.55}px)`;
    }
  }
  function onDockPointerUp() {
    if (!isMobile() || dragStartX === null) return;
    const pill = innerEl?.querySelector('.nav-pill');
    if (dragging && Math.abs(dragDx) > 28) {
      const idx = items.findIndex(i => i.id === activeSection);
      const dir = dragDx < 0 ? 1 : -1;
      const next = Math.min(items.length - 1, Math.max(0, idx + dir));
      lastDragEnd = Date.now();
      if (next !== idx) goTo(items[next].id);
      if (pill) pill.style.transform = '';
    } else if (pill) {
      pill.style.transform = '';
    }
    dragging = false;
    dragDx = 0;
    dragStartX = null;
    dragStartY = null;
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
  <div
    class="nav-inner"
    bind:this={innerEl}
    on:pointerdown={onDockPointerDown}
    on:pointermove={onDockPointerMove}
    on:pointerup={onDockPointerUp}
    on:pointercancel={onDockPointerUp}
    on:pointerleave={onDockPointerUp}
  >
    <!-- Specular glass sheen (iOS liquid glass) -->
    <span class="nav-sheen" aria-hidden="true"></span>

    <!-- Sliding active pill -->
    <div class="nav-pill" style={pillStyle} aria-hidden="true"></div>

    <!-- Nav links -->
    <div class="nav-links" bind:this={linksEl} on:scroll={() => updatePill(false)}>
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

  /* ─── Glass sheen ─── */
  .nav-sheen {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    z-index: 0;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.55) 0%,
      rgba(255, 255, 255, 0.12) 38%,
      rgba(255, 255, 255, 0) 55%
    );
    opacity: 0;
    transition: opacity 0.4s ease;
  }
  :global(.dark) .nav-sheen {
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.14) 0%,
      rgba(255, 255, 255, 0.04) 40%,
      rgba(255, 255, 255, 0) 58%
    );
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

  /* ─── Mobile: iOS-style liquid glass pill dock with swipe ─── */
  @media (max-width: 860px) {
    .navbar {
      top: auto;
      bottom: max(12px, env(safe-area-inset-bottom));
      transform: translateX(-50%) translateY(40px);
      width: 94vw;
      max-width: 460px;
    }
    .navbar.visible {
      transform: translateX(-50%) translateY(0);
    }

    /* Liquid glass capsule */
    .nav-inner {
      padding: 6px;
      border-radius: 999px;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
      touch-action: pan-y;
      user-select: none;
      -webkit-user-select: none;

      background: linear-gradient(
        160deg,
        rgba(255, 255, 255, 0.72) 0%,
        rgba(255, 255, 255, 0.42) 55%,
        rgba(255, 255, 255, 0.56) 100%
      );
      border: 1px solid rgba(255, 255, 255, 0.7);
      box-shadow:
        0 10px 34px rgba(15, 23, 42, 0.16),
        0 2px 8px rgba(15, 23, 42, 0.06),
        inset 0 1px 0 rgba(255, 255, 255, 0.9),
        inset 0 -1px 0 rgba(15, 23, 42, 0.06);
      backdrop-filter: blur(26px) saturate(190%);
      -webkit-backdrop-filter: blur(26px) saturate(190%);
    }
    :global(.dark) .nav-inner {
      background: linear-gradient(
        160deg,
        rgba(30, 41, 59, 0.62) 0%,
        rgba(15, 23, 42, 0.48) 55%,
        rgba(15, 23, 42, 0.62) 100%
      );
      border-color: rgba(255, 255, 255, 0.14);
      box-shadow:
        0 12px 38px rgba(0, 0, 0, 0.55),
        inset 0 1px 0 rgba(255, 255, 255, 0.12),
        inset 0 -1px 0 rgba(0, 0, 0, 0.25);
    }

    .nav-sheen { opacity: 1; }

    .navbar.scrolled .nav-inner {
      box-shadow:
        0 -6px 30px rgba(37, 99, 235, 0.12),
        0 10px 34px rgba(15, 23, 42, 0.18),
        inset 0 1px 0 rgba(255, 255, 255, 0.95),
        inset 0 -1px 0 rgba(15, 23, 42, 0.06);
    }
    :global(.dark) .navbar.scrolled .nav-inner {
      box-shadow:
        0 12px 40px rgba(0, 0, 0, 0.65),
        inset 0 1px 0 rgba(255, 255, 255, 0.14),
        inset 0 -1px 0 rgba(0, 0, 0, 0.28);
    }

    /* Horizontally swipeable strip of nav items */
    .nav-links {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: stretch;
      justify-content: flex-start;
      gap: 2px;
      padding: 0 1px;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: none;
      -ms-overflow-style: none;
      -webkit-overflow-scrolling: touch;
      scroll-snap-type: x proximity;
      touch-action: pan-y;
    }
    .nav-links::-webkit-scrollbar { display: none; }

    .nav-link {
      flex: 0 0 auto;
      min-width: 50px;
      padding: 7px 8px 6px;
      scroll-snap-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      border-radius: 999px;
    }

    .nav-icon-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
      transform: scale(1.02);
    }
    .nav-link.active .nav-icon-wrap {
      transform: translateY(-1px) scale(1.12);
    }

    .nav-label {
      font-size: 8.5px;
      font-weight: 700;
      letter-spacing: 0.01em;
      line-height: 1;
      opacity: 0.82;
    }
    .nav-link.active .nav-label { opacity: 1; }

    .nav-sep {
      height: 30px;
      margin: auto 3px;
      flex-shrink: 0;
    }

    .nav-theme {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      flex-shrink: 0;
      background: rgba(255, 255, 255, 0.45);
      border: 1px solid rgba(255, 255, 255, 0.6);
      color: #475569;
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }
    :global(.dark) .nav-theme {
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(255, 255, 255, 0.12);
      color: #cbd5e1;
    }
    .nav-theme:hover { transform: scale(1.06); }
    .nav-theme:active { transform: scale(0.92); }

    /* Active pill — bright glass capsule */
    .nav-pill {
      top: 5px;
      bottom: 5px;
      border-radius: 999px;
      background: linear-gradient(135deg, #2563eb 0%, #0891b2 100%);
      box-shadow:
        0 4px 16px rgba(37, 99, 235, 0.42),
        inset 0 1px 0 rgba(255, 255, 255, 0.32),
        inset 0 -1px 0 rgba(0, 0, 0, 0.12);
      transition:
        left 0.5s cubic-bezier(0.34, 1.4, 0.64, 1),
        width 0.5s cubic-bezier(0.34, 1.4, 0.64, 1),
        opacity 0.25s ease;
    }
    :global(.dark) .nav-pill {
      background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%);
      box-shadow:
        0 4px 18px rgba(59, 130, 246, 0.55),
        inset 0 1px 0 rgba(255, 255, 255, 0.28),
        inset 0 -1px 0 rgba(0, 0, 0, 0.16);
    }

    .nav-link:active .nav-icon-wrap {
      transform: scale(0.9);
    }
  }

  @media (max-width: 360px) {
    .nav-label { font-size: 7.5px; }
    .nav-link { min-width: 44px; padding: 6px 6px 5px; }
    .nav-theme { width: 36px; height: 36px; }
  }
</style>