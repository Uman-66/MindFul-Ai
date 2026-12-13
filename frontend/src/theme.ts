import { createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

import { motion, ms } from './motion';

/**
 * The app has one mode: dark. The name stays a type so a component can still
 * ask for it, but there is no light palette.
 */
export type ThemeMode = 'dark';

/**
 * One colour set. Graphite and amber: a neutral graphite ground, warm bone
 * text, and amber as the one action colour.
 */
export type PaletteTokens = {
  background: string;
  surface: string;
  /** Second surface: bar tracks, skeletons, quiet panels. */
  surfaceElevated: string;
  /** A third, deeper tone: wells and fields that sit below the page. */
  surfaceSunken: string;
  border: string;
  /** A stronger line, for edges that must be seen. */
  borderStrong: string;
  textPrimary: string;
  textSecondary: string;
  /** Third text tone for captions and axis labels. */
  textSoft: string;
  primary: string;
  primaryDark: string;
  primaryLight: string;
  /** Readable text on a soft primary tint. */
  primarySoftText: string;
  /** Readable text on a solid primary fill. */
  onPrimary: string;
  accent: string;
  accentLight: string;
  /** Readable copper for words and links on a soft tint. */
  accentText: string;
  /** Readable text on a solid accent fill. */
  onAccent: string;
  /** Small highlights only: hairlines and the trend arrow. */
  gold: string;
  /** The gold as readable ink, for the trend arrow. */
  goldInk: string;
  /** A hairline in amber, for the bar edges. */
  hairline: string;
  success: string;
  warning: string;
  error: string;
  focusRing: string;
  skeleton: string;
  /** Softer line for row dividers. */
  dividerSoft: string;
};

export const palettes: Record<ThemeMode, PaletteTokens> = {
  dark: {
    background: '#0C0C0E',
    surface: '#15151A',
    surfaceElevated: '#1D1D23',
    surfaceSunken: '#0F0F12',
    border: '#2A2A32',
    borderStrong: '#3C3C47',
    textPrimary: '#F1EEE8',
    textSecondary: '#A7A3A0',
    textSoft: '#8B8783',
    primary: '#E2B065',
    primaryDark: '#C7964C',
    primaryLight: '#2B2318',
    primarySoftText: '#F2D8A6',
    onPrimary: '#17120A',
    accent: '#C98A63',
    accentLight: '#2A211B',
    accentText: '#E9BE9C',
    onAccent: '#1A1210',
    gold: '#E2B065',
    goldInk: '#E2B065',
    hairline: 'rgba(226,176,101,0.28)',
    success: '#9FBE90',
    warning: '#E2B065',
    // No red in this app. Error states use the amber.
    error: '#E2B065',
    focusRing: '#F2CA8A',
    skeleton: '#1B1B20',
    dividerSoft: 'rgba(42,42,50,0.9)',
  },
};

/** Depth: a top highlight, a tight shadow, and a wide soft one. */
export const shadows: Record<ThemeMode, { card: string; lift: string }> = {
  dark: {
    card: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 1px 2px rgba(0,0,0,0.5), 0 14px 34px -22px rgba(0,0,0,0.95)',
    lift: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 2px 6px rgba(0,0,0,0.5), 0 22px 44px -22px rgba(0,0,0,1)',
  },
};

/**
 * Fine film grain, drawn as an inline SVG. It is texture, not an image file,
 * and there is no motion in it.
 */
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.075'/%3E%3C/svg%3E\")";

/** A soft amber light at the top of the page, then the grain. */
const WASH =
  'radial-gradient(1100px 520px at 50% -12%, rgba(226,176,101,0.10), rgba(226,176,101,0) 70%)';

/** `#E2B065` + 0.4 becomes `rgba(226,176,101,0.4)`. */
function withAlpha(hex: string, alpha: number): string {
  const value = hex.replace('#', '');
  const red = parseInt(value.slice(0, 2), 16);
  const green = parseInt(value.slice(2, 4), 16);
  const blue = parseInt(value.slice(4, 6), 16);
  return `rgba(${red},${green},${blue},${alpha})`;
}

/** `textPrimary` becomes `--mp-text-primary`. */
function varName(key: string, prefix = 'mp'): string {
  return `--${prefix}-${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;
}

function cssVars(mode: ThemeMode): Record<string, string> {
  const palette = palettes[mode];
  const out: Record<string, string> = {};

  (Object.keys(palette) as Array<keyof PaletteTokens>).forEach((key) => {
    out[varName(key)] = palette[key];
  });

  out['--mp-shadow-card'] = shadows[mode].card;
  out['--mp-shadow-lift'] = shadows[mode].lift;
  return out;
}

/**
 * Raw design tokens for pages that need a literal value.
 * Colours point at CSS variables. Do not write a hex value in a page.
 */
export const tokens = {
  colors: {
    background: 'var(--mp-background)',
    surface: 'var(--mp-surface)',
    surfaceElevated: 'var(--mp-surface-elevated)',
    surfaceSunken: 'var(--mp-surface-sunken)',
    border: 'var(--mp-border)',
    borderStrong: 'var(--mp-border-strong)',
    textPrimary: 'var(--mp-text-primary)',
    textSecondary: 'var(--mp-text-secondary)',
    textSoft: 'var(--mp-text-soft)',
    primary: 'var(--mp-primary)',
    primaryDark: 'var(--mp-primary-dark)',
    primaryLight: 'var(--mp-primary-light)',
    primarySoftText: 'var(--mp-primary-soft-text)',
    onPrimary: 'var(--mp-on-primary)',
    accent: 'var(--mp-accent)',
    accentLight: 'var(--mp-accent-light)',
    accentText: 'var(--mp-accent-text)',
    onAccent: 'var(--mp-on-accent)',
    gold: 'var(--mp-gold)',
    goldInk: 'var(--mp-gold-ink)',
    hairline: 'var(--mp-hairline)',
    success: 'var(--mp-success)',
    warning: 'var(--mp-warning)',
    error: 'var(--mp-error)',
    focusRing: 'var(--mp-focus-ring)',
    skeleton: 'var(--mp-skeleton)',
    dividerSoft: 'var(--mp-divider-soft)',
  },
  /** Fine film grain for the page and for raised surfaces. */
  texture: {
    grain: GRAIN,
    size: '160px 160px',
  },
  radii: {
    card: 12,
    control: 8,
    pill: 999,
  },
  shadows: {
    card: 'var(--mp-shadow-card)',
    lift: 'var(--mp-shadow-lift)',
  },
  /** One spacing scale in pixels: 4, 8, 12, 16, 24, 32, 48. */
  space: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
    huge: 48,
  },
  /** Shared page rhythm: 24px between blocks, 24px card padding. */
  layout: {
    pageGap: 24,
    cardPadding: 24,
    titleGap: 16,
    measure: '66ch',
  },
  /** Times and curves, all from `src/motion.ts`. */
  motion: {
    fast: ms(motion.duration.fast),
    base: ms(motion.duration.base),
    slow: ms(motion.duration.slow),
    enter: motion.easing.enter,
    leave: motion.easing.leave,
    /** Older name for the enter curve. */
    easeOut: motion.easing.enter,
    page: ms(motion.duration.base),
  },
} as const;

/** Keyframes used by pages. Defined once, in the global sheet. */
const keyframes = {
  '@keyframes mp-rise': {
    from: { opacity: 0, transform: 'translateY(8px)' },
    to: { opacity: 1, transform: 'none' },
  },
  '@keyframes mp-fade': {
    from: { opacity: 0 },
    to: { opacity: 1 },
  },
  // Page and step enters. Same fade, three directions.
  '@keyframes mp-enter-y': {
    from: { opacity: 0, transform: `translateY(${motion.distance.enter}px)` },
    to: { opacity: 1, transform: 'none' },
  },
  '@keyframes mp-enter-right': {
    from: { opacity: 0, transform: `translateX(${motion.distance.enter}px)` },
    to: { opacity: 1, transform: 'none' },
  },
  '@keyframes mp-enter-left': {
    from: { opacity: 0, transform: `translateX(-${motion.distance.enter}px)` },
    to: { opacity: 1, transform: 'none' },
  },
  '@keyframes mp-leave': {
    from: { opacity: 1 },
    to: { opacity: 0 },
  },
  // Inline notices: down 6px and in.
  '@keyframes mp-notice': {
    from: { opacity: 0, transform: `translateY(-${motion.distance.notice}px)` },
    to: { opacity: 1, transform: 'none' },
  },
  // The recording ring, slow and even.
  '@keyframes mp-breathe': {
    '0%, 100%': { opacity: 0.9, transform: 'scale(1)' },
    '50%': { opacity: 0.5, transform: 'scale(1.07)' },
  },
  // The trend arrow lands after the number finishes.
  '@keyframes mp-settle': {
    from: { opacity: 0, transform: `translateY(-${motion.distance.lift}px)` },
    to: { opacity: 1, transform: 'none' },
  },
  '@keyframes mp-bar': {
    from: { transform: 'scaleX(0)' },
    to: { transform: 'scaleX(1)' },
  },
  '@keyframes mp-reveal': {
    from: { clipPath: 'inset(-6% 100% -6% 0)' },
    to: { clipPath: 'inset(-6% 0 -6% 0)' },
  },
};

/** Every change becomes instant when the user asks for less motion. */
const reducedMotion = {
  '@media (prefers-reduced-motion: reduce)': {
    '*, *::before, *::after': {
      animationDuration: '1ms !important',
      animationDelay: '0ms !important',
      animationIterationCount: '1 !important',
      transitionDuration: '1ms !important',
      transitionDelay: '0ms !important',
      scrollBehavior: 'auto !important',
    },
  },
};

/** Build the MUI theme. There is one mode. */
export function createAppTheme(mode: ThemeMode = 'dark'): Theme {
  const c = palettes[mode];
  const buttonGlow = `0 10px 24px -16px ${withAlpha(c.primary, 0.9)}`;

  return createTheme({
    palette: {
      mode,
      background: { default: c.background, paper: c.surface },
      divider: c.border,
      text: {
        primary: c.textPrimary,
        secondary: c.textSecondary,
        disabled: c.textSoft,
      },
      primary: {
        main: c.primary,
        dark: c.primaryDark,
        light: c.primaryLight,
        contrastText: c.onPrimary,
      },
      secondary: {
        main: c.accent,
        light: c.accentLight,
        dark: c.accent,
        contrastText: c.onAccent,
      },
      success: { main: c.success },
      warning: { main: c.warning },
      error: { main: c.error },
      action: {
        disabled: c.textSecondary,
        disabledBackground: c.surfaceElevated,
        disabledOpacity: 0.7,
      },
    },
    shape: { borderRadius: tokens.radii.control },
    typography: {
      fontFamily:
        'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      fontSize: 16,
      h1: { fontSize: 28, fontWeight: 700, lineHeight: 1.25 },
      h2: { fontSize: 20, fontWeight: 600, lineHeight: 1.3 },
      body1: { fontSize: 16, fontWeight: 400, lineHeight: 1.5 },
      subtitle2: { fontSize: 14, fontWeight: 500, lineHeight: 1.5 },
      caption: { fontSize: 12, fontWeight: 400, lineHeight: 1.5 },
      button: { fontSize: 14, fontWeight: 500, textTransform: 'none' },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          ':root': cssVars('dark'),
          ...keyframes,
          ...reducedMotion,
          html: { colorScheme: mode },
          body: {
            backgroundColor: c.background,
            color: c.textPrimary,
            lineHeight: 1.5,
            // A soft amber light at the top, then fine grain over everything.
            backgroundImage: `${WASH}, ${GRAIN}`,
            backgroundSize: `auto, ${tokens.texture.size}`,
            backgroundRepeat: 'no-repeat, repeat',
            backgroundAttachment: 'fixed, fixed',
            backgroundPosition: 'top center, top left',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: { backgroundImage: GRAIN, backgroundSize: tokens.texture.size },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: tokens.radii.card,
            border: `1px solid ${c.border}`,
            boxShadow: shadows[mode].card,
            backgroundImage: GRAIN,
            backgroundSize: tokens.texture.size,
            transition: `box-shadow ${tokens.motion.base} ${tokens.motion.enter}, transform ${tokens.motion.base} ${tokens.motion.enter}, border-color ${tokens.motion.base} ${tokens.motion.enter}`,
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: c.surface,
            borderBottom: `1px solid ${c.hairline}`,
            boxShadow: 'none',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: tokens.radii.control,
            minHeight: 44,
            boxShadow: 'none',
            transition: `background-color ${tokens.motion.fast} ${tokens.motion.enter}, color ${tokens.motion.fast} ${tokens.motion.enter}, border-color ${tokens.motion.fast} ${tokens.motion.enter}, box-shadow ${tokens.motion.base} ${tokens.motion.enter}, transform ${tokens.motion.fast} ${tokens.motion.enter}`,
            // A real press: the button sinks 1px and gives a little.
            '&:active:not(.Mui-disabled)': { transform: 'translateY(1px) scale(0.985)' },
            '@media (prefers-reduced-motion: reduce)': {
              '&:active:not(.Mui-disabled)': { transform: 'none' },
            },
          },
          contained: {
            '&:hover': {
              boxShadow: buttonGlow,
              transform: 'translateY(-1px)',
            },
            '&:active:not(.Mui-disabled)': {
              boxShadow: 'none',
              transform: 'translateY(1px) scale(0.985)',
            },
            '@media (prefers-reduced-motion: reduce)': {
              '&:hover': { transform: 'none' },
              '&:active:not(.Mui-disabled)': { transform: 'none' },
            },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            // A 44px touch target, even at the small size.
            minWidth: 44,
            minHeight: 44,
            transition: `background-color ${tokens.motion.fast} ${tokens.motion.enter}, color ${tokens.motion.fast} ${tokens.motion.enter}, transform ${tokens.motion.fast} ${tokens.motion.enter}`,
            '&:active:not(.Mui-disabled)': { transform: 'scale(0.94)' },
            '@media (prefers-reduced-motion: reduce)': {
              '&:active:not(.Mui-disabled)': { transform: 'none' },
            },
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: { minHeight: 44 },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: { minHeight: 44 },
        },
      },
      MuiButtonBase: {
        styleOverrides: {
          root: {
            '&:focus-visible': {
              outline: `2px solid ${c.focusRing}`,
              outlineOffset: 2,
            },
          },
        },
      },
      MuiSwitch: {
        styleOverrides: {
          root: {
            // Nothing in this app is pure white, the switch included.
            '& .MuiSwitch-switchBase': {
              color: c.surfaceElevated,
              '& .PrivateSwitchBase-input': {
                color: c.textPrimary,
              },
            },
            '& .MuiSwitch-thumb': {
              backgroundColor: c.surfaceElevated,
              border: `1px solid ${c.borderStrong}`,
              boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
            },
            '& .MuiSwitch-track': {
              backgroundColor: c.surfaceSunken,
              border: `1px solid ${c.borderStrong}`,
              opacity: 1,
            },
            '& .MuiSwitch-switchBase.Mui-checked': {
              color: c.primary,
              '& .MuiSwitch-thumb': {
                backgroundColor: c.onPrimary,
                borderColor: c.primaryDark,
              },
              '& + .MuiSwitch-track': {
                backgroundColor: c.primary,
                borderColor: c.primaryDark,
                opacity: 1,
              },
            },
          },
          thumb: {
            transition: `left ${tokens.motion.fast} ease-out, background-color ${tokens.motion.fast} ease-out`,
          },
          track: {
            transition: `background-color ${tokens.motion.fast} ease-out, opacity ${tokens.motion.fast} ease-out`,
          },
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: {
            color: c.textSecondary,
            backgroundColor: c.surfaceElevated,
            borderColor: c.border,
            minHeight: 44,
            transition: `background-color ${tokens.motion.fast} ease-out, color ${tokens.motion.fast} ease-out, border-color ${tokens.motion.fast} ease-out, transform ${tokens.motion.fast} ease-out`,
            '&:active:not(.Mui-disabled)': { transform: 'scale(0.98)' },
            '@media (prefers-reduced-motion: reduce)': {
              '&:active:not(.Mui-disabled)': { transform: 'none' },
            },
            '&.Mui-selected': {
              backgroundColor: c.primary,
              color: c.onPrimary,
              borderColor: c.primaryDark,
              '&:hover': { backgroundColor: c.primary },
            },
          },
        },
      },
      MuiSlider: {
        styleOverrides: {
          rail: { backgroundColor: c.border, opacity: 1 },
          track: { border: 'none' },
          thumb: {
            '& input': {
              backgroundColor: 'transparent',
              color: 'inherit',
            },
            '&:focus-visible': {
              outline: `2px solid ${c.focusRing}`,
              outlineOffset: 2,
            },
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: tokens.radii.control,
            '& fieldset': { borderColor: c.border },
            '&:hover fieldset': { borderColor: c.textSecondary },
            '&.Mui-focused fieldset': {
              borderColor: c.primary,
              borderWidth: 2,
            },
          },
        },
      },
      MuiSkeleton: {
        styleOverrides: {
          root: { backgroundColor: c.skeleton },
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: { borderRadius: tokens.radii.control },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: { borderRadius: tokens.radii.pill },
        },
      },
      MuiLink: {
        styleOverrides: {
          root: {
            '&.MuiLink-underlineAlways': { textDecorationColor: c.accent },
            '&.MuiLink-underlineHover:hover': { textDecorationColor: c.accent },
            '&:focus-visible': {
              outline: `2px solid ${c.focusRing}`,
              outlineOffset: 2,
              borderRadius: 4,
            },
          },
        },
      },
    },
  });
}

export default createAppTheme('dark');
