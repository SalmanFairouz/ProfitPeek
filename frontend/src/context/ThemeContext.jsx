import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

// Same key and rules as the inline script in index.html, which sets the theme before first paint.
const THEME_KEY = 'pp_theme_choice';
const DEVICE_DARK = '(prefers-color-scheme: dark)';

const ThemeContext = createContext(null);

/** The user's saved choice, or the device setting if they have never chosen. */
function resolveDark() {
  let saved = null;
  try {
    saved = localStorage.getItem(THEME_KEY);
  } catch {
    // Storage blocked: fall through to the device setting.
  }
  if (saved === 'dark' || saved === 'light') return saved === 'dark';
  return window.matchMedia(DEVICE_DARK).matches;
}

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(resolveDark);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', dark);
    root.style.colorScheme = dark ? 'dark' : 'light';
  }, [dark]);

  // Follow the device while no choice is saved, and follow choices made in other tabs.
  useEffect(() => {
    const sync = () => setDark(resolveDark());
    const device = window.matchMedia(DEVICE_DARK);
    device.addEventListener('change', sync);
    window.addEventListener('storage', sync);
    return () => {
      device.removeEventListener('change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  // Only an explicit toggle is saved, so just visiting never locks in a theme.
  const toggleTheme = useCallback(() => {
    const next = !dark;
    setDark(next);
    try {
      localStorage.setItem(THEME_KEY, next ? 'dark' : 'light');
    } catch {
      // Storage blocked: the choice still applies until the page is reloaded.
    }
  }, [dark]);

  const value = useMemo(() => ({ dark, toggleTheme }), [dark, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
  return ctx;
}
