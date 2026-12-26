import { Suspense, lazy, useEffect, useState } from 'react';

import { profile, techStack } from '../constants/index.js';
import useInView from '../hooks/useInView.js';
import ThreeErrorBoundary from '../components/ThreeErrorBoundary.jsx';

const Globe = lazy(() => import('react-globe.gl'));

const backendHighlights = ['API design', 'Database modeling', 'Authentication', 'Realtime systems'];

const About = () => {
  const [copyState, setCopyState] = useState('idle');
  const [globeRef, isGlobeInView] = useInView({ rootMargin: '200px 0px' });
  const [globeSize, setGlobeSize] = useState(320);

  useEffect(() => {
    const container = globeRef.current;
    if (!container) return undefined;

    const updateSize = (width) => {
      if (!width) return;
      const nextSize = Math.round(Math.min(Math.max(width, 220), 400));
      setGlobeSize((current) => (current === nextSize ? current : nextSize));
    };

    updateSize(container.getBoundingClientRect().width);

    if (typeof window.ResizeObserver === 'undefined') return undefined;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        updateSize(entry.contentRect.width);
      }
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, [globeRef]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }

    setTimeout(() => {
      setCopyState('idle');
    }, 2200);
  };

  const copyLabel = copyState === 'copied' ? 'Email copied' : copyState === 'failed' ? 'Copy failed' : 'Copy email address';

  return (
    <section className="c-space my-20 scroll-mt-28" id="about">
      <div className="mx-auto flex h-full max-w-6xl flex-col gap-16 md:gap-24">
        <div className="flex flex-col items-center gap-10 md:flex-row md:gap-20">
          <div className="flex w-full justify-center md:w-5/12">
            <div className="relative h-64 w-64 rounded-full border border-sky-300/40 bg-sky-400/10 p-2 shadow-glow md:h-80 md:w-80">
              <div className="absolute inset-6 -z-10 rounded-full bg-sky-400/20 blur-3xl" />
              <img
                src="/assets/avt.webp"
                alt={`${profile.name} portrait`}
                className="h-full w-full rounded-full bg-black-200 object-cover object-top"
                width="320"
                height="320"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="flex w-full flex-col gap-6 text-center md:w-7/12 md:text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">About me</p>
            <h2 className="font-generalsans text-3xl font-bold text-white md:text-5xl">I build backend systems that are clear, reliable, and ready to scale.</h2>
            <div className="mx-auto h-1 w-20 rounded-full bg-sky-400 md:mx-0" />
            <p className="text-lg leading-relaxed text-white-600 md:text-xl">
              I am a third-year Information Technology student at <strong className="text-white">Vietnam - Korea University (VKU)</strong>, focused on Java, Spring Boot, relational databases, and practical system design.
            </p>
            <p className="text-lg leading-relaxed text-white-600 md:text-xl">
              I enjoy translating real workflow problems into clean APIs, maintainable data models, and responsive interfaces that make the system easy to use.
            </p>
            <div className="flex flex-wrap justify-center gap-3 md:justify-start">
              {backendHighlights.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white-700">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid items-stretch gap-8 md:grid-cols-[1.3fr_0.7fr]">
          <div className="glass-card rounded-3xl p-6 md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-indigo-300">Tech stack</p>
            <h2 className="mt-4 font-generalsans text-3xl font-bold text-white md:text-5xl">Tools I use to ship systems</h2>
            <p className="mt-5 text-lg leading-relaxed text-white-600">
              My stack is backend-first, with enough frontend craft to present and test ideas end-to-end.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {techStack.map(({ name, icon }) => (
                <div key={name} className="group flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-black-300/50 px-3 py-4 text-center shadow-lg transition-all hover:-translate-y-1 hover:border-sky-300/40 hover:bg-black-400">
                  <img src={icon} alt="" className="h-8 w-8 object-contain transition-transform group-hover:scale-110" loading="lazy" decoding="async" />
                  <span className="text-sm font-medium tracking-wide text-white-800">{name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card relative overflow-hidden rounded-3xl p-6 md:p-8">
            <div className="absolute inset-0 bg-radial-soft opacity-70" />
            <div className="relative flex h-full flex-col justify-between gap-8">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">Focus</p>
                <p className="mt-4 text-4xl font-black text-white">Backend</p>
                <p className="mt-3 text-white-600">Java · Spring Boot · SQL · APIs · Realtime</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-black-100/70 p-5">
                <p className="text-sm text-white-500">Current goal</p>
                <p className="mt-2 text-lg font-semibold text-white">Contribute to production-grade backend teams and learn from senior engineers.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card relative mt-4 flex flex-col items-center gap-10 overflow-hidden rounded-3xl p-6 shadow-2xl md:flex-row md:p-12">
          <div className="absolute inset-0 bg-sky-400/5" />
          <div className="z-10 flex w-full flex-col gap-6 text-center sm:items-start sm:text-left md:w-1/2">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">Location</p>
            <h2 className="font-generalsans text-3xl font-bold text-white md:text-5xl">{profile.location}</h2>
            <p className="text-lg text-white-600 md:text-xl">Available for remote-friendly collaboration and backend internship opportunities.</p>

            <div className="mt-2 flex w-full flex-col items-center space-y-3 sm:items-start">
              <p className="text-sm font-medium uppercase tracking-widest text-white-500">Say hello</p>
              <button
                type="button"
                className="copy-container w-fit rounded-xl border border-white/10 bg-black-300 px-6 py-4 shadow-lg transition-all hover:bg-black-400"
                onClick={handleCopy}
                aria-label={`${copyLabel}: ${profile.email}`}
              >
                <img src={copyState === 'copied' ? '/assets/tick.svg' : '/assets/copy.svg'} alt="" className="h-5 w-5" />
                <span className="font-medium text-white md:text-lg lg:text-xl">{profile.email}</span>
              </button>
              <span className="sr-only" aria-live="polite">{copyLabel}</span>
            </div>
          </div>

          <div
            ref={globeRef}
            className="relative z-10 flex aspect-square w-full max-w-[400px] shrink-0 items-center justify-center md:w-1/2"
          >
            {isGlobeInView ? (
              <ThreeErrorBoundary title="3D globe unavailable" requireReload>
                <Suspense
                  fallback={
                    <div className="grid h-full w-full place-items-center text-sm text-white-600">
                      Loading globe...
                    </div>
                  }
                >
                  <div className="grid h-full w-full place-items-center">
                    <Globe
                      height={globeSize}
                      width={globeSize}
                      backgroundColor="rgba(0, 0, 0, 0)"
                      backgroundImageOpacity={0.5}
                      showAtmosphere
                      showGraticules
                      globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                      bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                      labelsData={[{ lat: 16.0544, lng: 108.2022, text: profile.location, color: 'white', size: 100 }]}
                    />
                  </div>
                </Suspense>
              </ThreeErrorBoundary>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-full border border-sky-300/20 bg-sky-400/5 p-6 text-center">
                <span className="canvas-loader" aria-hidden="true" />
                <p className="text-sm text-white-600">Interactive globe loads when you scroll here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
