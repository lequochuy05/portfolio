import { Leva } from 'leva';
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { useMediaQuery } from 'react-responsive';
import { PerspectiveCamera } from '@react-three/drei';

import Cube from '../components/Cube.jsx';
import Rings from '../components/Rings.jsx';
import ReactLogo from '../components/ReactLogo.jsx';
import Button from '../components/Button.jsx';
import Target from '../components/Target.jsx';
import CanvasLoader from '../components/Loading.jsx';
import HeroCamera from '../components/HeroCamera.jsx';
import { calculateSizes } from '../constants/index.js';
import { HackerRoom } from '../components/HackerRoom.jsx';

const Hero = () => {
    // Use media queries to determine screen size
    const isSmall = useMediaQuery({ maxWidth: 440 });
    const isMobile = useMediaQuery({ maxWidth: 768 });
    const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 });

    const sizes = calculateSizes(isSmall, isMobile, isTablet);

    return (
        <section className="min-h-screen w-full flex flex-col xl:flex-row items-center justify-center relative c-space pt-24 sm:pt-36 pb-20" id="home">
            {/* Left side: Text Content */}
            <div className="w-full xl:w-1/2 flex flex-col gap-6 z-10 xl:pr-10">
                <p className="sm:text-4xl text-2xl font-medium text-white font-generalsans">
                    Hi, I am WucHuy <span className="waving-hand">👋</span>
                </p>
                <h1 className="hero_tag text-left text-gray_gradient xl:!text-7xl">
                    Engineering <br/> the Future
                </h1>
                <p className="text-white-600 text-lg sm:text-xl max-w-xl">
                    I design and code beautifully simple things, and I love what I do. Specializing in highly interactive and modern web applications.
                </p>
                
                <a href="#about" className="w-fit mt-5">
                    <Button name="Let's work together" isBeam containerClass="w-full sm:min-w-64" />
                </a>
            </div>

            {/* Right side: 3D Canvas */}
            <div className="w-full xl:w-1/2 h-[50vh] sm:h-[60vh] xl:h-[80vh] relative z-0 mt-10 xl:mt-0 right-0">
                <Canvas className="w-full h-full">
                    <Suspense fallback={<CanvasLoader />}>
                        <Leva hidden />
                        <PerspectiveCamera makeDefault position={[0, 0, 30]} />

                        <HeroCamera isMobile={isMobile}>
                            <HackerRoom scale={sizes.deskScale} position={sizes.deskPosition} rotation={[0.1, -Math.PI, 0]} />
                        </HeroCamera>

                        <group>
                            <Target position={sizes.targetPosition} />
                            <ReactLogo position={sizes.reactLogoPosition} />
                            <Rings position={sizes.ringPosition} />
                            <Cube position={sizes.cubePosition} />
                        </group>

                        <ambientLight intensity={1} />
                        <directionalLight position={[10, 10, 10]} intensity={0.5} />
                    </Suspense>
                </Canvas>
            </div>
        </section>
    );
};

export default Hero;
