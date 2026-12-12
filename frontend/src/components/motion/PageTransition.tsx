import type { ReactNode } from 'react';
import { Box } from '@mui/material';

import usePrefersReducedMotion from './usePrefersReducedMotion';

export type PageTransitionProps = {
  children: ReactNode;
  /** Current route. Used to restart the animation on each page. */
  pathname: string;
};

/**
 * Short fade and 8px rise when the page changes.
 * Instant, and off on the crisis page, where nothing should move.
 */
export default function PageTransition({ children, pathname }: PageTransitionProps) {
  const reduced = usePrefersReducedMotion();
  const quiet = reduced || pathname.startsWith('/support/crisis');

  return (
    <Box
      key={pathname}
      sx={
        quiet
          ? undefined
          : { animation: 'mp-page 220ms cubic-bezier(0.22, 0.61, 0.36, 1) both' }
      }
    >
      {children}
    </Box>
  );
}
