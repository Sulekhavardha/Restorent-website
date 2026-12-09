import React, { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import EditorialDepthBackdrop from '../components/motion/EditorialDepthBackdrop';
import BanquetOrbit3DStage from '../components/banquet/BanquetOrbit3DStage';

gsap.registerPlugin(ScrollTrigger);
import { BanquetHero } from '../components/banquet/BanquetIntroAndVenue';
import {
  BanquetBookingAndEnquirySection,
  BanquetCelebrationsSection,
  BanquetDecorGallerySection,
  BanquetSpacesOverviewSection,
} from '../components/banquet/BanquetStorySections';

export default function BanquetHallPage() {
  const [selectedEventType, setSelectedEventType] = useState('Marriage & Wedding');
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

  const scrollToEnquiry = (eventTitle) => {
    if (eventTitle) {
      setSelectedEventType(eventTitle);
    }
    document.getElementById('banquet-enquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div ref={pageRef} className="relative bg-[#120A07] text-[#FAF5EB] overflow-x-clip">
        <BanquetOrbit3DStage />
        <EditorialDepthBackdrop />
        <BanquetHero onPlanClick={() => scrollToEnquiry('Marriage & Wedding')} />
        <BanquetSpacesOverviewSection />
        <BanquetCelebrationsSection onPlanEvent={scrollToEnquiry} />
        <BanquetDecorGallerySection />
        <BanquetBookingAndEnquirySection preselectedEvent={selectedEventType} />
      </div>
    </MotionConfig>
  );
}
