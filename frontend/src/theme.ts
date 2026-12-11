import { createTheme } from '@mui/material/styles';

/**
 * Raw design tokens.
 * Pages can import these when they need a literal colour, radius or shadow.
 */
export const tokens = {
  colors: {
    background: '#F7F9FC',
    surface: '#FFFFFF',
    border: '#E2E8F0',
    textPrimary: '#0F172A',
    textSecondary: '#64748B',
    primary: '#4F46E5',
    primaryDark: '#3730A3',
    primaryLight: '#EEF2FF',
    accent: '#14B8A6',
    accentLight: '#CCFBF1',
    success: '#22C55E',
    warning: '#F59E0B',
    error: '#EF4444',
    focusRing: '#6366F1',
  },
  radii: {
    card: 12,
    control: 8,
    pill: 999,
  },
  shadows: {
    card: '0 1px 2px rgba(15,23,42,0.06)',
  },
} as const;

const colors = tokens.colors;

export const theme = createTheme({
  palette: {
    mode: 'light',
    background: { default: colors.background, paper: colors.surface },
    divider: colors.border,
    text: { primary: colors.textPrimary, secondary: colors.textSecondary },
    primary: {
      main: colors.primary,
      dark: colors.primaryDark,
      light: colors.primaryLight,
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: colors.accent,
      light: colors.accentLight,
      contrastText: '#0F172A',
    },
    success: { main: colors.success },
    warning: { main: colors.warning },
    error: { main: colors.error },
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
        body: { backgroundColor: colors.background, lineHeight: 1.5 },
      },
    },
    MuiPaper: {
      styleOverrides: { root: { backgroundImage: 'none' } },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: tokens.radii.card,
          border: `1px solid ${colors.border}`,
          boxShadow: tokens.shadows.card,
          backgroundImage: 'none',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: tokens.radii.control, boxShadow: 'none' },
      },
    },
    MuiButtonBase: {
      styleOverrides: {
        root: {
          '&:focus-visible': {
            outline: `2px solid ${colors.focusRing}`,
            outlineOffset: 2,
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: tokens.radii.control,
          '& fieldset': { borderColor: colors.border },
          '&.Mui-focused fieldset': {
            borderColor: colors.primary,
            borderWidth: 2,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: tokens.radii.pill },
      },
    },
  },
});

export default theme;
