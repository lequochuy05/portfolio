import { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const ringRef = useRef(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return undefined;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    let enabled = finePointerQuery.matches && !reducedMotionQuery.matches;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let visible = false;
    let rafId = null;

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = () => {
      rafId = null;
      if (!enabled || document.hidden || !visible) return;

      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * 0.18;
      currentY += dy * 0.18;
      ring.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (!enabled || document.hidden || rafId !== null) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (event) => {
      if (!enabled || event.pointerType !== 'mouse') return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        ring.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        ring.style.opacity = '1';
      }
      startLoop();
    };

    const hide = () => {
      visible = false;
      ring.style.opacity = '0';
      stopLoop();
    };

    const syncEnabled = () => {
      enabled = finePointerQuery.matches && !reducedMotionQuery.matches;
      if (!enabled) hide();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (visible && enabled) {
        startLoop();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    reducedMotionQuery.addEventListener('change', syncEnabled);
    finePointerQuery.addEventListener('change', syncEnabled);

    return () => {
      stopLoop();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotionQuery.removeEventListener('change', syncEnabled);
      finePointerQuery.removeEventListener('change', syncEnabled);
    };
  }, []);

  return <div ref={ringRef} className="cursor-ring" aria-hidden="true" />;
};

export default CustomCursor;
