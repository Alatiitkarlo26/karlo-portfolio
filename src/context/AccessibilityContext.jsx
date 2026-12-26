import { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_COLOR_KEY = 'karlo-color-scheme';
const STORAGE_A11Y_KEY = 'karlo-a11y-prefs';

const DEFAULT_A11Y = {
  fontScale: 'md', // 'sm' | 'md' | 'lg' | 'xl'
  reducedMotion: 'system', // 'system' | 'reduce' | 'no-preference'
  highContrast: false,
  readableFont: false,
};

const AccessibilityContext = createContext(null);

function getInitialColorScheme() {
  try {
    const saved = localStorage.getItem(STORAGE_COLOR_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    if (saved === 'system') return 'system';
  } catch {
    /* ignore storage errors */
  }
  return 'dark';
}

function getInitialA11y() {
  try {
    const raw = localStorage.getItem(STORAGE_A11Y_KEY);
    if (raw) {
      return { ...DEFAULT_A11Y, ...JSON.parse(raw) };
    }
  } catch {
    /* ignore storage errors */
  }
  return DEFAULT_A11Y;
}

export function AccessibilityProvider({ children }) {
  const [colorScheme, setColorScheme] = useState(getInitialColorScheme);
  const [prefs, setPrefs] = useState(getInitialA11y);
  const [systemPrefersDark, setSystemPrefersDark] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => setSystemPrefersDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const contentValue =
      colorScheme === 'light'
        ? 'light'
        : colorScheme === 'dark'
          ? 'dark'
          : 'light dark';

    if (meta) {
      meta.setAttribute('content', contentValue);
    }

    try {
      if (colorScheme === 'system') {
        localStorage.setItem(STORAGE_COLOR_KEY, 'system');
      } else {
        localStorage.setItem(STORAGE_COLOR_KEY, colorScheme);
      }
    } catch {
      /* ignore */
    }
  }, [colorScheme]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.fontScale = prefs.fontScale;
    root.dataset.reducedMotion = prefs.reducedMotion;
    if (prefs.highContrast) {
      root.dataset.highContrast = 'true';
    } else {
      delete root.dataset.highContrast;
    }
    if (prefs.readableFont) {
      root.dataset.readableFont = 'true';
    } else {
      delete root.dataset.readableFont;
    }

    try {
      localStorage.setItem(STORAGE_A11Y_KEY, JSON.stringify(prefs));
    } catch {
      /* ignore */
    }
  }, [prefs]);

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === STORAGE_COLOR_KEY) {
        setColorScheme(getInitialColorScheme());
      } else if (event.key === STORAGE_A11Y_KEY) {
        setPrefs(getInitialA11y());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const resolvedTheme =
    colorScheme === 'system'
      ? systemPrefersDark
        ? 'dark'
        : 'light'
      : colorScheme;

  const updatePref = (key, value) => {
    setPrefs((prev) => ({ ...prev, [key]: value }));
  };

  const applyPrefs = (patch) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  };

  const resetAll = () => {
    setColorScheme('dark');
    setPrefs(DEFAULT_A11Y);
  };

  return (
    <AccessibilityContext.Provider
      value={{
        colorScheme,
        setColorScheme,
        resolvedTheme,
        systemPrefersDark,
        prefs,
        updatePref,
        applyPrefs,
        resetAll,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility must be used inside AccessibilityProvider');
  }
  return ctx;
}
