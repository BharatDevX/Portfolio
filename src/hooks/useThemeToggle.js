import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "portfolio-theme";
const STYLE_ID    = "theme-transition-style";

/* Inject / update the view-transition CSS */
function setTransitionCSS(css) {
  let el = document.getElementById(STYLE_ID);
  if (!el) {
    el = document.createElement("style");
    el.id = STYLE_ID;
    document.head.appendChild(el);
  }
  el.textContent = css;
}

/* Circle-expand from top-right (where the button lives) */
function circleCSS(dark) {
  return `
    ::view-transition-group(root) {
      animation-duration: 0.7s;
      animation-timing-function: cubic-bezier(0.76, 0, 0.24, 1);
    }
    ::view-transition-new(root) {
      animation-name: vt-circle-reveal;
    }
    ::view-transition-old(root) {
      animation: none;
      z-index: -1;
    }
    @keyframes vt-circle-reveal {
      from { clip-path: circle(0% at 92% 36px); }
      to   { clip-path: circle(150% at 92% 36px); }
    }
  `;
}

export default function useThemeToggle() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  /* Apply theme to <html> */
  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.setAttribute("data-theme", "dark");
      html.classList.add("dark");
    } else {
      html.setAttribute("data-theme", "light");
      html.classList.remove("dark");
    }
    localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
  }, [isDark]);

  const toggle = useCallback(() => {
    const next = !isDark;
    setTransitionCSS(circleCSS(next));

    if (!document.startViewTransition) {
      setIsDark(next);
      return;
    }
    document.startViewTransition(() => setIsDark(next));
  }, [isDark]);

  return { isDark, toggle };
}