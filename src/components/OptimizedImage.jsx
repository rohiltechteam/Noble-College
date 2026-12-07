/**
 * Responsive <picture> image helper delivering AVIF + WebP with JPEG fallback,
 * explicit dimensions to prevent CLS, and priority loading for above-the-fold heroes.
 */
export default function OptimizedImage({
  name,
  alt,
  className = '',
  width,
  height,
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
}) {
  const avif800 = `/assets/images/${name}-800.avif`;
  const avifFull = `/assets/images/${name}.avif`;
  const webp800 = `/assets/images/${name}-800.webp`;
  const webpFull = `/assets/images/${name}.webp`;
  const jpgFallback = `/assets/images/${name}.jpg`;

  return (
    <picture style={{ display: 'contents' }}>
      <source
        type="image/avif"
        srcSet={`${avif800} 800w, ${avifFull} 1408w`}
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet={`${webp800} 800w, ${webpFull} 1408w`}
        sizes={sizes}
      />
      <img
        src={jpgFallback}
        alt={alt}
        className={className}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : undefined}
      />
    </picture>
  );
}
