/**
 * Organic liquid blob morphing ambient layer using GPU border-radius keyframes
 * strictly in Navy (#0B1D46) & Dark Teal (#075B60 / #7ED4D8). Pauses seamlessly
 * under `prefers-reduced-motion`.
 */
export default function LiquidMorphBackdrop({
  variant = 'hero-teal',
  className = '',
}) {
  return (
    <div className={`liquid-morph-layer liquid-morph--${variant} ${className}`.trim()} aria-hidden="true">
      <span className="liquid-blob liquid-blob-a" />
      <span className="liquid-blob liquid-blob-b" />
    </div>
  );
}
