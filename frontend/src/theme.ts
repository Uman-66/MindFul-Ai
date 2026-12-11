import { createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

/** The two modes the app can show. */
export type ThemeMode = 'light' | 'dark';

/**
 * One colour set per mode. Both sets use the same key names,
 * so a component can switch mode without knowing the palette.
 */
export type PaletteTokens = {
  background: string;
  surface: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  primary: string;
  primaryDark: string;
  primaryLight: string;
  /** Readable text on a soft primary tint. */
  primarySoftText: string;
  /** Readable text on a solid primary fill. */
  onPrimary: string;
  accent: string;
  accentLight: string;
  /** Readable text on a solid accent fill. */
  onAccent: string;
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
    background: '#F7F9FC',
    surface: '#FFFFFF',
    border: '#E2E8F0',
    textPrimary: '#0F172A',
    textSecondary: '#64748B',
    primary: '#4F46E5',
    primaryDark: '#3730A3',
    primaryLight: '#EEF2FF',
    primarySoftText: '#3730A3',
    onPrimary: '#FFFFFF',
    accent: '#14B8A6',
    accentLight: '#CCFBF1',
    onAccent: '#0F172A',
    success: '#22C55E',
    warning: '#F59E0B',
    error: '#EF4444',
    focusRing: '#6366F1',
    skeleton: '#E8EDF5',
    texture: 'rgba(226,232,240,0.04)',
    glass: 'rgba(255,255,255,0.74)',
    dividerSoft: 'rgba(226,232,240,0.65)',
    cardHighlight: 'rgba(255,255,255,0.9)',
  },
  dark: {
    background: '#0B1020',
    surface: '#131A2E',
    border: '#243049',
    textPrimary: '#E7EDF7',
    textSecondary: '#93A2BC',
    primary: '#818CF8',
    primaryDark: '#6366F1',
    primaryLight: '#1E2745',
    primarySoftText: '#C7D2FE',
    onPrimary: '#0B1020',
    accent: '#2DD4BF',
    accentLight: '#10302C',
    onAccent: '#0B1020',
    success: '#4ADE80',
    warning: '#FBBF24',
    error: '#F59E0B',
    focusRing: '#A5B4FC',
    skeleton: '#1B2338',
    texture: 'rgba(36,48,73,0.06)',
    glass: 'rgba(19,26,46,0.72)',
    dividerSoft: 'rgba(36,48,73,0.8)',
    cardHighlight: 'rgba(231,237,247,0.08)',
  },
};

/** Two layers: one tight, one wide and faint. */
export const shadows: Record<ThemeMode, { card: string; lift: string }> = {
  light: {
    card:
      'inset 0 1px 0 rgba(255,255,255,0.9), 0 1px 2px rgba(15,23,42,0.05), 0 10px 30px -16px rgba(15,23,42,0.20)',
    lift:
      'inset 0 1px 0 rgba(255,255,255,0.9), 0 2px 4px rgba(15,23,42,0.06), 0 16px 36px -14px rgba(15,23,42,0.24)',
  },
  dark: {
    card:
      'inset 0 1px 0 rgba(231,237,247,0.08), 0 1px 2px rgba(0,0,0,0.45), 0 12px 32px -16px rgba(0,0,0,0.65)',
    lift:
      'inset 0 1px 0 rgba(231,237,247,0.10), 0 2px 6px rgba(0,0,0,0.45), 0 18px 40px -14px rgba(0,0,0,0.70)',
  },
};

/** `#4F46E5` + 0.45 becomes `rgba(79,70,229,0.45)`. */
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
    border: 'var(--mp-border)',
    textPrimary: 'var(--mp-text-primary)',
    textSecondary: 'var(--mp-text-secondary)',
    primary: 'var(--mp-primary)',
    primaryDark: 'var(--mp-primary-dark)',
    primaryLight: 'var(--mp-primary-light)',
    primarySoftText: 'var(--mp-primary-soft-text)',
    onPrimary: 'var(--mp-on-primary)',
    accent: 'var(--mp-accent)',
    accentLight: 'var(--mp-accent-light)',
    onAccent: 'var(--mp-on-accent)',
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
  motion: {
    fast: '120ms',
    page: '180ms',
    easeOut: 'cubic-bezier(0.2, 0, 0, 1)',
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
      text: { primary: c.textPrimary, secondary: c.textSecondary },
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
      ...(dark
        ? {
            action: {
              disabled: c.textSecondary,
              disabledBackground: c.border,
              disabledOpacity: 0.7,
            },
          }
        : {}),
    },
    shape: { borderRadius: tokens.radii.control },
    typography: {
      fontFamily:
        'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      fontSize: 16,
      h1: { fontSize: 28, fontWeight: 700, lineHeight: 1.5 },
      h2: { fontSize: 20, fontWeight: 600, lineHeight: 1.5 },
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
            backgroundImage: DOTS,
            backgroundSize: tokens.texture.size,
            backgroundAttachment: 'fixed',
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
            boxShadow: 'none',
            transition: `background-color ${tokens.motion.fast} ease-out, color ${tokens.motion.fast} ease-out, border-color ${tokens.motion.fast} ease-out, box-shadow ${tokens.motion.fast} ease-out, transform ${tokens.motion.fast} ease-out`,
            '&:active:not(.Mui-disabled)': { transform: 'translateY(1px)' },
          },
          contained: {
            boxShadow: primaryShadow,
            '&:hover': { boxShadow: primaryShadow },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            transition: `background-color ${tokens.motion.fast} ease-out, color ${tokens.motion.fast} ease-out`,
          },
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
      MuiToggleButton: {
        styleOverrides: {
          root: {
            color: c.textPrimary,
            borderColor: c.border,
            transition: `background-color ${tokens.motion.fast} ease-out, color ${tokens.motion.fast} ease-out, border-color ${tokens.motion.fast} ease-out`,
            '&.Mui-selected': {
              backgroundColor: c.primaryLight,
              color: c.primarySoftText,
              '&:hover': { backgroundColor: c.primaryLight },
            },
          },
        },
      },
      MuiSwitch: {
        styleOverrides: {
          thumb: {
            transition: `left ${tokens.motion.fast} ease-out, transform ${tokens.motion.fast} ease-out, background-color ${tokens.motion.fast} ease-out`,
          },
          track: {
            transition: `background-color ${tokens.motion.fast} ease-out, opacity ${tokens.motion.fast} ease-out`,
          },
        },
      },
      MuiSlider: {
        styleOverrides: {
          rail: { backgroundColor: c.border, opacity: 1 },
          track: { border: 'none' },
          thumb: {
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
      MuiChip: {
        styleOverrides: {
          root: { borderRadius: tokens.radii.pill },
        },
      },
      MuiLink: {
        styleOverrides: {
          root: {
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
