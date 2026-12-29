import { useCallback } from 'react';

const canMagnetize = (event) => {
  if (event.pointerType !== 'mouse') return false;
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
};

const MagneticButton = ({
  href,
  type = 'button',
  variant = 'ghost',
  className = '',
  children,
  onPointerMove,
  onPointerLeave,
  onBlur,
  ...props
}) => {
  const handlePointerMove = useCallback(
    (event) => {
      if (canMagnetize(event)) {
        const rect = event.currentTarget.getBoundingClientRect();
        const tx = (event.clientX - rect.left - rect.width / 2) * 0.25;
        const ty = (event.clientY - rect.top - rect.height / 2) * 0.4;
        event.currentTarget.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      }
      onPointerMove?.(event);
    },
    [onPointerMove],
  );

  const resetTransform = useCallback((event) => {
    event.currentTarget.style.transform = '';
  }, []);

  const handlePointerLeave = useCallback(
    (event) => {
      resetTransform(event);
      onPointerLeave?.(event);
    },
    [onPointerLeave, resetTransform],
  );

  const handleBlur = useCallback(
    (event) => {
      resetTransform(event);
      onBlur?.(event);
    },
    [onBlur, resetTransform],
  );

  const variantClass = variant === 'hot' ? 'btn-pill btn-pill-hot' : 'btn-pill';
  const combinedClass = `focus-ring ${variantClass} ${className}`.trim();

  if (href) {
    return (
      <a
        href={href}
        className={combinedClass}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onBlur={handleBlur}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={combinedClass}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onBlur={handleBlur}
      {...props}
    >
      {children}
    </button>
  );
};

export default MagneticButton;
