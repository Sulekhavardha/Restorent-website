import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowDown, Download, Search, UtensilsCrossed } from 'lucide-react';
import usePageAnimations from '../hooks/usePageAnimations';
import KineticPageHero from '../components/motion/KineticPageHero';
import EditorialDepthBackdrop from '../components/motion/EditorialDepthBackdrop';
import SectionBackdrop from '../components/motion/SectionBackdrop';
import SignatureDishesSection from '../components/SignatureDishesSection';
import ChefSpecialSection from '../components/ChefSpecialSection';
import CulinaryPocketShowcase from '../components/motion/CulinaryPocketShowcase';
import CinematicImageSlider from '../components/motion/CinematicImageSlider';
import RestaurantVibeBackground from '../components/RestaurantVibeBackground';
import { BRAND_INFO, FULL_MENU_CATEGORIES, MENU_PDF_URL } from '../data/restaurantData';

const MENU_GROUPS = ['All', 'Drinks & Shakes', 'Quick Bites & World', 'Tandoor & Kebabs', 'Chinese', 'Indian Mains', 'Breads, Biryani & Sweets'];

export default function RestaurantPage() {
  const navigate = useNavigate();
  const pageRef = useRef(null);
  usePageAnimations(pageRef);
  const [group, setGroup] = useState('All');
  const [query, setQuery] = useState('');
  const [activeCatIdx, setActiveCatIdx] = useState(0);

  const visibleCats = FULL_MENU_CATEGORIES.filter((c) => {
    const matchesGroup = group === 'All' || c.group === group;
    const q = query.trim().toLowerCase();
    if (!q) return matchesGroup;
    const matchesTitle = c.title.toLowerCase().includes(q) || c.group.toLowerCase().includes(q);
    const matchesItem = c.items.some((i) => i.name.toLowerCase().includes(q));
    return matchesGroup && (matchesTitle || matchesItem);
  });

  return (
    <div ref={pageRef} className="relative overflow-x-clip">
      <EditorialDepthBackdrop />
      <KineticPageHero
        layout="floating-triptych"
        variant="culinary"
        frameShape="pill-top"
        bgBase="#26130C"
        scrimGradient="linear-gradient(to bottom, rgba(38,19,12,0.74), rgba(56,28,16,0.40), rgba(26,13,8,0.90))"
        accentColor="#F6AA28"
        secondaryAccent="#C95B2B"
        canvasProps={{
          palette: ['#F6AA28', '#C95B2B', '#FDE68A'],
          density: 0.000085,
          maxNodes: 68,
        }}
        pillIcon={UtensilsCrossed}
        pillText="Fine Dining & World Kitchen"
        titleLeading="Rangrezza"
        titleHighlight="Menu"
        subtitle="From Mocktails, Shakes, Soups, Pizzas & Sizzlers to Clay-Oven Tandoor, Chinese Platters, Royal Curries, Biryanis & Desserts."
        primaryCta={{
          label: 'Download Menu (PDF)',
          icon: Download,
          href: MENU_PDF_URL,
          external: true,
          textColor: '#26130C',
        }}
        secondaryCta={{
          label: 'Explore Categories',
          icon: ArrowDown,
          onClick: () => document.getElementById('menu-categories')?.scrollIntoView({ behavior: 'smooth' }),
        }}
        metaItems={[
          { strong: '150+', label: 'Signature Dishes' },
          { strong: 'Copper-Handi', label: 'Awadhi Craft' },
          { strong: BRAND_INFO.hours.dining, label: '' },
        ]}
        frames={[
          { src: '/images/rangrezza-platter-real.jpg', label: 'Grand Tandoor Platter', meta: 'Live Charcoal Clay Oven' },
          { src: '/images/dish-biryani.jpg', label: 'Copper-Handi Dum Biryani', meta: 'Slow-Sealed Saffron' },
          { src: '/images/rangrezza-sizzler-real.jpg', label: 'World Kitchen Sizzlers', meta: 'Wok & Global Plates' },
        ]}
        reelImages={[
          '/images/rangrezza-platter-real.jpg',
          '/images/dish-biryani.jpg',
          '/images/rangrezza-tandoor-real.jpg',
          '/images/rangrezza-sizzler-real.jpg',
          '/images/dish-jalebi.jpg',
          '/images/dish-butter-chicken.jpg',
        ]}
        marqueeTags={[
          'Mocktails & Artisanal Shakes',
          'Live Clay Tandoor',
          'Copper-Handi Biryanis',
          'Wok & World Sizzlers',
          'Kesari Jalebi & Rabri',
          'Full Dine-In World Kitchen',
        ]}
      />

      <div className="relative overflow-hidden">
        <SectionBackdrop variant="spices" />
        <SignatureDishesSection />
      </div>
      <CinematicImageSlider
        effect="slide-right"
        slides={[
          { eyebrow: 'Live Charcoal', title: 'Tandoori Kebabs & Grand Platters', subtitle: 'Freshly blistered in our live clay tandoor.', image: '/images/rangrezza-tandoor-real.jpg' },
          { eyebrow: 'Sizzling Hot', title: 'World Kitchen Sizzlers & Wok', subtitle: 'Served tableside with aromatic sauces.', image: '/images/rangrezza-sizzler-real.jpg' },
          { eyebrow: 'Royal Sweets', title: 'Kesari Jalebi & Saffron Rabri', subtitle: 'Crisp golden spirals over cardamom rabri.', image: '/images/dish-jalebi.jpg' },
        ]}
      />

      {/* Compact Tabbed Full Menu & Celebrations Strip */}
      <section id="menu-categories" className="relative overflow-hidden bg-gradient-to-b from-[#FAF0DF] via-[#FFF6E6] to-[#F7E8D0] text-[#231812] py-8 md:py-12 border-t border-[#EFE0C4]">
        <SectionBackdrop variant="heritage" />
        <RestaurantVibeBackground variant="culinary" />
        <div className="max-w-[1380px] mx-auto px-6 md:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-5 border-b border-[#E7D4B0]">
            <div>
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#C95B2B] font-semibold">
                Complete Restaurant Menu
              </span>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold">
                Explore Every Category
              </h2>
            </div>

            <a
              href={MENU_PDF_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#C95B2B] hover:bg-[#B0491E] text-white px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold shadow-md transition-colors self-start"
            >
              <Download className="w-4 h-4" />
              <span>Download Restaurant Menu (PDF)</span>
            </a>
          </div>

          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {MENU_GROUPS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGroup(g)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    group === g
                      ? 'bg-[#1F5F4A] text-white shadow-sm'
                      : 'bg-white text-[#3B2C22] border border-[#E7D4B0] hover:bg-[#FFF1D0]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64 shrink-0">
              <Search className="w-4 h-4 text-[#7A5E4B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes or category..."
                aria-label="Search menu categories"
                className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#E7D4B0] text-xs text-[#231812] placeholder:text-[#9A8472] focus:outline-none focus:border-[#C95B2B]"
              />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Interactive Category Selector List */}
            <div className="lg:col-span-5 space-y-2.5 max-h-[440px] overflow-y-auto pr-1.5">
              {visibleCats.map((cat, idx) => {
                const isSelected = idx === (activeCatIdx % Math.max(visibleCats.length, 1));
                return (
                  <button
                    key={cat.title}
                    type="button"
                    onClick={() => setActiveCatIdx(idx)}
                    className={`w-full text-left rounded-2xl p-4 transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-[#FFFDF9] border-[#C95B2B] shadow-md'
                        : 'bg-white/75 border-[#EFE0C4] hover:border-[#C95B2B]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#C95B2B] font-bold">
                        {String(idx + 1).padStart(2, '0')} · {cat.group}
                      </span>
                      <span className="text-[11px] font-medium text-[#6B5B4E]">
                        {(cat.items || []).length} Dishes
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[#1E1510]">
                      {cat.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#5C4636] line-clamp-1">
                      {(cat.items || []).slice(0, 3).map((i) => i.name).join(' · ')}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right: Large Framed Showcase of Selected Category */}
            {visibleCats.length > 0 && (() => {
              const activeCat = visibleCats[activeCatIdx % visibleCats.length] || visibleCats[0];
              return (
                <div className="lg:col-span-7 sticky top-28 rounded-3xl border border-[#EFE0C4] bg-white p-2.5 shadow-lg">
                  <div className="relative aspect-[16/10] max-h-[420px] w-full overflow-hidden rounded-2xl bg-[#1E1510]">
                    <img
                      src={activeCat.image}
                      alt={activeCat.title}
                      className="h-full w-full object-contain object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A100A]/85 via-[#1A100A]/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <p className="text-[11px] uppercase tracking-[0.24em] text-[#F5C45E] font-semibold">
                        {activeCat.group} · {activeCat.title}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {(activeCat.items || []).slice(0, 4).map((item) => (
                          <span
                            key={item.name}
                            className="rounded-full bg-white/15 px-3 py-1 text-[11px] text-white backdrop-blur-md border border-white/20"
                          >
                            {item.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Classic 2-Column Fine-Dining Menu Sheet */}
        </div>
      </section>

      <CulinaryPocketShowcase />
      <div className="relative overflow-hidden">
        <SectionBackdrop variant="ambience" />
        <ChefSpecialSection onOpenReservation={() => navigate('/contact')} />
      </div>
    </div>
  );
}
