import { useEffect, useRef, useState } from 'react';

import { motion } from '../../motion';
import usePrefersReducedMotion from './usePrefersReducedMotion';

/**
 * Count a number up once, from zero, in at most 600ms. It never loops.
 * With less motion the value simply appears.
 */
export default function useCountUp(
  target: number,
  duration: number = motion.countUp,
): number {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(() => (reduced ? target : 0));
  const frame = useRef(0);

  useEffect(() => {
    if (reduced) {
      setValue(target);
      return;
    }

    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      // Ease out, so the last few numbers settle gently.
      const eased = 1 - (1 - progress) ** 3;
      setValue(Math.round(target * eased));
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };

    frame.current = requestAnimationFrame(tick);

    // Backstop: if frames are throttled (a hidden tab), the number still
    // arrives at its real value. It must never sit at zero.
    const settle = window.setTimeout(() => setValue(target), duration + 120);

    return () => {
      cancelAnimationFrame(frame.current);
      window.clearTimeout(settle);
    };
  }, [target, duration, reduced]);

  return value;
}
