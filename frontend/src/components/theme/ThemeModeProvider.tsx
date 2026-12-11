import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { CssBaseline, ThemeProvider } from '@mui/material';

import { createAppTheme } from '../../theme';
import type { ThemeMode } from '../../theme';

/** Where the choice is kept. */
export const THEME_KEY = 'mp.theme';

function systemMode(): ThemeMode {
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function storedMode(): ThemeMode | null {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Storage can be blocked. Fall through to the system setting.
  }
  return null;
}

/**
 * Set the mode on the page before the first paint, so a dark
 * screen never flashes a light frame.
 */
export function applyStoredTheme(): void {
  const mode = storedMode() ?? systemMode();
  const root = document.documentElement;
  root.dataset.theme = mode;
  root.style.colorScheme = mode;
}

export type ThemeModeValue = {
  mode: ThemeMode;
  setMode: (next: ThemeMode) => void;
  toggle: () => void;
};

const ThemeModeContext = createContext<ThemeModeValue | null>(null);

export function ThemeModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(() => storedMode() ?? systemMode());
  const [chosen, setChosen] = useState<boolean>(() => storedMode() !== null);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = mode;
    root.style.colorScheme = mode;
  }, [mode]);

  // Follow the operating system until the user picks a mode.
  useEffect(() => {
    if (chosen) return;
    let query: MediaQueryList;
    try {
      query = window.matchMedia('(prefers-color-scheme: dark)');
    } catch {
      return;
    }
    const onChange = () => setModeState(query.matches ? 'dark' : 'light');
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, [chosen]);

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next);
    setChosen(true);
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // The choice still applies for this visit.
    }
  }, []);

  const toggle = useCallback(() => {
    setMode(mode === 'dark' ? 'light' : 'dark');
  }, [mode, setMode]);

  const theme = useMemo(() => createAppTheme(mode), [mode]);
  const value = useMemo<ThemeModeValue>(
    () => ({ mode, setMode, toggle }),
    [mode, setMode, toggle],
  );

  return (
    <ThemeModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
}

export function useThemeMode(): ThemeModeValue {
  const value = useContext(ThemeModeContext);
  if (!value) {
    throw new Error('useThemeMode needs a ThemeModeProvider above it.');
  }
  return value;
}
