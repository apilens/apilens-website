import "./page-rails.css";

/** The page's two vertical rails. Render once as a direct child of `<main>`; they run its full height. */
export function PageRails() {
  return <div aria-hidden="true" className="page-rails" />;
}
