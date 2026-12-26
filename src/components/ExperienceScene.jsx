import { Suspense, useCallback, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useFBX, useGLTF } from '@react-three/drei';

import CanvasLoader from './Loading.jsx';
import Developer from './Developer.jsx';
import ThreeErrorBoundary from './ThreeErrorBoundary.jsx';

const DEVELOPER_MODEL_URL = '/models/animations/developer.glb';
const ANIMATION_URLS = [
  '/models/animations/idle.fbx',
  '/models/animations/salute.fbx',
  '/models/animations/victory.fbx',
];

const ExperienceScene = ({ animationName }) => {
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
    useGLTF.clear(DEVELOPER_MODEL_URL);
    ANIMATION_URLS.forEach((url) => useFBX.clear(url));
  }, []);

  if (contextLost) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6 text-center" role="alert">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-300">3D avatar unavailable</p>
        <p className="max-w-xs text-sm leading-6 text-white-600">
          WebGL graphics context was lost. Reload the page to restore the 3D avatar.
        </p>
        <button type="button" onClick={() => window.location.reload()} className="btn px-5 py-2 text-xs">
          Reload page
        </button>
      </div>
    );
  }

  return (
    <ThreeErrorBoundary title="3D avatar unavailable" onRetry={handleRetry}>
      <Canvas
        className="relative z-10"
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        onCreated={({ gl }) => setCanvasEl(gl.domElement)}
      >
        <ambientLight intensity={7} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
        <directionalLight position={[10, 10, 10]} intensity={1} />
        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2} />

        <Suspense fallback={<CanvasLoader />}>
          <Developer position-y={-3} scale={3} animationName={animationName} />
        </Suspense>
      </Canvas>
    </ThreeErrorBoundary>
  );
};

export default ExperienceScene;
