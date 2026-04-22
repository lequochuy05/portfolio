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
      } else {
        return prevIndex === projectCount - 1 ? 0 : prevIndex + 1;
      }
    });
  };

  useGSAP(() => {
    gsap.fromTo(`.animatedText`, { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.2, ease: 'power2.inOut' });
  }, [selectedProjectIndex]);

  const currentProject = myProjects[selectedProjectIndex];

  return (
    <section className="c-space my-20" id="work">
      <p className="head-text text-center lg:text-left">Projects</p>

      <div className="grid lg:grid-cols-2 grid-cols-1 mt-12 gap-8 w-full max-w-7xl mx-auto">

        {/* 3D Canvas - Moved to the left on large screens using order */}
        <div className="border border-white/10 bg-black-200/50 rounded-3xl h-96 md:h-[600px] lg:order-1 order-2 overflow-hidden shadow-2xl relative">
          <div className="absolute inset-0 bg-sky-400/5 blur-[120px] rounded-full"></div>
          <Canvas className="relative z-10">
            <ambientLight intensity={Math.PI} />
            <directionalLight position={[10, 10, 5]} />
            <Center>
              <Suspense fallback={<CanvasLoader />}>
                <group scale={2.2} position={[0, -3, 0]} rotation={[0, -0.1, 0]}>
                  <DemoComputer texture={currentProject.texture} />
                </group>
              </Suspense>
            </Center>
            <OrbitControls maxPolarAngle={Math.PI / 2} enableZoom={false} />
          </Canvas>
        </div>

        {/* Project Details - Moved to the right on large screens */}
        <div className="flex flex-col gap-6 relative sm:p-12 py-10 px-6 shadow-2xl shadow-sky-400/10 border border-white/10 rounded-3xl bg-black-200/60 backdrop-blur-md lg:order-2 order-1 overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full opacity-30 pointer-events-none mix-blend-overlay">
            <img src={currentProject.spotlight} alt="spotlight" className="w-full h-full object-cover" />
          </div>

          <div className="p-4 backdrop-filter backdrop-blur-3xl w-fit rounded-2xl border border-white/20 relative z-10 shadow-lg" style={currentProject.logoStyle}>
            <img className="w-12 h-12 shadow-sm object-contain logo-sharp" src={currentProject.logo} alt="logo" />
          </div>

          <div className="flex flex-col gap-4 text-white-600 my-4 relative z-10">
            <p className="text-white text-3xl md:text-4xl font-bold animatedText font-generalsans tracking-wide">{currentProject.title}</p>
            <div className="h-1 w-12 bg-sky-400 rounded-full mb-2"></div>
            <p className="animatedText text-lg leading-relaxed">{currentProject.desc}</p>
            <p className="animatedText text-lg leading-relaxed">{currentProject.subdesc}</p>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-5 mt-auto relative z-10">
            <div className="flex items-center gap-3">
              {currentProject.tags.map((tag, index) => (
                <div key={index} className="w-12 h-12 rounded-xl p-2.5 bg-black-300 border border-white/10 shadow-md flex justify-center items-center hover:scale-110 transition-transform">
                  <img src={tag.path} alt={tag.name} className="w-full h-full object-contain" />
                </div>
              ))}
            </div>

            <a
              className="flex items-center gap-2 cursor-pointer text-white-600 hover:text-white transition-colors group px-4 py-2 bg-white/5 rounded-full border border-white/10"
              href={currentProject.href}
              target="_blank"
              rel="noreferrer">
              <p className="font-medium text-sm">Live Site</p>
              <img src="/assets/arrow-up.png" alt="arrow" className="w-3 h-3 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

          <div className="flex justify-between items-center mt-6 relative z-10">
            <button className="w-12 h-12 p-3 cursor-pointer active:scale-95 transition-all rounded-full bg-black-300 border border-white/10 hover:bg-black-400 flex items-center justify-center" onClick={() => handleNavigation('previous')}>
              <img src="/assets/left-arrow.png" alt="left arrow" className="w-5 h-5" />
            </button>

            <div className="text-white-500 font-medium">
              {selectedProjectIndex + 1} / {projectCount}
            </div>

            <button className="w-12 h-12 p-3 cursor-pointer active:scale-95 transition-all rounded-full bg-black-300 border border-white/10 hover:bg-black-400 flex items-center justify-center" onClick={() => handleNavigation('next')}>
              <img src="/assets/right-arrow.png" alt="right arrow" className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
