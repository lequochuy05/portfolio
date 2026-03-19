import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

import Developer from '../components/Developer.jsx';
import CanvasLoader from '../components/Loading.jsx';
import { workExperiences } from '../constants/index.js';

const WorkExperience = () => {
  const [animationName, setAnimationName] = useState('idle');

  return (
    <section className="c-space my-20" id="experience">
      <div className="w-full text-white-600">
        <p className="head-text text-center lg:text-left">My Work Experience</p>

        <div className="grid lg:grid-cols-3 grid-cols-1 gap-8 mt-12 max-w-7xl mx-auto">
          {/* Work Content on the Left */}
          <div className="col-span-2 rounded-3xl bg-black-200/50 border border-white/10 shadow-2xl relative z-10 overflow-hidden order-2 lg:order-1 backdrop-blur-md">
            <div className="sm:p-10 p-6 flex flex-col gap-4">
              {workExperiences.map((item, index) => (
                <div
                  key={index}
                  onClick={() => setAnimationName(item.animation.toLowerCase())}
                  onPointerOver={() => setAnimationName(item.animation.toLowerCase())}
                  onPointerOut={() => setAnimationName('idle')}
                  className="group flex gap-6 px-6 py-8 rounded-2xl hover:bg-black-300/50 transition-all cursor-pointer border border-transparent hover:border-white/5 relative overflow-hidden">
                  
                  {/* Highlight bar on the left */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-sky-400 opacity-0 group-hover:opacity-100 transition-opacity rounded-r-lg"></div>

                  <div className="flex flex-col h-full justify-start items-center relative z-10">
                    <div className="w-16 h-16 rounded-2xl p-2.5 bg-black-300 border border-white/10 shadow-md">
                      <img className="w-full h-full object-contain" src={item.icon} alt={item.name} />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 relative z-10">
                    <p className="text-xl md:text-2xl font-bold text-white tracking-wide">{item.name}</p>
                    <p className="text-sm md:text-base text-sky-300 font-medium">
                      {item.pos} <span className="text-white-600 mx-2">•</span> <span className="text-white-500">{item.duration}</span>
                    </p>
                    <p className="group-hover:text-white transition-all ease-in-out duration-500 text-base leading-relaxed mt-2 text-white-600">
                      {item.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3D Canvas on the Right */}
          <div className="col-span-1 rounded-3xl bg-black-200/50 border border-white/10 shadow-lg relative lg:min-h-[500px] h-96 order-1 lg:order-2 overflow-hidden">
            <div className="absolute inset-0 bg-indigo-400/5 blur-[100px] rounded-full pointer-events-none"></div>
            <Canvas className="relative z-10">
              <ambientLight intensity={7} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
              <directionalLight position={[10, 10, 10]} intensity={1} />
              <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} />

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
