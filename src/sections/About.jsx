import { useCallback, useEffect, useRef, useState } from 'react';

import { backendHighlights, profile } from '../constants/index.js';

const About = () => {
  const [copyState, setCopyState] = useState('idle');
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }

    timerRef.current = window.setTimeout(() => {
      setCopyState('idle');
      timerRef.current = null;
    }, 2200);
  };

  const handleSpotlightMove = useCallback((event) => {
    if (event.pointerType !== 'mouse') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--y', `${event.clientY - rect.top}px`);
  }, []);

  const copyLabel =
    copyState === 'copied'
      ? 'Email copied'
      : copyState === 'failed'
        ? 'Copy failed'
        : 'Copy email address';

  return (
    <section id="about" className="w-container scroll-mt-24 py-12">
      <article
        onPointerMove={handleSpotlightMove}
        className="project-panel flex flex-col items-center gap-10 md:flex-row md:gap-14"
        style={{ '--c': '77,243,255' }}
      >
        <div className="flex w-full flex-col items-center gap-6 md:w-5/12">
          <div className="relative h-56 w-56 rounded-full border-2 border-[#4DF3FF]/50 bg-gradient-to-br from-[#4DF3FF]/20 to-[#7B5CFF]/20 p-2 shadow-[0_0_60px_rgba(77,243,255,0.2)] sm:h-64 sm:w-64">
            <img
              src="/assets/avt.webp"
              alt={`${profile.name} portrait`}
              width="256"
              height="256"
              loading="lazy"
              decoding="async"
              className="h-full w-full rounded-full bg-[#05060F] object-cover object-top"
            />
          </div>

          <div className="flex flex-col items-center gap-3 text-center">
            <p className="text-sm font-semibold text-[#AEB4D6]">{profile.location}</p>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={`${copyLabel}: ${profile.email}`}
              className="focus-ring inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#171A33] px-5 py-2.5 text-sm font-semibold text-[#F4F6FF] transition-colors hover:border-[#4DF3FF]/60 hover:text-[#4DF3FF]"
            >
              <img
                src={copyState === 'copied' ? '/assets/tick.svg' : '/assets/copy.svg'}
                alt=""
                width="16"
                height="16"
                className="h-4 w-4 shrink-0"
              />
              <span>{profile.email}</span>
            </button>
            <span className="sr-only" aria-live="polite">
              {copyLabel}
            </span>
          </div>
        </div>

        <div className="flex min-w-0 w-full flex-col gap-5 text-center md:w-7/12 md:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#4DF3FF]">
            About me
          </p>
          <h2 className="display-font text-balance text-[clamp(32px,4.5vw,52px)] font-extrabold text-[#F4F6FF]">
            I build backend systems that are clear, reliable, and ready to scale.
          </h2>
          <p className="text-[17px] leading-[1.7] text-[#AEB4D6]">
            I am a third-year Information Technology student at{' '}
            <strong className="font-semibold text-[#F4F6FF]">
              Vietnam - Korea University (VKU)
            </strong>
            , focused on Java, Spring Boot, relational databases, and practical system design.
          </p>
          <p className="text-[17px] leading-[1.7] text-[#AEB4D6]">
            I enjoy translating real workflow problems into clean APIs, maintainable data models,
            and responsive interfaces that make the system easy to use.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 pt-1 md:justify-start">
            {backendHighlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/15 bg-[#171A33]/80 px-4 py-2 text-xs font-semibold text-[#F4F6FF]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
};

export default About;
