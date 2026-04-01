<script>
    import { ArrowUpRight, Mail, MessageCircle, AtSign, Send } from 'lucide-svelte';
</script>

<section id="contact" class="py-32 relative overflow-hidden transition-colors duration-500 bg-transparent">
    
    <!-- Soft violet glow center -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] pointer-events-none transition-opacity duration-500 opacity-60 dark:opacity-100"
        style="background: radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%); filter: blur(60px);"></div>

    <div class="container mx-auto px-6 lg:px-12 relative z-10">

        <!-- Giant CTA header -->
        <div class="gsap-reveal mb-16">
            <div class="sec-line"><span>Let's Build</span></div>
            <h2 class="font-outfit font-black leading-[0.9] tracking-tighter text-slate-900 dark:text-white transition-colors duration-500" style="font-size: clamp(3.5rem, 10vw, 11rem);">
                Say <span class="grad-pink-violet">Hello!</span>
            </h2>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 gsap-reveal">

            <!-- Left: contact cards -->
            <div class="lg:col-span-5 flex flex-col gap-4">
                <p class="text-base leading-relaxed max-w-md mb-4 text-slate-600 dark:text-slate-400 transition-colors">
                    Punya idea project, tawaran freelance, atau sekadar ingin mengobrol tentang <span class="font-semibold text-slate-900 dark:text-white transition-colors">web dev</span>? Inbox saya terbuka.
                </p>

                {#each [
                    { href: 'mailto:azinuryas@gmail.com', icon: Mail, label: 'Email', value: 'azinuryas@gmail.com', accent: '#7c3aed', 
                      bg: 'bg-violet-50 dark:bg-violet-900/10', border: 'border-violet-200 dark:border-violet-500/20' },
                    { href: 'https://wa.me/6285134301278', icon: MessageCircle, label: 'WhatsApp', value: '+62 851 3430 1278', accent: '#059669', 
                      bg: 'bg-emerald-50 dark:bg-emerald-900/10', border: 'border-emerald-200 dark:border-emerald-500/20' },
                    { href: 'https://t.me/azinuryas', icon: Send, label: 'Telegram', value: '@azinuryas', accent: '#0891b2', 
                      bg: 'bg-cyan-50 dark:bg-cyan-900/10', border: 'border-cyan-200 dark:border-cyan-500/20' },
                    { href: 'https://instagram.com/azinurr_', icon: AtSign, label: 'Instagram', value: '@azinurr_', accent: '#db2777', 
                      bg: 'bg-pink-50 dark:bg-pink-900/10', border: 'border-pink-200 dark:border-pink-500/20' },
                ] as c}
                <a href={c.href} target="_blank" class="group flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md {c.bg} {c.border} border hover:border-transparent dark:hover:border-transparent">
                    <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 {c.bg} border {c.border}"
                        style="color: {c.accent};">
                        <svelte:component this={c.icon} size={18} />
                    </div>
                    <div class="flex-1 min-w-0">
                        <div class="font-mono text-[10px] uppercase tracking-widest mb-0.5" style="color: {c.accent}; opacity: 0.8;">{c.label}</div>
                        <div class="text-sm font-semibold truncate text-slate-900 dark:text-white transition-colors">{c.value}</div>
                    </div>
                    <ArrowUpRight size={16} class="group-hover:-rotate-12 transition-transform duration-300 shrink-0" style="color: {c.accent}; opacity: 0.5;" />
                </a>
                {/each}
            </div>

            <!-- Right: form -->
            <div class="lg:col-span-7">
                <form class="flex flex-col gap-6" on:submit|preventDefault>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div class="flex flex-col gap-2">
                            <label for="ct-name" class="font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400">Name</label>
                            <input id="ct-name" type="text" placeholder="John Doe"
                                class="bg-transparent pb-3 text-slate-900 dark:text-white focus:outline-none transition-colors border-b-2 border-slate-200 dark:border-white/10 focus:border-violet-500 dark:focus:border-violet-400 placeholder:text-slate-400 dark:placeholder:text-slate-600" />
                        </div>
                        <div class="flex flex-col gap-2">
                            <label for="ct-email" class="font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400">Email</label>
                            <input id="ct-email" type="email" placeholder="john@example.com"
                                class="bg-transparent pb-3 text-slate-900 dark:text-white focus:outline-none transition-colors border-b-2 border-slate-200 dark:border-white/10 focus:border-violet-500 dark:focus:border-violet-400 placeholder:text-slate-400 dark:placeholder:text-slate-600" />
                        </div>
                    </div>
                    <div class="flex flex-col gap-2 mt-2">
                        <label for="ct-msg" class="font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400">Message</label>
                        <textarea id="ct-msg" rows="4" placeholder="Your message..."
                            class="bg-transparent pb-3 text-slate-900 dark:text-white focus:outline-none resize-none transition-colors border-b-2 border-slate-200 dark:border-white/10 focus:border-violet-500 dark:focus:border-violet-400 placeholder:text-slate-400 dark:placeholder:text-slate-600"></textarea>
                    </div>
                    <button type="submit" class="group self-start mt-4 inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-sm text-white transition-all duration-300 hover:scale-[0.97] active:scale-95 bg-gradient-to-br from-violet-600 to-pink-500 shadow-lg shadow-violet-500/30">
                        Send Message
                        <ArrowUpRight size={17} class="group-hover:-rotate-12 transition-transform" />
                    </button>
                </form>
            </div>
        </div>

        <!-- Footer -->
        <div class="mt-28 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 gsap-reveal border-t border-slate-200 dark:border-white/10 transition-colors duration-500">
            <div class="font-outfit font-black text-2xl text-slate-900 dark:text-white transition-colors duration-500">Azi<span class="grad-violet-cyan">.</span></div>
            <div class="font-mono text-xs text-center text-slate-500 dark:text-slate-400 transition-colors">&copy; 2026 Azi Nuryas · Astro + Svelte + GSAP</div>
            <div class="flex gap-5">
                {#each [{href:'https://github.com/azinuryas',l:'GitHub'},{href:'https://instagram.com/azinurr_',l:'Instagram'}] as lnk}
                <a href={lnk.href} target="_blank" class="font-mono text-xs uppercase tracking-widest transition-colors text-slate-500 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400">{lnk.l}</a>
                {/each}
            </div>
        </div>
    </div>
</section>
