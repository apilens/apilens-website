import "./glow-band.css";

/**
 * The footer's Siri glow, built the way Apple Intelligence's edge light is usually recreated on the
 * web: one gradient in Siri's colours, sliding slowly along the edge, drawn three times with growing blur (a
 * thin bright line on the edge, a soft glow over it, a wide bloom) and added together with
 * `plus-lighter`, so it reads as light rather than paint. Two blooms with deep, uneven wave tops
 * drift at different speeds, so the skyline keeps changing height. Decorative only.
 */
export function GlowBand() {
  return (
    <div aria-hidden="true" className="glow-band">
      <span className="glow-band__bloom glow-band__bloom--b">
        <i />
      </span>
      <span className="glow-band__bloom glow-band__bloom--a">
        <i />
      </span>
      <i className="glow-band__glow" />
      <i className="glow-band__line" />
    </div>
  );
}
