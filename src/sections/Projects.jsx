import { useCallback, useEffect, useRef, useState } from 'react';

import MagneticButton from '../components/MagneticButton.jsx';
import { myProjects } from '../constants/index.js';
import useInView from '../hooks/useInView.js';

const DEMO_OCCUPANCY_PERIOD = 1600;

const ProjectVideoPlayer = ({ media }) => {
  const [containerRef, inView] = useInView({ rootMargin: '250px 0px' });
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!inView || !video) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const handleVisibility = () => {
      if (document.hidden) {
        video.pause();
        setIsPlaying(false);
      }
    };

    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }

    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [inView]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      } else {
        setIsPlaying(true);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div ref={containerRef} className="stage-win overflow-hidden">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#4DF3FF]" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AEB4D6]">
            Live walkthrough
          </p>
        </div>

        <button
          type="button"
          onClick={togglePlayback}
          aria-pressed={!isPlaying}
          aria-label={isPlaying ? 'Pause project demo video' : 'Play project demo video'}
          className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#171A33] px-3.5 py-1.5 text-xs font-semibold text-[#F4F6FF] transition-colors hover:border-[#4DF3FF]/60 hover:text-[#4DF3FF]"
        >
          {isPlaying ? (
            <>
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
              <span>Pause</span>
            </>
          ) : (
            <>
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="7,5 19,12 7,19" />
              </svg>
              <span>Play</span>
            </>
          )}
        </button>
      </div>

      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0B0D1C]">
        {inView ? (
          <video
            ref={videoRef}
            src={media.src}
            aria-label={media.alt}
            muted
            loop
            playsInline
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="grid h-full w-full place-items-center p-6 text-center text-sm text-[#AEB4D6]">
            Demo video loads when you scroll here…
          </div>
        )}
      </div>
    </div>
  );
};

const PhonesDemo = () => (
  <div className="stage-win">
    <div className="mb-2 flex items-center justify-between gap-2">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AEB4D6]">App UI — Demo</p>
      <span className="rounded-full border border-[#FF4D9D]/40 bg-[#FF4D9D]/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#FF9EC9]">
        Demo
      </span>
    </div>
    <div className="phone-fan" aria-hidden="true">
      <div className="phone-card">
        <i style={{ width: '50%' }} />
        <b style={{ background: '#7B5CFF' }} />
        <i />
        <i style={{ width: '70%' }} />
        <i style={{ height: '24px', marginTop: 'auto', background: '#7B5CFF' }} />
      </div>
      <div className="phone-card">
        <i style={{ width: '50%' }} />
        <b style={{ background: '#FF4D9D' }} />
        <i />
        <i style={{ width: '70%' }} />
        <i style={{ height: '24px', marginTop: 'auto', background: '#FF4D9D' }} />
      </div>
      <div className="phone-card">
        <i style={{ width: '50%' }} />
        <b style={{ background: '#FFB84D' }} />
        <i />
        <i style={{ width: '70%' }} />
        <i style={{ height: '24px', marginTop: 'auto', background: '#FFB84D' }} />
      </div>
    </div>
    <p className="mt-4 text-center text-xs text-[#AEB4D6]">Illustrative layout preview · hover screens on desktop</p>
  </div>
);

const RoomMapDemo = () => {
  const [ref, inView] = useInView({ rootMargin: '120px 0px' });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    let intervalId = null;

    const start = () => {
      if (intervalId !== null || document.hidden) return;
      intervalId = window.setInterval(() => {
        setTick((current) => current + 1);
      }, DEMO_OCCUPANCY_PERIOD);
    };

    const stop = () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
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
  }, [inView]);

  const rooms = Array.from({ length: 24 }, (_, idx) => (idx * 7 + tick * 3) % 11 < 5);
  const busyCount = rooms.filter(Boolean).length;

  return (
    <div ref={ref} className="stage-win">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AEB4D6]">Room map — Demo</p>
          <span className="rounded-full border border-[#4DF3FF]/40 bg-[#4DF3FF]/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#4DF3FF]">
            Demo
          </span>
        </div>
        <strong className="text-sm font-semibold text-[#FFB84D] tabular-nums">
          {busyCount} of 24 occupied
        </strong>
      </div>
      <div className="grid grid-cols-6 gap-2.5" aria-hidden="true">
        {rooms.map((isBusy, idx) => (
          <div key={idx} className={isBusy ? 'room-cell room-busy' : 'room-cell'} />
        ))}
      </div>
      <p className="mt-4 text-xs text-[#AEB4D6]">Illustrative occupancy grid · demo data</p>
    </div>
  );
};

const ProjectStage = ({ project }) => {
  if (project.media?.type === 'video') {
    return <ProjectVideoPlayer media={project.media} />;
  }

  if (project.media?.type === 'image') {
    return (
      <div className="stage-win overflow-hidden">
        <img
          src={project.media.src}
          alt={project.media.alt || project.title}
          width="1280"
          height="800"
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full rounded-2xl border border-white/10 object-cover"
        />
      </div>
    );
  }

  if (project.demoType === 'phones') return <PhonesDemo />;
  if (project.demoType === 'rooms') return <RoomMapDemo />;
  return null;
};

const Projects = () => {
  const sectionRef = useRef(null);
  const panelRefs = useRef([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    let rafId = null;

    const applyLift = () => {
      rafId = null;
      const isDesktop = window.innerWidth >= 1024;
      const viewportH = window.innerHeight;

      panelRefs.current.forEach((panel) => {
        if (!panel) return;
        if (!isDesktop) {
          panel.style.transform = '';
          return;
        }

        const rect = panel.getBoundingClientRect();
        const k = Math.max(0, Math.min(1, (rect.top - viewportH * 0.55) / (viewportH * 0.45)));
        panel.style.transform = `perspective(1400px) rotateX(${(k * 10).toFixed(2)}deg) scale(${(1 - k * 0.05).toFixed(4)})`;
      });
    };

    const schedule = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(applyLift);
    };

    applyLift();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const handleSpotlightMove = useCallback((event) => {
    if (event.pointerType !== 'mouse') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--y', `${event.clientY - rect.top}px`);
  }, []);

  return (
    <section ref={sectionRef} id="work" className="w-container scroll-mt-24 pt-20">
      <h2 className="display-font mb-14 text-balance text-[clamp(44px,8vw,112px)] font-extrabold text-[#F4F6FF]">
        Things I built
      </h2>

      <div className="flex flex-col gap-12 sm:gap-14">
        {myProjects.map((project, index) => (
          <article
            key={project.title}
            ref={(el) => {
              panelRefs.current[index] = el;
            }}
            onPointerMove={handleSpotlightMove}
            className="project-panel flex flex-col items-stretch gap-10 lg:flex-row lg:items-center lg:gap-12"
            style={{ '--c': project.accentRgb }}
          >
            <div className="flex min-w-0 flex-1 flex-col gap-5">
              <h3 className="display-font text-balance text-[clamp(34px,4.5vw,58px)] font-extrabold text-[#F4F6FF]">
                {project.title}
              </h3>

              <p className="text-[17px] leading-[1.7] text-[#AEB4D6]">{project.desc}</p>
              <p className="text-[15px] leading-[1.7] text-[#AEB4D6]">{project.subdesc}</p>

              {project.metrics.length > 0 && (
                <div className="flex flex-wrap gap-8 pt-1">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="display-font text-[clamp(40px,4vw,56px)] font-extrabold text-[#4DF3FF] tabular-nums">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-sm text-[#AEB4D6]">{metric.label}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    translate="no"
                    className="rounded-full border border-white/15 bg-[#171A33]/80 px-3.5 py-1.5 text-xs font-semibold text-[#F4F6FF]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                {project.liveUrl && (
                  <MagneticButton
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="hot"
                  >
                    <span>Live Demo</span>
                    <span aria-hidden="true">↗</span>
                  </MagneticButton>
                )}

                {project.repoUrl && (
                  <MagneticButton
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="ghost"
                  >
                    <img
                      src="/assets/github.svg"
                      alt=""
                      width="18"
                      height="18"
                      className="h-[18px] w-[18px]"
                    />
                    <span>Source Code</span>
                  </MagneticButton>
                )}
              </div>
            </div>

            <div className="min-w-0 flex-[1.35]">
              <ProjectStage project={project} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
