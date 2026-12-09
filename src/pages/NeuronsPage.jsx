import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import EditorialDepthBackdrop from '../components/motion/EditorialDepthBackdrop';

gsap.registerPlugin(ScrollTrigger);
import {
  NeuronsHero,
  WhatCanYouDoSection,
  WhatIsNeuronsSection,
} from '../components/neurons/NeuronsHeroAndStory';
import {
  ExploreExperienceSection,
  FoodAndBeverageSections,
} from '../components/neurons/NeuronsJourneyAndMenu';
import {
  AtmosphereParallaxSection,
  CelebrationsSection,
  EditorialGallerySection,
  WhyChooseNeuronsSection,
} from '../components/neurons/NeuronsAtmosphereAndGallery';
import {
  LocationAndVisitSection,
  NeuronsEnquirySection,
} from '../components/neurons/NeuronsVisitAndEnquiry';

export default function NeuronsPage() {
  const [enquiryPurpose, setEnquiryPurpose] = useState('Casual Dining & Drinks');
  const pageRef = useRef(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const ctx = gsap.context(() => {
      const grids = gsap.utils.toArray('section .grid', root);
      const isMobile = window.innerWidth < 768;
      const spread = isMobile ? 0.35 : 1;

      grids.forEach((grid) => {
        const items = Array.from(grid.children || []);
        if (items.length < 2) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: grid,
            start: 'top 88%',
            end: 'center 45%',
            scrub: 1.05,
          },
        });

        items.forEach((item, idx) => {
          const mid = (items.length - 1) / 2;
          const offset = idx - mid;
          tl.fromTo(
            item,
            {
              x: offset * -95 * spread,
              y: (idx % 2 === 0 ? -45 : 45) * spread,
              rotation: offset * -7,
              rotationY: offset * 12,
              scale: 0.9,
              opacity: 0.72,
              transformPerspective: 1000,
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              rotationY: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              duration: 1,
            },
            idx * 0.05
          );
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleSelectCelebration = (purpose) => {
    setEnquiryPurpose(purpose);
    document.getElementById('neurons-enquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={pageRef} className="relative bg-[#120508] text-[#FAF5EB] overflow-x-clip">
      <EditorialDepthBackdrop />
      <NeuronsHero />
      <WhatIsNeuronsSection />
      <WhatCanYouDoSection />
      <ExploreExperienceSection />
      <FoodAndBeverageSections />
      <AtmosphereParallaxSection />
      <CelebrationsSection onSelectPurpose={handleSelectCelebration} />
      <EditorialGallerySection />
      <WhyChooseNeuronsSection />
      <LocationAndVisitSection />
      <NeuronsEnquirySection preselectedPurpose={enquiryPurpose} />
    </div>
  );
}
