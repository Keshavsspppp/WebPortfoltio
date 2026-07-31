'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from 'react';

export type Theme = 'dark' | 'light';

export const THEME_KEY = 'kd-theme';

/**
 * The <html data-theme> attribute is the single source of truth — it is set by
 * the boot script before first paint, so React reads it instead of owning it.
 */
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function getServerSnapshot(): Theme {
  return 'dark';
}

function applyTheme(next: Theme) {
  document.documentElement.dataset.theme = next;
  try {
    window.localStorage.setItem(THEME_KEY, next);
  } catch {
    /* storage blocked — the theme just won't persist */
  }
  listeners.forEach(l => l());
}

type ThemeCtx = {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggle: () => void;
};

const Ctx = createContext<ThemeCtx>({ theme: 'dark', setTheme: () => {}, toggle: () => {} });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Transitions stay off from first paint until this runs, so neither the
  // stored theme nor the switch flipping to its hydrated state can animate.
  useEffect(() => {
    document.documentElement.classList.remove('theme-booting');
  }, []);

  const setTheme = useCallback((next: Theme) => applyTheme(next), []);
  const toggle = useCallback(() => applyTheme(theme === 'dark' ? 'light' : 'dark'), [theme]);

  const value = useMemo(() => ({ theme, setTheme, toggle }), [theme, setTheme, toggle]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useTheme() {
  return useContext(Ctx);
}

/**
 * Runs before paint so there is no light-mode flash on reload. `theme-booting`
 * kills every transition until ThemeProvider's mount effect removes it, which
 * is the window where the stored theme and the switch's hydrated state land.
 */
export const themeBootScript = `
(function(){
  var el = document.documentElement;
  el.classList.add('theme-booting');
  try {
    var stored = localStorage.getItem('${THEME_KEY}');
    el.dataset.theme = stored === 'light' || stored === 'dark'
      ? stored
      : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  } catch (e) {
    el.dataset.theme = 'dark';
  }
})();
`;
