import { Suspense, useCallback, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Center, OrbitControls, useGLTF, useTexture } from '@react-three/drei';

import CanvasLoader from './Loading.jsx';
import DemoComputer from './DemoComputer.jsx';
import ThreeErrorBoundary from './ThreeErrorBoundary.jsx';

const COMPUTER_MODEL_URL = '/models/computer.glb';

const ProjectsScene = ({ texture, textureType }) => {
  const [contextLost, setContextLost] = useState(false);
  const [canvasEl, setCanvasEl] = useState(null);

  useEffect(() => {
    if (!canvasEl) return undefined;

    const handleLost = (event) => {
      event.preventDefault();
      setContextLost(true);
    };

    canvasEl.addEventListener('webglcontextlost', handleLost, false);
    return () => canvasEl.removeEventListener('webglcontextlost', handleLost, false);
  }, [canvasEl]);

  const handleRetry = useCallback(() => {
    useGLTF.clear(COMPUTER_MODEL_URL);
    if (texture && textureType === 'image') {
      useTexture.clear(texture);
    }
  }, [texture, textureType]);

  if (contextLost) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6 text-center" role="alert">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-300">3D preview unavailable</p>
        <p className="max-w-xs text-sm leading-6 text-white-600">
          WebGL graphics context was lost. Reload the page to restore the interactive preview.
        </p>
        <button type="button" onClick={() => window.location.reload()} className="btn px-5 py-2 text-xs">
          Reload page
        </button>
      </div>
    );
  }

  return (
    <ThreeErrorBoundary title="Project 3D preview unavailable" onRetry={handleRetry}>
      <Canvas
        className="relative z-10"
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 42 }}
        onCreated={({ gl }) => setCanvasEl(gl.domElement)}
      >
        <ambientLight intensity={Math.PI} />
        <directionalLight position={[10, 10, 5]} />
        <Center>
          <Suspense fallback={<CanvasLoader />}>
            <group scale={2.2} position={[0, -3, 0]} rotation={[0, -0.1, 0]}>
              <DemoComputer texture={texture} textureType={textureType} />
            </group>
          </Suspense>
        </Center>
        <OrbitControls maxPolarAngle={Math.PI / 2} enableZoom={false} enablePan={false} />
      </Canvas>
    </ThreeErrorBoundary>
  );
};

export default ProjectsScene;
