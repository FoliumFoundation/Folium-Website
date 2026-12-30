'use client';

import { useSyncExternalStore } from 'react';

type ThemeMode = 'dark' | 'light';

const THEME_EVENT = 'folium-theme-change';

function subscribe(callback: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getClientSnapshot(): ThemeMode {
  if (typeof document === 'undefined') {
    return 'dark';
  }
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function getServerSnapshot(): ThemeMode {
  return 'dark';
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  const handleToggle = () => {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem('folium-theme', next);
    } catch {
      // Ignore storage failures in restricted browsing contexts.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <button
      type="button"
      id="theme-toggle"
      onClick={handleToggle}
      className="btn-secondary"
      aria-label="Toggle Dark and Light Theme"
      aria-pressed={theme === 'light'}
    >
      {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
}
