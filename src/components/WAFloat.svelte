<script>
    import { onMount } from 'svelte';
    import { MessageCircle, X, ArrowUp } from 'lucide-svelte';
    let isOpen = false;

    onMount(() => {
        const backTop = document.getElementById('back-top-btn');
        const handleScroll = () => {
            if (!backTop) return;
            if (window.scrollY > 500) {
                backTop.style.opacity = '1';
                backTop.style.pointerEvents = 'auto';
                backTop.style.transform = 'translateY(0)';
            } else {
                backTop.style.opacity = '0';
                backTop.style.pointerEvents = 'none';
                backTop.style.transform = 'translateY(8px)';
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    });

    function scrollTop() {
        if (window.lenis) {
            window.lenis.scrollTo(0, { duration: 1.5 });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
</script>

<!-- WA Floating Group (bottom-right, elevated on mobile to avoid dock collision) -->
<div class="fixed bottom-[84px] md:bottom-7 right-5 md:right-6 z-[9990] flex flex-col items-end gap-3">
    
    <!-- QR Popup -->
    <div
        class="qr-popup w-52 overflow-hidden"
        style="
            opacity: {isOpen ? 1 : 0};
            transform: scale({isOpen ? 1 : 0.88}) translateY({isOpen ? 0 : 10}px);
            pointer-events: {isOpen ? 'auto' : 'none'};
            border-radius: 20px;
            background: rgba(10,10,18,0.96);
            border: 1px solid rgba(255,255,255,0.07);
            box-shadow: 0 24px 64px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.02), inset 0 1px 0 rgba(255,255,255,0.05);
            backdrop-filter: blur(14px) saturate(150%);
            transition: opacity 0.3s cubic-bezier(0.4,0,0.2,1), transform 0.35s cubic-bezier(0.34,1.4,0.64,1);
            transform-origin: bottom right;
        "
    >
        <!-- Top accent stripe -->
        <div style="height: 2px; background: linear-gradient(90deg, #25d366, #128c7e, transparent);"></div>

        <div class="p-5 flex flex-col items-center gap-4">
            <!-- Avatar + name row -->
            <div class="flex items-center gap-3 w-full">
                <div class="w-8 h-8 rounded-full flex items-center justify-center font-outfit font-black text-sm text-white shrink-0"
                    style="background: linear-gradient(135deg, #25d366, #128c7e); box-shadow: 0 0 12px rgba(37,211,102,0.3);">A</div>
                <div>
                    <div class="text-white font-bold text-xs font-outfit leading-none">Azi Nuryas</div>
                    <div class="flex items-center gap-1 mt-1">
                        <div class="w-1.5 h-1.5 rounded-full bg-[#25d366] animate-pulse"></div>
                        <span class="text-[10px] font-mono" style="color: #4ade80; opacity: 0.8;">Online</span>
                    </div>
                </div>
                <div class="ml-auto font-mono text-[9px] uppercase tracking-widest" style="color: #334155;">WhatsApp</div>
            </div>

            <!-- Divider -->
            <div class="w-full" style="height: 1px; background: rgba(255,255,255,0.05);"></div>

            <!-- QR Code — dark-themed, no harsh white box -->
            <div class="relative flex items-center justify-center" style="padding: 10px; border-radius: 14px; background: rgba(255,255,255,0.97);">
                <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=https%3A%2F%2Fwa.me%2F6285134301278&bgcolor=f8f8f8&color=0a0a12&margin=2&qzone=1"
                    alt="WhatsApp QR"
                    class="block rounded-md"
                    style="width: 108px; height: 108px;"
                    loading="lazy"
                    width="108" height="108"
                />
                <!-- Subtle corner marks -->
                <span class="absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 rounded-tl-sm" style="border-color: #25d366;"></span>
                <span class="absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 rounded-tr-sm" style="border-color: #25d366;"></span>
                <span class="absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 rounded-bl-sm" style="border-color: #25d366;"></span>
                <span class="absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 rounded-br-sm" style="border-color: #25d366;"></span>
            </div>

            <p class="font-mono text-[9px] uppercase tracking-[0.2em] text-center" style="color: #334155;">Scan to open chat</p>

            <!-- CTA Button -->
            <a
                href="https://wa.me/6285134301278" target="_blank"
                class="w-full py-2.5 rounded-[12px] text-center text-xs font-bold text-white transition-all duration-200 hover:brightness-110 hover:-translate-y-px active:scale-95"
                style="background: linear-gradient(135deg, #25d366 0%, #1aaa55 100%); box-shadow: 0 4px 16px rgba(37,211,102,0.25);"
            >
                Open WhatsApp →
            </a>
        </div>
    </div>


    <!-- FAB Button -->
    <button
        on:click={() => isOpen = !isOpen}
        class="relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 active:scale-90"
        style="
            background: linear-gradient(135deg, #25d366, #128c7e);
            box-shadow: 0 8px 28px rgba(37,211,102,0.45);
            transform: scale({isOpen ? 0.9 : 1}) rotate({isOpen ? 45 : 0}deg);
        "
        aria-label="Chat WhatsApp"
    >
        {#if !isOpen}
            <span class="absolute inset-0 rounded-full animate-ping bg-[#25d366]/40 pointer-events-none"></span>
        {/if}
        {#if !isOpen}
            <MessageCircle size={26} class="text-white" />
        {:else}
            <X size={26} class="text-white" />
        {/if}
    </button>
</div>

<!-- Back to Top (bottom-left, elevated on mobile) -->
<button
    id="back-top-btn"
    on:click={scrollTop}
    class="fixed bottom-[84px] md:bottom-7 left-5 md:left-6 z-[9990] w-11 h-11 rounded-full font-mono text-sm flex items-center justify-center transition-all duration-300 active:scale-90 hover:scale-110"
    style="
        opacity: 0;
        pointer-events: none;
        transform: translateY(8px);
        background: rgba(9,9,11,0.85);
        border: 1px solid rgba(255,255,255,0.08);
        color: white;
        box-shadow: 0 4px 20px rgba(0,0,0,0.5);
        backdrop-filter: blur(8px);
        transition: opacity 0.3s ease, transform 0.3s ease;
    "
    aria-label="Back to top"
>
    <ArrowUp size={18} class="text-white/90" />
</button>
