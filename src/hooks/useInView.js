import { useEffect, useRef, useState } from 'react';

const useInView = ({ rootMargin = '200px 0px', threshold = 0 } = {}) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(
    () => typeof window !== 'undefined' && typeof window.IntersectionObserver === 'undefined',
  );

  useEffect(() => {
    if (inView) return undefined;

    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [inView, rootMargin, threshold]);

  return [ref, inView];
};

export default useInView;
