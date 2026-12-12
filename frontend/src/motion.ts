/**
 * The one motion scale for the whole app.
 *
 * Every page and component reads its timing, easing and distance from here,
 * so nothing drifts. All of it is off when the system asks for less motion.
 */

export const motion = {
  /** Milliseconds. */
  duration: {
    fast: 120,
    base: 180,
    slow: 260,
  },
  /** Enter is calm and decelerating. Leave is quiet and quick. */
  easing: {
    enter: 'cubic-bezier(0.22, 1, 0.36, 1)',
    leave: 'cubic-bezier(0.4, 0, 1, 1)',
  },
  /** Pixels. */
  distance: {
    enter: 8,
    lift: 4,
    hoverLift: 2,
    notice: 6,
  },
  /** Cards fade in 40ms apart, four at most. */
  stagger: {
    step: 40,
    max: 4,
  },
  /** A score counts up once, and stops. */
  countUp: 600,
  /** Bars grow 30ms apart, once. */
  barStagger: 30,
  /** The line draws in. */
  draw: 700,
  /** The recording ring breathes once every 2.4s. */
  breathe: 2400,
} as const;

/** `120` becomes `120ms`. */
export const ms = (value: number): string => `${value}ms`;

/** The two easing curves, ready for CSS. */
export const ease = motion.easing;

/** `120ms cubic-bezier(...)` */
export function timing(
  kind: keyof typeof motion.duration = 'base',
  curve: keyof typeof motion.easing = 'enter',
): string {
  return `${ms(motion.duration[kind])} ${motion.easing[curve]}`;
}

/** A transition on one property, e.g. `transitionOn('transform')`. */
export function transitionOn(
  property: string,
  kind: keyof typeof motion.duration = 'fast',
  curve: keyof typeof motion.easing = 'enter',
): string {
  return `${property} ${timing(kind, curve)}`;
}

/** Everything stops when the person asks for less motion. */
export const reducedMotionSx = {
  '@media (prefers-reduced-motion: reduce)': {
    animation: 'none',
    transition: 'none',
    transform: 'none',
  },
} as const;
