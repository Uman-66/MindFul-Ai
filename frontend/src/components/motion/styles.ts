import { tokens } from '../../theme';

/** Enter animation shared by cards and rows. */
export const RISE = 'mp-rise 200ms cubic-bezier(0.2, 0, 0, 1) both';
export const FADE = 'mp-fade 300ms ease-out both';

/**
 * Staggered rise for the nth item in a list.
 * Step 40ms, capped so a long list never crawls.
 */
export function riseSx(index = 0, step = 40, max = 240) {
  return {
    animation: RISE,
    animationDelay: `${Math.min(index * step, max)}ms`,
  } as const;
}

/** A soft lift, only for cards and rows the user can open. */
export const liftSx = {
  transition: `transform ${tokens.motion.fast} ease-out, box-shadow ${tokens.motion.fast} ease-out, background-color ${tokens.motion.fast} ease-out`,
  '&:hover': {
    transform: 'translateY(-1px)',
    boxShadow: tokens.shadows.lift,
  },
  '&:active': { transform: 'translateY(0)' },
  '@media (prefers-reduced-motion: reduce)': {
    transition: 'none',
    '&:hover': { transform: 'none' },
    '&:active': { transform: 'none' },
  },
} as const;

/**
 * Rise each direct child, 40ms apart, capped at 240ms.
 * Use on a container whose children have no hover transform of their own.
 */
export const staggerChildrenSx = {
  '& > *': { animation: RISE },
  '& > *:nth-of-type(1)': { animationDelay: '0ms' },
  '& > *:nth-of-type(2)': { animationDelay: '40ms' },
  '& > *:nth-of-type(3)': { animationDelay: '80ms' },
  '& > *:nth-of-type(4)': { animationDelay: '120ms' },
  '& > *:nth-of-type(5)': { animationDelay: '160ms' },
  '& > *:nth-of-type(6)': { animationDelay: '200ms' },
  '& > *:nth-of-type(n+7)': { animationDelay: '240ms' },
} as const;

/** Visible keyboard ring for links that are not MUI buttons. */
export const focusRingSx = {
  '&:focus-visible': {
    outline: `2px solid ${tokens.colors.focusRing}`,
    outlineOffset: 2,
    borderRadius: 4,
  },
} as const;
