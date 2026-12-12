import { createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

import { motion, ms } from './motion';

/** The two modes the app can show. */
export type ThemeMode = 'light' | 'dark';

/**
 * One colour set per mode. Both sets use the same key names,
 * so a component can switch mode without knowing the palette.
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
  /** Readable terracotta for words and links on a soft tint. */
  accentText: string;
  /** Readable text on a solid accent fill. */
  onAccent: string;
  /** Small highlights only: hairlines and the trend arrow. */
  gold: string;
  /** The gold as readable ink, for the trend arrow. */
  goldInk: string;
  /** A hairline in gold, for the bar edges. */
  hairline: string;
  /** A barely-there wash at the top of the page. */
  wash: string;
  success: string;
  warning: string;
  error: string;
  focusRing: string;
  skeleton: string;
  /** Faint dot colour for the surface texture. */
  texture: string;
  /** App bar and bottom bar over content. */
  glass: string;
  /** Softer line for row dividers. */
  dividerSoft: string;
  /** 1px top edge highlight on raised cards. */
  cardHighlight: string;
};

export const palettes: Record<ThemeMode, PaletteTokens> = {
  light: {
    background: '#FAF4E8',
    surface: '#FFFCF5',
    surfaceElevated: '#F2EADB',
    surfaceSunken: '#F4EEE1',
    border: '#E2D7C1',
    borderStrong: '#CFC1A4',
    textPrimary: '#221F19',
    textSecondary: '#6E6455',
    textSoft: '#706655',
    primary: '#4A5726',
    primaryDark: '#38421D',
    primaryLight: '#E9ECDA',
    primarySoftText: '#33401C',
    onPrimary: '#FBF7EC',
    accent: '#B4562F',
    accentLight: '#F7E4D9',
    accentText: '#8C3F20',
    onAccent: '#FDF6EE',
    gold: '#C79A3C',
    goldInk: '#8E6818',
    hairline: 'rgba(199,154,60,0.45)',
    wash: 'radial-gradient(1100px 460px at 50% -12%, rgba(255,252,245,0.95), rgba(255,252,245,0) 70%)',
    success: '#49733D',
    warning: '#966516',
    // No red in this app. Error states use the warm ochre.
    error: '#966516',
    focusRing: '#6E7F3A',
    skeleton: '#F1E8D6',
    texture: 'rgba(163,138,94,0.07)',
    glass: 'rgba(255,252,245,0.84)',
    dividerSoft: 'rgba(226,215,193,0.7)',
    cardHighlight: 'rgba(255,252,245,0.9)',
  },
  dark: {
    background: '#191710',
    surface: '#231F17',
    surfaceElevated: '#2C2820',
    surfaceSunken: '#1E1B13',
    border: '#3B3527',
    borderStrong: '#4E4633',
    textPrimary: '#F5EEDD',
    textSecondary: '#B3A791',
    textSoft: '#9B9078',
    primary: '#A9C06B',
    primaryDark: '#8AA352',
    primaryLight: '#2A2F1F',
    primarySoftText: '#DCE7BD',
    onPrimary: '#171B10',
    accent: '#E0805A',
    accentLight: '#3A2820',
    accentText: '#F0B394',
    onAccent: '#201510',
    gold: '#DDB45E',
    goldInk: '#DDB45E',
    hairline: 'rgba(221,180,94,0.38)',
    wash: 'radial-gradient(1100px 500px at 50% -12%, rgba(169,192,107,0.13), rgba(169,192,107,0) 70%)',
    success: '#7FB37A',
    warning: '#DDB45E',
    // No red in this app. Error states use the warm gold.
    error: '#DDB45E',
    focusRing: '#BCCE8C',
    skeleton: '#2A2519',
    texture: 'rgba(245,238,221,0.05)',
    glass: 'rgba(35,31,23,0.84)',
    dividerSoft: 'rgba(59,53,39,0.85)',
    cardHighlight: 'rgba(245,238,221,0.10)',
  },
};

/**
 * Two layers: one tight, one wide and faint.
 * The ink is warm brown, not blue-grey, so it sits on the sand palette.
 */
export const shadows: Record<ThemeMode, { card: string; lift: string }> = {
  light: {
    card:
      'inset 0 1px 0 rgba(255,252,245,0.9), 0 1px 2px rgba(74,58,36,0.06), 0 10px 30px -16px rgba(74,58,36,0.24)',
    lift:
      'inset 0 1px 0 rgba(255,252,245,0.9), 0 2px 4px rgba(74,58,36,0.08), 0 16px 36px -14px rgba(74,58,36,0.28)',
  },
  dark: {
    // A lighter top edge so the card lifts off the page, over warm ink.
    card:
      'inset 0 1px 0 rgba(245,238,221,0.10), 0 1px 2px rgba(12,9,5,0.55), 0 12px 32px -16px rgba(12,9,5,0.75)',
    lift:
      'inset 0 1px 0 rgba(245,238,221,0.13), 0 2px 6px rgba(12,9,5,0.55), 0 18px 40px -14px rgba(12,9,5,0.8)',
  },
};

/** `#2F6F55` + 0.45 becomes `rgba(47,111,85,0.45)`. */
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

/** Fine dot grid, drawn with a gradient. No image files. */
const DOTS = 'radial-gradient(var(--mp-texture) 1px, transparent 1px)';

/**
 * Raw design tokens for pages that need a literal value.
 * Colours point at CSS variables, so they follow the active mode.
 * Do not write a hex value in a page.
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
    wash: 'var(--mp-wash)',
    success: 'var(--mp-success)',
    warning: 'var(--mp-warning)',
    error: 'var(--mp-error)',
    focusRing: 'var(--mp-focus-ring)',
    skeleton: 'var(--mp-skeleton)',
    texture: 'var(--mp-texture)',
    glass: 'var(--mp-glass)',
    dividerSoft: 'var(--mp-divider-soft)',
    cardHighlight: 'var(--mp-card-highlight)',
  },
  /** Faint dot grid for the page and for cards. */
  texture: {
    dots: DOTS,
    size: '14px 14px',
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
  // A softer page change: a small rise and a breath of scale.
  '@keyframes mp-page': {
    from: { opacity: 0, transform: 'translateY(10px) scale(0.995)' },
    to: { opacity: 1, transform: 'none' },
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

/** Build the MUI theme for one mode. */
export function createAppTheme(mode: ThemeMode): Theme {
  const c = palettes[mode];
  const dark = mode === 'dark';
  const primaryShadow = `0 8px 18px -10px ${withAlpha(c.primary, dark ? 0.75 : 0.55)}`;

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
        disabled: dark ? c.textSecondary : c.textSoft,
        disabledBackground: dark ? c.border : c.surfaceSunken,
        ...(dark ? { disabledOpacity: 0.7 } : {}),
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
          ':root': cssVars('light'),
          ':root[data-theme="dark"]': cssVars('dark'),
          ...keyframes,
          ...reducedMotion,
          html: { colorScheme: mode },
          body: {
            backgroundColor: c.background,
            color: c.textPrimary,
            lineHeight: 1.5,
            // A soft warm wash at the top, then the fine dot grain.
            backgroundImage: `${c.wash}, ${DOTS}`,
            backgroundSize: `auto, ${tokens.texture.size}`,
            backgroundRepeat: 'no-repeat, repeat',
            backgroundAttachment: 'fixed, fixed',
            backgroundPosition: 'top center, top left',
          },
        },
      },
      MuiPaper: {
        styleOverrides: { root: { backgroundImage: 'none' } },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: tokens.radii.card,
            border: `1px solid ${c.border}`,
            boxShadow: shadows[mode].card,
            backgroundImage: DOTS,
            backgroundSize: tokens.texture.size,
            transition: `box-shadow ${tokens.motion.fast} ease-out, transform ${tokens.motion.fast} ease-out`,
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: c.glass,
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderBottom: `1px solid ${c.border}`,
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
            transition: `background-color ${tokens.motion.fast} ${tokens.motion.enter}, color ${tokens.motion.fast} ${tokens.motion.enter}, border-color ${tokens.motion.fast} ${tokens.motion.enter}, box-shadow ${tokens.motion.fast} ${tokens.motion.enter}, transform ${tokens.motion.fast} ${tokens.motion.enter}`,
            '&:active:not(.Mui-disabled)': { transform: 'translateY(1px)' },
            '@media (prefers-reduced-motion: reduce)': {
              '&:active:not(.Mui-disabled)': { transform: 'none' },
            },
          },
          contained: {
            boxShadow: primaryShadow,
            '&:hover': { boxShadow: primaryShadow },
            // Primary buttons give a little under the press.
            '&:active:not(.Mui-disabled)': {
              transform: 'translateY(0) scale(0.995)',
            },
            '@media (prefers-reduced-motion: reduce)': {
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
            transition: `background-color ${tokens.motion.fast} ${tokens.motion.enter}, color ${tokens.motion.fast} ${tokens.motion.enter}`,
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
              boxShadow: '0 1px 2px rgba(12,9,5,0.28)',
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
            transition: `left ${tokens.motion.fast} ease-out, transform ${tokens.motion.fast} ease-out, background-color ${tokens.motion.fast} ease-out`,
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
            '&:active:not(.Mui-disabled)': { transform: 'scale(0.995)' },
            '@media (prefers-reduced-motion: reduce)': {
              '&:active:not(.Mui-disabled)': { transform: 'none' },
            },
            transition: `background-color ${tokens.motion.fast} ease-out, color ${tokens.motion.fast} ease-out, border-color ${tokens.motion.fast} ease-out`,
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

export default createAppTheme('light');
