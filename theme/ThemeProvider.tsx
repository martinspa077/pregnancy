import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { kvStore } from '@/lib/kvStore';

import { getPalette, type PaletteName, type ThemeColors } from './tokens';

type ThemeState = {
  palette: PaletteName;
  dark: boolean;
};

type ThemeContextValue = ThemeState & {
  colors: ThemeColors;
  setPalette: (p: PaletteName) => void;
  setDark: (d: boolean) => void;
  toggleDark: () => void;
};

const STORAGE_KEY = 'luna.theme.v1';
const DEFAULTS: ThemeState = { palette: 'blush', dark: false };

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ThemeState>(DEFAULTS);

  useEffect(() => {
    kvStore.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!raw) return;
        try {
          const parsed = JSON.parse(raw) as Partial<ThemeState>;
          setState((prev) => ({ ...prev, ...parsed }));
        } catch {
          // ignore corrupt storage
        }
      })
      .catch(() => {});
  }, []);

  const persist = useCallback((next: ThemeState) => {
    setState(next);
    kvStore.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
  }, []);

  const value = useMemo<ThemeContextValue>(() => {
    const colors = getPalette(state.palette, state.dark);
    return {
      ...state,
      colors,
      setPalette: (palette: PaletteName) => persist({ ...state, palette }),
      setDark: (dark: boolean) => persist({ ...state, dark }),
      toggleDark: () => persist({ ...state, dark: !state.dark }),
    };
  }, [state, persist]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
