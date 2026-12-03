import { useCallback, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { REDUCED } from "./motion";

const KEY = "hotel-theme";
const COLORS = { light: "#f3f4ef", dark: "#151812" };
const listeners = new Set();

const read = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
const subscribe = (cb) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

function apply(theme) {
  const root = document.documentElement;
  if (theme === "dark") root.dataset.theme = "dark";
  else delete root.dataset.theme;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Private mode or blocked storage: the choice just won't persist.
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", COLORS[theme]);
  listeners.forEach((l) => l());
}

/** Light by default; the visitor's choice is remembered. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read, () => "light");

  // `origin` is the toggle button, so the new theme grows outward from it.
  const toggle = useCallback((origin) => {
    const next = read() === "dark" ? "light" : "dark";
    if (!document.startViewTransition || window.matchMedia(REDUCED).matches) {
      apply(next);
      return;
    }
    const rect = origin?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 40;
    const y = rect ? rect.top + rect.height / 2 : 40;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(() => flushSync(() => apply(next)));
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 750, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  }, []);

  return { theme, toggle };
}

/** Re-apply the visitor's saved theme before the first render. */
export function restoreTheme() {
  try {
    if (localStorage.getItem(KEY) === "dark") document.documentElement.dataset.theme = "dark";
  } catch {
    // Storage blocked: light theme.
  }
}
