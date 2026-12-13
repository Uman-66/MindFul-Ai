import { motion } from '../../motion';
import { tokens } from '../../theme';

/** Enter animation shared by cards and rows: fade and rise. */
export const RISE = `mp-enter-y ${tokens.motion.base} ${tokens.motion.enter} both`;
export const FADE = `mp-fade ${tokens.motion.base} ${tokens.motion.enter} both`;
export const LEAVE = `mp-leave ${tokens.motion.fast} ${tokens.motion.leave} both`;

/**
 * Staggered rise for the nth item in a list.
 * 40ms apart, capped at four items so a long list never crawls.
 */
export function riseSx(
  index = 0,
  step = motion.stagger.step,
  max = motion.stagger.max * motion.stagger.step,
) {
  return {
    animation: RISE,
    animationDelay: `${Math.min(index * step, max)}ms`,
  } as const;
}

/**
 * Rise each direct child, 40ms apart, at four items at most.
 * Opacity only, so the page wrapper keeps the movement.
 */
export const staggerChildrenSx = {
  '& > *': { animation: FADE },
  '& > *:nth-of-type(1)': { animationDelay: '0ms' },
  '& > *:nth-of-type(2)': { animationDelay: `${motion.stagger.step}ms` },
  '& > *:nth-of-type(3)': { animationDelay: `${motion.stagger.step * 2}ms` },
  '& > *:nth-of-type(n+4)': { animationDelay: `${motion.stagger.step * 3}ms` },
} as const;

/** The page stack: 24px between blocks, on every page. */
export const pageStackSx = {
  display: 'flex',
  flexDirection: 'column',
  gap: `${tokens.layout.pageGap}px`,
} as const;

/**
 * A gentle lift for anything the person can hover: 2px, a warmer border
 * and the one hover elevation.
 */
export const liftSx = {
  transition: [
    `transform ${tokens.motion.fast} ${tokens.motion.enter}`,
    `box-shadow ${tokens.motion.fast} ${tokens.motion.enter}`,
    `border-color ${tokens.motion.fast} ${tokens.motion.enter}`,
    `background-color ${tokens.motion.fast} ${tokens.motion.enter}`,
  ].join(', '),
  '&:hover': {
    transform: `translateY(-${motion.distance.hoverLift}px)`,
    boxShadow: tokens.shadows.lift,
    borderColor: `color-mix(in srgb, ${tokens.colors.primary} 32%, ${tokens.colors.border})`,
  },
  '&:active': { transform: 'none' },
  '@media (prefers-reduced-motion: reduce)': {
    transition: 'none',
    '&:hover': { transform: 'none' },
    '&:active': { transform: 'none' },
  },
} as const;

/** A real press: the control sinks 1px and gives a little. */
export const pressSx = {
  '&:active:not(.Mui-disabled)': { transform: 'translateY(1px) scale(0.985)' },
  '@media (prefers-reduced-motion: reduce)': {
    '&:active:not(.Mui-disabled)': { transform: 'none' },
  },
} as const;

/** Inline notices: down 6px and in, then the same way out. */
export const noticeSx = {
  animation: `mp-notice ${tokens.motion.base} ${tokens.motion.enter} both`,
  '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
} as const;

/** Visible keyboard ring for links that are not MUI buttons. */
export const focusRingSx = {
  '&:focus-visible': {
    outline: `2px solid ${tokens.colors.focusRing}`,
    outlineOffset: 2,
    borderRadius: 4,
  },
} as const;
