/**
 * The site is dark only: layout.tsx renders html[data-theme="dark"]. Canvases that read colours
 * still listen for this event, so a future theme change only has to fire it.
 */
export const THEME_EVENT = "apilens:theme";
