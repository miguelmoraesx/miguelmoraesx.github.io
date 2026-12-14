/** Static decoration: no client bundle, observers, or continuous animation. */
export function PortfolioMotion() {
  return <div className="motion-composition">
    <svg className="signal-map" viewBox="0 0 280 160" fill="none" aria-hidden="true">
      <path className="signal-grid" d="M0 40H280M0 80H280M0 120H280M60 0V160M140 0V160M220 0V160" />
      <g className="signal-orbit"><ellipse cx="140" cy="80" rx="98" ry="48" /><circle cx="238" cy="80" r="3" /></g>
      <g className="signal-orbit signal-orbit-secondary"><ellipse cx="140" cy="80" rx="65" ry="65" /><circle cx="140" cy="15" r="3" /></g>
      <path className="signal-cross" d="M130 80H150M140 70V90" />
      <circle className="signal-core" cx="140" cy="80" r="21" />
    </svg>
  </div>;
}
