/**
 * Crisp 3D-projected geodesic wireframe sphere SVG (zero external WebGL bundle weight).
 * Combines meridian & parallel ellipses for orbital institutional graphics.
 */
export default function WireframeOrbit({
  size = 176,
  className = '',
  accent = 'currentColor',
}) {
  return (
    <div
      className={`wireframe-orbit-wrap ${className}`.trim()}
      style={{ width: size, height: size, color: accent }}
      aria-hidden="true"
    >
      <svg className="wireframe-orbit-svg scroll-rotate" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
        <ellipse cx="100" cy="100" rx="88" ry="30" stroke="currentColor" strokeWidth="1" opacity="0.45" />
        <ellipse cx="100" cy="100" rx="88" ry="58" stroke="currentColor" strokeWidth="0.9" opacity="0.35" strokeDasharray="4 4" />
        <ellipse cx="100" cy="100" rx="34" ry="88" stroke="currentColor" strokeWidth="1.1" opacity="0.55" />
        <ellipse cx="100" cy="100" rx="64" ry="88" stroke="currentColor" strokeWidth="0.95" opacity="0.38" />
        <line x1="12" y1="100" x2="188" y2="100" stroke="currentColor" strokeWidth="1" opacity="0.35" />
        <line x1="100" y1="12" x2="100" y2="188" stroke="currentColor" strokeWidth="1" opacity="0.35" />
        <circle cx="100" cy="12" r="3.5" fill="currentColor" />
        <circle cx="188" cy="100" r="3.5" fill="currentColor" />
      </svg>
    </div>
  );
}
