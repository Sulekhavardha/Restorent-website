import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { SHIFAT_PORTFOLIO_CONFIG } from '../data/shifatPortfolioConfig';
import ShifatThreeStage from '../components/shifat/ShifatThreeStage';

export default function ShifatPortfolioPage() {
  const prefersReducedMotion = useReducedMotion();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [paused, setPaused] = useState(false);

  const { brand, sections, underwater, project, forest, contact } =
    SHIFAT_PORTFOLIO_CONFIG;

  useEffect(() => {
    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const p = docH > 0 ? window.scrollY / docH : 0;
      setScrollProgress(Math.min(Math.max(p, 0), 1));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#040814] text-white selection:bg-sky-400/30">
      <ShifatThreeStage
        scrollProgress={scrollProgress}
        paused={paused}
        reducedMotion={Boolean(prefersReducedMotion)}
      />

      {/* Restrained Persistent Header + Scroll Indicator */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#040814]/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#hero-gem"
            className="text-sm font-bold tracking-[0.26em] text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {brand.mark}
          </a>

          <nav aria-label="Portfolio sections" className="hidden md:flex items-center gap-6">
            {sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="text-[11px] uppercase tracking-[0.2em] text-slate-300 transition hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {sec.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <span className="text-[11px] font-mono text-sky-300">
              {Math.round(scrollProgress * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume 3D motion' : 'Pause 3D motion'}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] uppercase tracking-wider text-slate-200 transition hover:border-sky-400/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              <span className="hidden sm:inline">{paused ? 'Play' : 'Pause'}</span>
            </button>
          </div>
        </div>
        <div
          className="h-[2px] bg-gradient-to-r from-sky-400 via-violet-500 to-red-500 transition-all duration-150"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </header>

      <main className="relative z-10">
        {/* 01. Hero / Refractive Gemstone */}
        <section
          id="hero-gem"
          className="flex min-h-[92vh] flex-col items-center justify-center px-6 text-center"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <p className="mb-4 text-xs uppercase tracking-[0.34em] text-sky-300">
              {brand.role}
            </p>
            <h1 className="text-5xl font-black tracking-tight text-white sm:text-7xl md:text-8xl">
              {brand.name}
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {brand.heroTagline}
            </p>
          </motion.div>
        </section>

        {/* 02. Underwater Descent */}
        <section
          id="underwater-field"
          className="flex min-h-[75vh] items-center justify-center px-6 py-24"
        >
          <div className="mx-auto max-w-3xl rounded-3xl border border-sky-400/20 bg-[#040B1E]/80 p-8 text-center backdrop-blur-md sm:p-14">
            <p className="text-xs uppercase tracking-[0.3em] text-sky-300">
              {underwater.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-5xl">
              {underwater.title}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
              {underwater.description}
            </p>
          </div>
        </section>

        {/* 03. Framed Space Project */}
        <section id="project-space-frame" className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid items-center gap-8 rounded-3xl border border-violet-500/25 bg-[#050816]/85 p-6 backdrop-blur-md md:grid-cols-12 md:p-10">
            <div className="md:col-span-5">
              <p className="text-xs uppercase tracking-[0.28em] text-violet-300">
                {project.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                {project.title}
              </h2>
              <p className="mt-2 text-xs uppercase tracking-widest text-sky-300">
                {project.category}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {project.description}
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/15 md:col-span-7">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>
          </div>
        </section>

        {/* 04. Astronaut & Forest World Passage */}
        <section id="astronaut-forest" className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid items-center gap-8 rounded-3xl border border-red-500/25 bg-[#070B18]/85 p-6 backdrop-blur-md md:grid-cols-12 md:p-10">
            <div className="overflow-hidden rounded-2xl border border-white/15 md:col-span-7">
              <img
                src={forest.image}
                alt={forest.title}
                loading="lazy"
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>
            <div className="md:col-span-5">
              <p className="text-xs uppercase tracking-[0.28em] text-red-400">
                {forest.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                {forest.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {forest.description}
              </p>
            </div>
          </div>
        </section>

        {/* 05. Contact Ending */}
        <section
          id="contact-scene"
          className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-24 text-center"
        >
          <div className="max-w-2xl rounded-3xl border border-white/15 bg-[#040814]/85 p-10 backdrop-blur-md">
            <p className="text-xs uppercase tracking-[0.3em] text-sky-300">
              {contact.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-5xl">
              {contact.title}
            </h2>
            <a
              href={contact.ctaHref}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 via-violet-500 to-red-500 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              {contact.ctaLabel}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
