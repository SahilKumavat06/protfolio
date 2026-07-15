import { useEffect, useState } from 'react';

/** Manages dark mode state, persists choice, and respects system preference on first load. */
export function useDarkMode() {
  const [isDark, setIsDark] = useState(() => {
    const stored = window.localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    window.localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return [isDark, setIsDark];
}
