import { useEffect, useRef, useState } from 'react';

/**
 * Hides the header when scrolling down and reveals it when scrolling up
 * (or when at the very top of the page).
 */
export function useScrollHeader(threshold = 8) {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const down = y > lastY.current;
      const up = y < lastY.current;

      if (down && y > threshold) {
        setHidden(true);
      } else if (up || y <= threshold) {
        setHidden(false);
      }

      lastY.current = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return hidden;
}
