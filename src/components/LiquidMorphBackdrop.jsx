/**
 * Organic liquid blob morphing ambient layer using GPU border-radius keyframes
 * in Maroon (#850018 / #56000F) & White. Pauses seamlessly under `prefers-reduced-motion`.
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
