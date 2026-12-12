import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Box } from '@mui/material';

import { motion } from '../../motion';
import usePrefersReducedMotion from './usePrefersReducedMotion';

export type PageTransitionProps = {
  children: ReactNode;
  /** Current route. Used to fade the old view out and the new one in. */
  pathname: string;
};

/** The three check-in steps, in order. Used to pick the slide direction. */
const STEPS = ['/checkin/journal', '/checkin/voice', '/checkin/context', '/checkin/done'];

type Direction = 'forward' | 'back' | 'none';

function stepIndex(pathname: string): number {
  return STEPS.findIndex((step) => pathname.startsWith(step));
}

function directionFor(from: string, to: string): Direction {
  const before = stepIndex(from);
  const after = stepIndex(to);
  if (before < 0 || after < 0) return 'none';
  if (after > before) return 'forward';
  if (after < before) return 'back';
  return 'none';
}

function enterKeyframes(direction: Direction): string {
  if (direction === 'forward') return 'mp-enter-right';
  if (direction === 'back') return 'mp-enter-left';
  return 'mp-enter-y';
}

/**
 * Fades the old view out, keeps the scroll at the top, then fades the new
 * view in. Cards fade 40ms apart, four at most. Nothing moves on the
 * crisis page, and nothing moves at all under prefers-reduced-motion.
 */
export default function PageTransition({ children, pathname }: PageTransitionProps) {
  const reduced = usePrefersReducedMotion();
  const quiet = reduced || pathname.startsWith('/support/crisis');

  const previousPath = useRef(pathname);
  const previousChildren = useRef<ReactNode>(children);
  const timer = useRef<number | null>(null);
  const [leaving, setLeaving] = useState<{ node: ReactNode; direction: Direction } | null>(
    null,
  );
  const [direction, setDirection] = useState<Direction>('none');

  // Runs before the "remember children" effect below, so it still sees the
  // view that was on screen a moment ago.
  useEffect(() => {
    window.scrollTo(0, 0);

    if (previousPath.current === pathname) return;

    const from = previousPath.current;
    previousPath.current = pathname;

    if (quiet) {
      setLeaving(null);
      return;
    }

    const next = directionFor(from, pathname);
    setDirection(next);
    setLeaving({ node: previousChildren.current, direction: next });

    // The swap happens when the fade-out ends. A timer is only a backstop,
    // for a tab that was hidden while the fade was playing.
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      timer.current = null;
      setLeaving(null);
    }, motion.duration.fast * 3);
  }, [pathname, quiet]);

  const endLeave = () => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
    setLeaving(null);
  };

  // Clear any pending swap when the app closes.
  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  useEffect(() => {
    previousChildren.current = children;
  });

  if (leaving) {
    return (
      <Box
        key={`out-${pathname}`}
        onAnimationEnd={endLeave}
        sx={{
          animation: `mp-leave ${motion.duration.fast}ms ${motion.easing.leave} both`,
          pointerEvents: 'none',
        }}
      >
        {leaving.node}
      </Box>
    );
  }

  return (
    <Box
      key={pathname}
      sx={
        quiet
          ? undefined
          : {
              animation: `${enterKeyframes(direction)} ${motion.duration.base}ms ${motion.easing.enter} both`,
            }
      }
    >
      {children}
    </Box>
  );
}
