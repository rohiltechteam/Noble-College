import gsap from 'gsap';
import { prefersReducedMotion, registerGSAP } from './sharedAnimations';

/**
 * Scenic Two-Band Footer GSAP choreography scoped inside `gsap.context(..., footerRef)`:
 * - Gentle multi-layer parallax scrub across mountain ridges, campus tower & treeline
 * - Staggered column headings + left-to-right thin underline draw + staggered links
 * - Circular SVG ring stroke drawing on center communication icons
 * - Right contact block entrance
 * - Bottom bar horizontal divider draw, brand shield stroke draw, and legal link cascade
 */
export function runFooterAnimations(rootEl) {
  registerGSAP();
  if (!rootEl || prefersReducedMotion()) return;

  const mm = gsap.matchMedia();
  const scenicBand = rootEl.querySelector('.footer-scenic-band');
  const scenicSvg = rootEl.querySelector('.footer-scenic-svg');
  const farLayer = rootEl.querySelector('.footer-layer-far');
  const midLayer = rootEl.querySelector('.footer-layer-mid');
  const landmarkLayer = rootEl.querySelector('.footer-layer-landmark');
  const treesLayer = rootEl.querySelector('.footer-layer-trees');

  const colLines = rootEl.querySelectorAll('.footer-col-line');
  const colTitles = rootEl.querySelectorAll('.footer-col-title');
  const linkItems = rootEl.querySelectorAll('.footer-link-item');
  const circleRings = rootEl.querySelectorAll('.footer-circle-ring');
  const circleBtns = rootEl.querySelectorAll('.footer-circle-btn');
  const contactBrand = rootEl.querySelector('.footer-contact-brand');
  const contactRows = rootEl.querySelectorAll('.footer-contact-row');

  const bottomDivider = rootEl.querySelector('.footer-bottom-divider');
  const sealStrokes = rootEl.querySelectorAll('.footer-seal-stroke');
  const legalLinks = rootEl.querySelectorAll('.footer-legal-link');
  const mainRow = rootEl.querySelector('.footer-main-row');
  const bottomBar = rootEl.querySelector('.footer-bottom-bar');

  // Subtle scenic landscape reveal
  if (scenicSvg) {
    gsap.from(scenicSvg, {
      opacity: 0.72,
      y: 20,
      duration: 0.9,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: rootEl, start: 'top 92%', once: true },
    });
  }

  // Multi-layer depth parallax tied gently to scroll entry on desktop
  mm.add('(min-width: 961px)', () => {
    if (!scenicBand) return undefined;

    const parallaxCfg = [
      { el: farLayer, fromY: -28 },
      { el: midLayer, fromY: -18 },
      { el: landmarkLayer, fromY: -12 },
      { el: treesLayer, fromY: -6 },
    ];

    const tweens = parallaxCfg
      .filter((item) => item.el)
      .map((item) =>
        gsap.fromTo(
          item.el,
          { y: item.fromY },
          {
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: scenicBand,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 0.85,
            },
          }
        )
      );

    return () => {
      tweens.forEach((tw) => tw.kill());
    };
  });

  // Compact mobile parallax depth (lighter amplitude)
  mm.add('(max-width: 960px)', () => {
    if (farLayer && scenicBand) {
      const tw = gsap.fromTo(
        farLayer,
        { y: -12 },
        {
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: scenicBand,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.75,
          },
        }
      );
      return () => tw.kill();
    }
    return undefined;
  });

  // Left link groups: headings, thin horizontal underline drawing, staggered links
  if (mainRow) {
    if (colTitles.length) {
      gsap.from(colTitles, {
        y: 12,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: mainRow, start: 'top 90%', once: true },
      });
    }

    if (colLines.length) {
      gsap.fromTo(
        colLines,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.75,
          stagger: 0.1,
          delay: 0.08,
          ease: 'power3.out',
          transformOrigin: 'left center',
          clearProps: 'transform',
          scrollTrigger: { trigger: mainRow, start: 'top 90%', once: true },
        }
      );
    }

    if (linkItems.length) {
      gsap.from(linkItems, {
        y: 10,
        opacity: 0,
        duration: 0.45,
        stagger: 0.032,
        delay: 0.14,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: mainRow, start: 'top 90%', once: true },
      });
    }

    // Center circular SVG outline drawing
    circleRings.forEach((ring, idx) => {
      if (typeof ring.getTotalLength !== 'function') return;
      const len = ring.getTotalLength();
      gsap.set(ring, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(ring, {
        strokeDashoffset: 0,
        duration: 0.95,
        delay: 0.18 + idx * 0.11,
        ease: 'power2.out',
        scrollTrigger: { trigger: mainRow, start: 'top 90%', once: true },
      });
    });

    if (circleBtns.length) {
      gsap.from(circleBtns, {
        scale: 0.86,
        opacity: 0,
        duration: 0.52,
        stagger: 0.09,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: mainRow, start: 'top 90%', once: true },
      });
    }

    // Right contact information entrance
    if (contactBrand || contactRows.length) {
      gsap.from([contactBrand, ...contactRows].filter(Boolean), {
        y: 12,
        opacity: 0,
        duration: 0.48,
        stagger: 0.055,
        delay: 0.15,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: mainRow, start: 'top 90%', once: true },
      });
    }
  }

  // Bottom bar: horizontal divider draw, Noble crest stroke draw, staggered disclosure links
  if (bottomBar) {
    if (bottomDivider) {
      gsap.fromTo(
        bottomDivider,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.88,
          ease: 'power3.out',
          transformOrigin: 'left center',
          clearProps: 'transform',
          scrollTrigger: { trigger: bottomBar, start: 'top 96%', once: true },
        }
      );
    }

    sealStrokes.forEach((path, idx) => {
      if (typeof path.getTotalLength !== 'function') return;
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.05,
        delay: 0.08 + idx * 0.1,
        ease: 'power2.out',
        scrollTrigger: { trigger: bottomBar, start: 'top 96%', once: true },
      });
    });

    if (legalLinks.length) {
      gsap.from(legalLinks, {
        y: 8,
        opacity: 0,
        duration: 0.42,
        stagger: 0.05,
        delay: 0.16,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: bottomBar, start: 'top 96%', once: true },
      });
    }
  }
}
