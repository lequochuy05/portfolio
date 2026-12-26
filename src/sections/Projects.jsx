import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Suspense, useState, lazy } from 'react';
import { Canvas } from '@react-three/fiber';
import { Center, OrbitControls } from '@react-three/drei';

import { myProjects } from '../constants/index.js';
import CanvasLoader from '../components/Loading.jsx';

const DemoComputer = lazy(() => import('../components/DemoComputer.jsx'));

const projectCount = myProjects.length;

const Projects = () => {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);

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
    <section className="c-space my-20" id="work">
      <div className="flex flex-col gap-3 text-center lg:text-left">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">Selected work</p>
        <h2 className="head-text">Projects</h2>
        <p className="max-w-2xl text-lg leading-8 text-white-600">
          Practical products where I connect backend architecture, realtime state, and user-facing workflows.
        </p>
      </div>

      <div className="mx-auto mt-12 grid w-full max-w-7xl grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="glass-card relative order-2 h-96 overflow-hidden rounded-3xl md:h-[600px] lg:order-1">
          <div className="absolute inset-0 rounded-full bg-sky-400/5 blur-[120px]" />
          <Canvas className="relative z-10" dpr={[1, 1.5]} camera={{ position: [0, 0, 8], fov: 42 }}>
            <ambientLight intensity={Math.PI} />
            <directionalLight position={[10, 10, 5]} />
            <Center>
              <Suspense fallback={<CanvasLoader />}>
                <group scale={2.2} position={[0, -3, 0]} rotation={[0, -0.1, 0]}>
                  <DemoComputer texture={currentProject.texture} />
                </group>
              </Suspense>
            </Center>
            <OrbitControls maxPolarAngle={Math.PI / 2} enableZoom={false} enablePan={false} />
          </Canvas>
        </div>

        <div className="glass-card relative order-1 flex flex-col gap-6 overflow-hidden rounded-3xl px-6 py-10 shadow-sky-400/10 sm:p-12 lg:order-2">
          <div className="pointer-events-none absolute right-0 top-0 h-full w-full opacity-25 mix-blend-overlay">
            <img src={currentProject.spotlight} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
          </div>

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

            <a
              className="focus-ring group flex cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-white-600 transition-colors hover:text-white"
              href={currentProject.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${currentProject.title} project`}
            >
              <span className="text-sm font-medium">Live Site</span>
              <img src="/assets/arrow-up.png" alt="" className="h-3 w-3 transition-transform group-hover:-translate-y-1" />
            </a>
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
