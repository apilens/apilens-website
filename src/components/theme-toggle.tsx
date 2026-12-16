"use client";

/**
 * Light or dark. The page starts in the visitor's saved choice, or their system's when there is
 * none (THEME_SCRIPT runs before first paint, so there is no flash). Choosing here saves it and
 * tells canvases that read colours (the hero's character field) to repaint.
 */

const KEY = "apilens-theme";
export const THEME_EVENT = "apilens:theme";

/** Inline in <head>: set html[data-theme] before the page paints. */
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${KEY}");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}})()`;

export function ThemeToggle() {
  const flip = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* private mode: the choice lasts for this page only */
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  // both icons are drawn; theme.css shows the sun in dark mode and the moon in light
  return (
    <button type="button" className="theme-toggle" aria-label="Switch between light and dark mode" onClick={flip}>
      <svg viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <g className="theme-toggle__sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </g>
        <path className="theme-toggle__moon" d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>
    </button>
  );
}
