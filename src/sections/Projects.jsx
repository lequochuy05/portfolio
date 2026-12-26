import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Suspense, lazy, useState } from 'react';

import { myProjects } from '../constants/index.js';
import useInView from '../hooks/useInView.js';
import ThreeErrorBoundary from '../components/ThreeErrorBoundary.jsx';

const ProjectsScene = lazy(() => import('../components/ProjectsScene.jsx'));

const projectCount = myProjects.length;

const Projects = () => {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const [sceneRef, isSceneInView] = useInView({ rootMargin: '200px 0px' });

  const handleNavigation = (direction) => {
    setSelectedProjectIndex((prevIndex) => {
      if (direction === 'previous') {
        return prevIndex === 0 ? projectCount - 1 : prevIndex - 1;
      }

      return prevIndex === projectCount - 1 ? 0 : prevIndex + 1;
    });
  };

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.fromTo('.animatedText', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power2.out' });
  }, [selectedProjectIndex]);

  const currentProject = myProjects[selectedProjectIndex];

  return (
    <section className="c-space my-20 scroll-mt-28" id="work">
      <div className="flex flex-col gap-3 text-center lg:text-left">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">Selected work</p>
        <h2 className="head-text">Projects</h2>
        <p className="max-w-2xl text-lg leading-8 text-white-600">
          Practical products where I connect backend architecture, realtime state, and user-facing workflows.
        </p>
      </div>

      <div className="mx-auto mt-12 grid w-full max-w-7xl grid-cols-1 gap-8 lg:grid-cols-2">
        <div ref={sceneRef} className="glass-card relative order-2 h-96 overflow-hidden rounded-3xl md:h-[600px] lg:order-1">
          <div className="absolute inset-0 rounded-full bg-sky-400/5 blur-[120px]" />
          {currentProject.texture ? (
            isSceneInView ? (
              <div className="relative z-10 h-full w-full">
                <ThreeErrorBoundary title="Project 3D preview unavailable" requireReload>
                  <Suspense
                    fallback={
                      <div className="grid h-full w-full place-items-center text-sm text-white-600">
                        Loading 3D preview...
                      </div>
                    }
                  >
                    <ProjectsScene texture={currentProject.texture} textureType={currentProject.textureType} />
                  </Suspense>
                </ThreeErrorBoundary>
              </div>
            ) : (
              <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
                <span className="canvas-loader" aria-hidden="true" />
                <p className="text-sm text-white-600">Interactive 3D preview loads when you scroll here.</p>
              </div>
            )
          ) : (
            <div
              className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-6 p-8 text-center"
              style={{ backgroundImage: currentProject.spotlightGradient }}
            >
              <div className="absolute inset-0 bg-hero-grid bg-[length:36px_36px] opacity-25" aria-hidden="true" />
              <div
                className="relative rounded-2xl border border-white/20 p-5 shadow-lg backdrop-blur-3xl"
                style={currentProject.logoStyle}
              >
                <img
                  className="logo-sharp h-14 w-14 object-contain"
                  src={currentProject.logo}
                  alt={`${currentProject.title} logo`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="relative space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">
                  Preview coming soon
                </p>
                <p className="font-generalsans text-2xl font-bold text-white md:text-3xl">
                  {currentProject.title}
                </p>
                <p className="mx-auto max-w-sm text-sm leading-6 text-white-600">
                  Screenshots and demo video will be added soon. Explore the repository to review the implementation.
                </p>
              </div>
              <div className="relative flex flex-wrap items-center justify-center gap-2">
                {currentProject.tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black-300/70 px-3.5 py-1.5 text-xs font-medium text-white-800"
                  >
                    <img src={tag.path} alt="" className="h-4 w-4 object-contain" loading="lazy" decoding="async" />
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="glass-card relative order-1 flex flex-col gap-6 overflow-hidden rounded-3xl px-6 py-10 shadow-sky-400/10 sm:p-12 lg:order-2">
          {currentProject.spotlight ? (
            <div className="pointer-events-none absolute right-0 top-0 h-full w-full opacity-25 mix-blend-overlay">
              <img src={currentProject.spotlight} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
            </div>
          ) : (
            <div
              className="pointer-events-none absolute inset-0"
              style={{ backgroundImage: currentProject.spotlightGradient }}
              aria-hidden="true"
            />
          )}

          <div className="relative z-10 w-fit rounded-2xl border border-white/20 p-4 shadow-lg backdrop-blur-3xl" style={currentProject.logoStyle}>
            <img className="logo-sharp h-12 w-12 object-contain shadow-sm" src={currentProject.logo} alt={`${currentProject.title} logo`} loading="lazy" decoding="async" />
          </div>

          <div className="relative z-10 my-4 flex flex-col gap-4 text-white-600">
            <p className="animatedText font-generalsans text-3xl font-bold tracking-wide text-white md:text-4xl">{currentProject.title}</p>
            <div className="mb-2 h-1 w-12 rounded-full bg-sky-400" />
            <p className="animatedText text-lg leading-relaxed">{currentProject.desc}</p>
            <p className="animatedText text-lg leading-relaxed">{currentProject.subdesc}</p>
          </div>

          <div className="relative z-10 mt-auto flex flex-wrap items-center justify-between gap-5">
            <div className="flex flex-wrap items-center gap-3" aria-label={`${currentProject.title} technologies`}>
              {currentProject.tags.map((tag) => (
                <div key={tag.id} className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black-300 p-2.5 shadow-md transition-transform hover:scale-110" title={tag.name}>
                  <img src={tag.path} alt={tag.name} className="h-full w-full object-contain" loading="lazy" decoding="async" />
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {currentProject.liveUrl && (
                <a
                  className="focus-ring group flex cursor-pointer items-center gap-2 rounded-full border border-sky-300/30 bg-sky-400/10 px-4 py-2 text-sky-100 transition-colors hover:bg-sky-400/20 hover:text-white"
                  href={currentProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${currentProject.title} live demo`}
                >
                  <span className="text-sm font-medium">Live Demo</span>
                  <img src="/assets/arrow-up.png" alt="" className="h-3 w-3 transition-transform group-hover:-translate-y-1" />
                </a>
              )}

              {currentProject.repoUrl && (
                <a
                  className="focus-ring group flex cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-white-600 transition-colors hover:text-white"
                  href={currentProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${currentProject.title} source code on GitHub`}
                >
                  <img src="/assets/github.svg" alt="" className="h-4 w-4 opacity-80 transition-opacity group-hover:opacity-100" />
                  <span className="text-sm font-medium">Source Code</span>
                </a>
              )}
            </div>
          </div>

          <div className="relative z-10 mt-6 flex items-center justify-between">
            <button
              type="button"
              className="focus-ring flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-black-300 p-3 transition-all hover:bg-black-400 active:scale-95"
              onClick={() => handleNavigation('previous')}
              aria-label="Show previous project"
            >
              <img src="/assets/left-arrow.png" alt="" className="h-5 w-5" />
            </button>

            <div className="font-medium text-white-500" aria-live="polite" aria-atomic="true">
              Project {selectedProjectIndex + 1} / {projectCount}
            </div>

            <button
              type="button"
              className="focus-ring flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-black-300 p-3 transition-all hover:bg-black-400 active:scale-95"
              onClick={() => handleNavigation('next')}
              aria-label="Show next project"
            >
              <img src="/assets/right-arrow.png" alt="" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
