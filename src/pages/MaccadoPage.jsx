import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, MapPin, Phone } from 'lucide-react';
import { MACCADO_CONFIG } from '../data/maccadoConfig';
import MaccadoTunnelStage from '../components/maccado/MaccadoTunnelStage';

export default function MaccadoPage() {
  const prefersReducedMotion = useReducedMotion();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pageIdx, setPageIdx] = useState(0);

  const {
    brand,
    navItems,
    heroTunnelImages,
    story,
    menuPages,
    ambience,
    gallery,
    contact,
  } = MACCADO_CONFIG;

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById('maccado-home');
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top / Math.max(rect.height, 1), 0), 1);
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentMenu = menuPages[pageIdx] || menuPages[0];

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#1C1612]">
      {/* Slim Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#E5D9C5] bg-[#FAF6F0]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <a
            href="#maccado-home"
            className="text-lg font-black tracking-tight text-[#1C1612]"
          >
            Café <span className="font-serif italic font-normal text-[#D4A359]">{brand.italicWord}</span>
          </a>

          <nav aria-label="Café Maccado Navigation" className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs uppercase tracking-[0.16em] text-[#4E3E33] transition hover:text-[#E06D53]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E06D53] px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white transition hover:bg-[#cc5a40]"
          >
            <Phone className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Call</span>
          </a>
        </div>
      </header>

      <main>
        {/* 1. Immersive 3D Photo-Tunnel Hero */}
        <section
          id="maccado-home"
          className="relative flex min-h-[88vh] items-center justify-center overflow-hidden px-6 text-center"
        >
          <MaccadoTunnelStage
            images={heroTunnelImages}
            scrollProgress={scrollProgress}
            reducedMotion={Boolean(prefersReducedMotion)}
          />
          <div className="relative z-10 rounded-3xl bg-[#FAF6F0]/80 px-8 py-10 shadow-xl backdrop-blur-md sm:px-14">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#E06D53] font-semibold">
              Artisan Café &amp; Bakery
            </p>
            <h1 className="mt-3 text-5xl font-black tracking-tight text-[#1C1612] sm:text-7xl">
              Café <span className="font-serif italic font-normal text-[#D4A359]">{brand.italicWord}</span>
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm text-[#4E3E33]">
              {brand.tagline}
            </p>
          </div>
        </section>

        {/* 2. Restaurant Story */}
        <section id="maccado-about" className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid items-center gap-10 rounded-3xl border border-[#E5D9C5] bg-white p-6 shadow-sm md:grid-cols-12 md:p-10">
            <div className="md:col-span-6">
              <p className="text-xs uppercase tracking-[0.26em] text-[#E06D53] font-semibold">
                {story.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#1C1612] sm:text-4xl">
                {story.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4E3E33] sm:text-base">
                {story.body}
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl md:col-span-6">
              <img
                src={story.image}
                alt={story.title}
                loading="lazy"
                className="h-72 w-full object-cover sm:h-80"
              />
            </div>
          </div>
        </section>

        {/* 3. Interactive CSS 3D Page-Turn Menu Book */}
        <section id="maccado-menu" className="mx-auto max-w-5xl px-6 py-20">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#D4A359] font-semibold">
                Menu Book
              </p>
              <h2 className="mt-1 text-3xl font-bold text-[#1C1612]">
                {currentMenu.title}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous menu page"
                onClick={() => setPageIdx((i) => (i - 1 + menuPages.length) % menuPages.length)}
                className="rounded-full border border-[#D4A359]/40 bg-white p-2.5 text-[#1C1612] transition hover:bg-[#FAF6F0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E06D53]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-xs font-mono text-[#4E3E33]">
                {pageIdx + 1} / {menuPages.length}
              </span>
              <button
                type="button"
                aria-label="Next menu page"
                onClick={() => setPageIdx((i) => (i + 1) % menuPages.length)}
                className="rounded-full border border-[#D4A359]/40 bg-white p-2.5 text-[#1C1612] transition hover:bg-[#FAF6F0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E06D53]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div style={{ perspective: '1400px' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentMenu.slot}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: -18 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: 18 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-8 rounded-3xl border border-[#E5D9C5] bg-white p-6 shadow-md md:grid-cols-12 md:p-10"
              >
                <div className="space-y-5 md:col-span-6">
                  {currentMenu.items.map((item) => (
                    <div key={item.name} className="border-b border-[#FAF6F0] pb-3">
                      <h3 className="text-base font-bold text-[#1C1612]">{item.name}</h3>
                      <p className="mt-1 text-xs text-[#6B5B4E]">{item.note}</p>
                    </div>
                  ))}
                </div>
                <div className="overflow-hidden rounded-2xl md:col-span-6">
                  <img
                    src={currentMenu.image}
                    alt={currentMenu.title}
                    loading="lazy"
                    className="h-64 w-full object-cover"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* 4. Shop Ambience & Gallery */}
        <section id="maccado-ambience" className="mx-auto max-w-6xl px-6 py-16">
          <div className="overflow-hidden rounded-3xl border border-[#E5D9C5] bg-white shadow-sm">
            <img
              src={ambience.image}
              alt={ambience.title}
              loading="lazy"
              className="h-72 w-full object-cover sm:h-96"
            />
            <div className="p-6 text-center">
              <p className="text-xs uppercase tracking-[0.26em] text-[#D4A359] font-semibold">
                {ambience.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#1C1612]">{ambience.title}</h2>
            </div>
          </div>

          <div id="maccado-gallery" className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {gallery.map((item) => (
              <div
                key={item.slot}
                className="overflow-hidden rounded-2xl border border-[#E5D9C5] bg-white p-1.5 shadow-xs"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        {/* 5. Contact & Visit */}
        <section id="maccado-contact" className="mx-auto max-w-5xl px-6 py-20">
          <div className="rounded-3xl border border-[#E5D9C5] bg-white p-8 text-center shadow-sm sm:p-12">
            <p className="text-xs uppercase tracking-[0.26em] text-[#E06D53] font-semibold">
              Contact &amp; Visit
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#1C1612]">Visit Café Maccado</h2>
            <div className="mt-6 flex flex-col items-center justify-center gap-4 text-sm text-[#4E3E33] sm:flex-row sm:gap-8">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#E06D53]" />
                {contact.address}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#D4A359]" />
                {contact.hours}
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5D9C5] py-8 text-center text-xs text-[#6B5B4E]">
        © {new Date().getFullYear()} {brand.name} · {contact.address}
      </footer>
    </div>
  );
}
