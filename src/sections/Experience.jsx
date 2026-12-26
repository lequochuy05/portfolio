import { Suspense, useState, lazy } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

import CanvasLoader from '../components/Loading.jsx';
import { workExperiences } from '../constants/index.js';

const Developer = lazy(() => import('../components/Developer.jsx'));

const WorkExperience = () => {
  const [animationName, setAnimationName] = useState('idle');

  const setItemAnimation = (animation) => setAnimationName(animation.toLowerCase());

  return (
    <section className="c-space my-20" id="experience">
      <div className="w-full text-white-600">
        <div className="flex flex-col gap-3 text-center lg:text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">Journey</p>
          <h2 className="head-text">Experience</h2>
          <p className="max-w-2xl text-lg leading-8 text-white-600">
            A snapshot of my current learning path, technical focus, and the kind of engineering work I want to grow into.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="glass-card order-2 col-span-2 overflow-hidden rounded-3xl lg:order-1">
            <div className="flex flex-col gap-4 p-6 sm:p-10">
              {workExperiences.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setItemAnimation(item.animation)}
                  onFocus={() => setItemAnimation(item.animation)}
                  onBlur={() => setAnimationName('idle')}
                  onPointerOver={() => setItemAnimation(item.animation)}
                  onPointerOut={() => setAnimationName('idle')}
                  className="focus-ring group relative flex w-full cursor-pointer gap-5 overflow-hidden rounded-2xl border border-transparent px-5 py-6 text-left transition-all hover:border-white/10 hover:bg-black-300/50 sm:gap-6 sm:px-6 sm:py-8"
                >
                  <div className="absolute bottom-0 left-0 top-0 w-1 rounded-r-lg bg-sky-400 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />

                  <div className="relative z-10 flex h-full flex-col items-center justify-start">
                    <div className="h-16 w-16 rounded-2xl border border-white/10 bg-black-300 p-2.5 shadow-md">
                      <img className="h-full w-full object-contain" src={item.icon} alt="" loading="lazy" decoding="async" />
                    </div>
                  </div>

                  <div className="relative z-10 flex flex-col gap-2">
                    <p className="text-xl font-bold tracking-wide text-white md:text-2xl">{item.name}</p>
                    <p className="text-sm font-medium text-sky-300 md:text-base">
                      {item.pos} <span className="mx-2 text-white-600">•</span> <span className="text-white-500">{item.duration}</span>
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-white-600 transition-all duration-500 ease-in-out group-hover:text-white group-focus-visible:text-white">
                      {item.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="glass-card relative order-1 col-span-1 h-96 overflow-hidden rounded-3xl lg:order-2 lg:min-h-[520px]">
            <div className="pointer-events-none absolute inset-0 rounded-full bg-indigo-400/5 blur-[100px]" />
            <Canvas className="relative z-10" dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 45 }}>
              <ambientLight intensity={7} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
              <directionalLight position={[10, 10, 10]} intensity={1} />
              <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2} />

              <Suspense fallback={<CanvasLoader />}>
                <Developer position-y={-3} scale={3} animationName={animationName} />
              </Suspense>
            </Canvas>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
