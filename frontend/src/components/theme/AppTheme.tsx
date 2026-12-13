import type { ReactNode } from 'react';
import { CssBaseline, ThemeProvider } from '@mui/material';

import { createAppTheme } from '../../theme';

/** One theme for the whole app. There is no light mode. */
const theme = createAppTheme('dark');

/**
 * Mark the page dark and drop any old light/dark choice, before the first
 * paint. This runs once on boot.
 */
export function applyStoredTheme(): void {
  try {
    window.localStorage.removeItem('mp.theme');
  } catch {
    // Storage can be blocked. Nothing else to do.
  }
  const root = document.documentElement;
  root.dataset.theme = 'dark';
  root.style.colorScheme = 'dark';
}

export function AppTheme({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
