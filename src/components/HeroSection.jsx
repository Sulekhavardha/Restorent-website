import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowDown, ArrowRight, Calendar, MapPin } from 'lucide-react';
import MagneticButton from './motion/MagneticButton';
import HeroDomeGallery from './motion/HeroDomeGallery';
import { BRAND_INFO } from '../data/restaurantData';

export default function HeroSection({ onOpenReservation }) {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const ptrX = useMotionValue(0);
  const ptrY = useMotionValue(0);
  const smoothPtrX = useSpring(ptrX, { stiffness: 90, damping: 20 });
  const smoothPtrY = useSpring(ptrY, { stiffness: 90, damping: 20 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 85, damping: 22 });

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    ptrX.set((e.clientX - rect.left) / rect.width - 0.5);
    ptrY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        ptrX.set(0);
        ptrY.set(0);
      }}
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0A0908] text-[#F6F1E7] pt-24 sm:pt-28 pb-10"
    >
      {/* Subtle Warm-Gold Radial Atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(229,169,59,0.14)_0%,rgba(20,16,12,0.55)_48%,#0A0908_85%)]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/80 to-transparent" />
      </div>

      {/* Top Quiet Metadata Bar */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 flex items-center justify-between text-[11px] uppercase tracking-[0.26em] text-[#C8B9A2]/80">
        <span className="inline-flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 text-[#E5A93B]" />
          {BRAND_INFO?.location || 'Lucknow • Fine Dining'}
        </span>
        <span className="hidden sm:inline-block border border-[#E5A93B]/30 rounded-full px-3 py-1 text-[10px] text-[#E5A93B]">
          Curated 3D Gallery
        </span>
      </div>

      {/* Centerpiece: Perspective-Curved 3D Dome Gallery */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-end min-h-[420px] sm:min-h-[500px]">
        <HeroDomeGallery
          scrollProgress={smoothScroll}
          pointerX={smoothPtrX}
          pointerY={smoothPtrY}
          reducedMotion={prefersReducedMotion}
          className="inset-x-0 top-0 bottom-16 opacity-95"
        />

        {/* Editorial Heading & Warm-Gold Rule */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 mx-auto w-full max-w-5xl px-6 text-center pt-48 sm:pt-56"
        >
          <div className="mx-auto mb-5 h-px w-20 bg-gradient-to-r from-transparent via-[#E5A93B] to-transparent" />
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#E5A93B] mb-3">
            Awadhi Heritage &amp; Contemporary Craft
          </p>
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl font-semibold tracking-tight leading-[0.95] bg-gradient-to-r from-[#FFF3D6] via-[#F5C45E] to-[#E06D3B] bg-clip-text text-transparent drop-shadow-[0_6px_28px_rgba(229,169,59,0.28)]">
            {BRAND_INFO?.name || 'RANGREZZA'}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-[#F5D799] leading-relaxed">
            {BRAND_INFO?.tagline ||
              'Slow-simmered royal recipes, warm copper-lit ambience, and timeless hospitality.'}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              onClick={onOpenReservation}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#E5A93B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#140E09] transition hover:bg-[#f0b94f]"
            >
              <Calendar className="h-4 w-4" />
              Reserve a Table
            </MagneticButton>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full border border-[#E5A93B]/35 bg-[#16120E]/70 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F6F1E7] backdrop-blur-sm transition hover:border-[#E5A93B] hover:text-[#E5A93B]"
            >
              Explore Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="relative z-10 mt-10 flex justify-center">
        <a
          href="#experience"
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[#C8B9A2]/75 transition hover:text-[#E5A93B]"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#E5A93B]" />
        </a>
      </div>
    </section>
  );
}
