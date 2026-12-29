import { useEffect, useRef, useState } from 'react';

import { toolboxItems } from '../constants/index.js';
import useInView from '../hooks/useInView.js';

const MARQUEE_TEXT = 'Realtime APIs · Clean data · Fast queries ·\u00A0';

const Toolbox = () => {
  const [sectionRef, inView] = useInView({ rootMargin: '150px 0px' });
  const carouselRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [radius, setRadius] = useState(300);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setReducedMotion(event.matches);
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const updateRadius = () => {
      setRadius(window.innerWidth < 640 ? 185 : 300);
    };

    updateRadius();
    window.addEventListener('resize', updateRadius, { passive: true });
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  useEffect(() => {
    if (reducedMotion || !inView) return undefined;

    const carousel = carouselRef.current;
    if (!carousel) return undefined;

    let rafId = null;
    let angle = 0;

    const tick = () => {
      rafId = null;
      if (document.hidden) return;
      angle += 0.16;
      const scrollOffset = window.scrollY * 0.08;
      carousel.style.transform = `translateZ(-${radius}px) rotateX(-8deg) rotateY(${angle + scrollOffset}deg)`;
      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (document.hidden || rafId !== null) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    start();
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [inView, radius, reducedMotion]);

  const stepDeg = 360 / toolboxItems.length;

  return (
    <section
      ref={sectionRef}
      id="toolbox"
      className="relative scroll-mt-24 overflow-hidden py-24"
    >
      <div className="w-container">
        <h2 className="display-font text-center text-balance text-[clamp(44px,7vw,96px)] font-extrabold text-[#F4F6FF]">
          My toolbox
        </h2>
      </div>

      {reducedMotion ? (
        <div className="w-container mt-12">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {toolboxItems.map((item) => (
              <li
                key={item}
                translate="no"
                className="display-font flex h-24 items-center justify-center rounded-2xl border border-[#7B5CFF] bg-[#141237]/90 text-xl font-extrabold text-[#F4F6FF]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div
          className="relative mx-auto my-8 h-[260px] w-full sm:h-[340px]"
          style={{ perspective: '1100px' }}
        >
          <div
            ref={carouselRef}
            className="absolute inset-0"
            style={{
              transformStyle: 'preserve-3d',
              transform: `translateZ(-${radius}px) rotateX(-8deg) rotateY(0deg)`,
            }}
          >
            {toolboxItems.map((item, idx) => (
              <div
                key={item}
                translate="no"
                className="toolbox-item"
                style={{
                  transform: `rotateY(${idx * stepDeg}deg) translateZ(${radius}px)`,
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 overflow-hidden" aria-hidden="true">
        <div className="marquee-track">
          <span>{MARQUEE_TEXT}</span>
          <span>{MARQUEE_TEXT}</span>
        </div>
      </div>
    </section>
  );
};

export default Toolbox;
