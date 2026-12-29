import { useLayoutEffect, useRef, useState } from 'react';

import { profile } from '../constants/index.js';
import Hero from '../sections/Hero.jsx';

const getInitialReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const IntroHeroStage = () => {
  const [reducedMotion, setReducedMotion] = useState(getInitialReducedMotion);
  const [heroRevealed, setHeroRevealed] = useState(getInitialReducedMotion);
  const [isFullyRevealed, setIsFullyRevealed] = useState(getInitialReducedMotion);

  const trackRef = useRef(null);
  const curtainLayerRef = useRef(null);
  const overlayRef = useRef(null);
  const heroTriggeredRef = useRef(getInitialReducedMotion());
  const fullyRevealedRef = useRef(getInitialReducedMotion());

  useLayoutEffect(() => {
    const root = document.documentElement;
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = null;

    const applyDomProgress = (progress) => {
      root.style.setProperty('--intro-reveal', progress.toFixed(4));
      root.dataset.introOpen = progress >= 0.6 ? 'true' : 'false';

      const hidden = progress >= 0.86;
      if (curtainLayerRef.current) {
        curtainLayerRef.current.style.visibility = hidden ? 'hidden' : 'visible';
      }
      if (overlayRef.current) {
        overlayRef.current.style.visibility = hidden ? 'hidden' : 'visible';
        overlayRef.current.style.pointerEvents = 'none';
      }
    };

    const readProgress = () => {
      const track = trackRef.current;
      if (!track || reducedMotionQuery.matches) return 1;
      const rect = track.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      return Math.max(0, Math.min(1, -rect.top / travel));
    };

    const syncStateFromProgress = (progress) => {
      if (progress >= 0.3 && !heroTriggeredRef.current) {
        heroTriggeredRef.current = true;
        setHeroRevealed(true);
      }

      const revealed = progress >= 0.86;
      if (revealed !== fullyRevealedRef.current) {
        fullyRevealedRef.current = revealed;
        setIsFullyRevealed(revealed);
      }
    };

    const flush = () => {
      rafId = null;
      const progress = readProgress();
      applyDomProgress(progress);
      syncStateFromProgress(progress);
    };

    const scheduleFlush = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(flush);
    };

    const initialProgress = readProgress();
    applyDomProgress(initialProgress);

    // Defer initial React state sync out of useLayoutEffect body
    rafId = window.requestAnimationFrame(flush);

    const handleMotionChange = (event) => {
      const nextReduced = event.matches;
      setReducedMotion(nextReduced);
      if (nextReduced) {
        heroTriggeredRef.current = true;
        fullyRevealedRef.current = true;
        setHeroRevealed(true);
        setIsFullyRevealed(true);
        applyDomProgress(1);
      } else {
        scheduleFlush();
      }
    };

    window.addEventListener('scroll', scheduleFlush, { passive: true });
    window.addEventListener('resize', scheduleFlush, { passive: true });
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleFlush);
      window.removeEventListener('resize', scheduleFlush);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
      root.style.removeProperty('--intro-reveal');
      delete root.dataset.introOpen;
    };
  }, [reducedMotion]);

  const handleRevealClick = () => {
    const track = trackRef.current;
    if (!track) return;
    const travel = Math.max(0, track.offsetHeight - window.innerHeight);
    window.scrollTo({ top: travel, behavior: 'smooth' });
  };

  return (
    <div
      ref={trackRef}
      data-intro-track=""
      data-shape="0"
      className={reducedMotion ? 'relative' : 'intro-track relative'}
    >
      <span
        id="home"
        className={reducedMotion ? 'pointer-events-none absolute left-0 top-0' : 'intro-home-anchor'}
        aria-hidden="true"
      />

      <div className={reducedMotion ? 'relative z-10' : 'intro-hero-sticky'}>
        <Hero introRevealed={heroRevealed} />
      </div>

      {!reducedMotion && (
        <>
          <div ref={curtainLayerRef} className="intro-curtain-layer" aria-hidden="true">
            <div className="intro-curtain intro-curtain-left" />
            <div className="intro-curtain intro-curtain-right" />
          </div>

          <div ref={overlayRef} className="intro-overlay" aria-hidden={isFullyRevealed}>
            <div className="intro-core">
              <div data-intro-orb-anchor="" className="intro-orb-anchor" aria-hidden="true" />
              <div className="intro-brand">
                <p className="intro-title display-font">{profile.alias}</p>
                <p className="intro-subtitle">
                  {profile.name} &middot; {profile.role}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRevealClick}
              tabIndex={isFullyRevealed ? -1 : 0}
              aria-label="Scroll to reveal portfolio"
              className="intro-hint focus-ring"
            >
              <span>SCROLL TO REVEAL</span>
              <span className="intro-hint-line" aria-hidden="true" />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default IntroHeroStage;
