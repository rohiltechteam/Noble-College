import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import OptimizedImage from './OptimizedImage';
import SplitText from './SplitText';
import MorphingKicker from './MorphingKicker';

/**
 * Reusable Cinematic Full-Bleed Image Hero with multi-layer scrim, diagonal architectural
 * shutter, parallax campus backdrop, optional foreground inset frame, and kinetic SplitText.
 */
export default function PageHero({
  titleId,
  breadcrumbs = [],
  eyebrow,
  morphPhrases = [],
  headlineSegments = [],
  headlineMode = 'chars',
  lead,
  tone = 'navy',
  bgImage,
  focalPoint = 'center center',
  insetImage = null,
  ambientNode = null,
  rightMetaSlot = null,
  children = null,
}) {
  return (
    <section
      className={`page-hero c-hero band-${tone}`}
      aria-labelledby={titleId}
    >
      {/* Background Verified Campus Image Layer + Parallax & Zoom Settle */}
      {bgImage && (
        <div
          className="c-hero-bg-wrap"
          style={{ '--hero-focal': focalPoint }}
          aria-hidden="true"
        >
          <OptimizedImage
            name={bgImage.name}
            alt=""
            className="c-hero-bg-img parallax-slow"
            width={bgImage.width}
            height={bgImage.height}
            sizes="100vw"
            priority
          />
          <div className={`c-hero-scrim c-hero-scrim--${tone}`} />
          <div className="c-hero-shutter" />
        </div>
      )}

      {/* Atmospheric Depth Layer (Particles / Liquid Morph / Wireframe) */}
      <div className="page-hero-geo" aria-hidden="true">
        {ambientNode}
      </div>

      <div className="container">
        {breadcrumbs.length > 0 && (
          <div className="breadcrumb hero-fade">
            {breadcrumbs.map((crumb, idx) => (
              <Fragment key={crumb.label}>
                {idx > 0 && <span>/</span>}
                {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : <span>{crumb.label}</span>}
              </Fragment>
            ))}
          </div>
        )}

        <div className="c-hero-grid">
          <div>
            <div className="eyebrow hero-fade">
              <span className="eyebrow-bar" aria-hidden="true" />
              {morphPhrases.length > 0 ? (
                <MorphingKicker phrases={morphPhrases} />
              ) : (
                <span>{eyebrow}</span>
              )}
            </div>

            <h1 id={titleId} className="hero-headline c-hero-headline" data-hero-split>
              <SplitText mode={headlineMode} segments={headlineSegments} />
            </h1>

            {lead && (
              <p className="lead-copy hero-fade c-hero-lead">
                {lead}
              </p>
            )}

            {children}
          </div>

          {(insetImage || rightMetaSlot) && (
            <div className="c-hero-side">
              {insetImage && (
                <div className="c-hero-inset parallax-fast">
                  <OptimizedImage
                    name={insetImage.name}
                    alt={insetImage.alt}
                    width={insetImage.width}
                    height={insetImage.height}
                    sizes="(max-width: 960px) 100vw, 34vw"
                    priority
                  />
                  {insetImage.caption && (
                    <span className="c-hero-inset-pill">{insetImage.caption}</span>
                  )}
                </div>
              )}
              {rightMetaSlot}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
