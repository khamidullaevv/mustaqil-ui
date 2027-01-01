"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
} from "react";

type Theme = "light" | "dark";

const STORAGE_KEY = "mustaqil-theme";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  mounted: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

// ---- External theme store (SSR-safe: no window access at module load) ----

let currentTheme: Theme = "light";
let initialized = false;
const listeners = new Set<() => void>();

function readTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    /* localStorage unavailable */
  }
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}

function applyThemeClass(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

function ensureInitialized() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  currentTheme = readTheme();
  applyThemeClass(currentTheme);
}

function subscribe(callback: () => void) {
  // Runs on the client after commit — safe to touch window/localStorage here.
  ensureInitialized();
  listeners.add(callback);

  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    currentTheme = readTheme();
    applyThemeClass(currentTheme);
    listeners.forEach((l) => l());
  };
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): Theme {
  return currentTheme;
}

function getServerSnapshot(): Theme {
  return "light";
}

// mounted: false on the server / during hydration, true immediately after.
function getMountedSnapshot(): boolean {
  return true;
}
function getServerMountedSnapshot(): boolean {
  return false;
}

function setTheme(next: Theme) {
  currentTheme = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* ignore */
  }
  applyThemeClass(next);
  listeners.forEach((l) => l());
}

export function ThemeProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const mounted = useSyncExternalStore(
    subscribe,
    getMountedSnapshot,
    getServerMountedSnapshot
  );

  const setThemeCallback = useCallback((next: Theme) => {
    setTheme(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(currentTheme === "light" ? "dark" : "light");
  }, []);

  const value: ThemeContextValue = {
    theme,
    setTheme: setThemeCallback,
    toggleTheme,
    mounted,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
