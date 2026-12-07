import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isRegistered = false;

export function registerGSAP() {
  if (!isRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    isRegistered = true;
  }
}

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Shared responsive GSAP choreography scoped inside `gsap.context(..., rootEl)`.
 * Triggers at well-calibrated viewport thresholds (`82%`) with crisp mask shutters,
 * tangible parallax travel, and adaptive mobile motion while honoring `prefers-reduced-motion`.
 */
export function initSharedScrollAnimations(rootEl) {
  registerGSAP();
  if (!rootEl || prefersReducedMotion()) return;

  const mm = gsap.matchMedia();

  // DESKTOP (>= 961px): Full editorial choreography + dramatic image shutters + scrubbed parallax
  mm.add('(min-width: 961px)', () => {
    rootEl.querySelectorAll('[data-hero-split]').forEach((headline) => {
      const units = headline.querySelectorAll('.split-unit');
      if (units.length) {
        gsap.from(units, {
          yPercent: 118,
          opacity: 0,
          duration: 0.92,
          stagger: 0.018,
          ease: 'power4.out',
          delay: 0.18,
          clearProps: 'transform,opacity',
        });
      }
      const underlines = headline.querySelectorAll('.split-em-underline');
      if (underlines.length) {
        gsap.from(underlines, {
          scaleX: 0,
          duration: 0.78,
          delay: 0.48,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      }
    });

    const heroFades = rootEl.querySelectorAll('.hero-fade');
    if (heroFades.length) {
      gsap.from(heroFades, {
        y: 30,
        opacity: 0,
        duration: 0.78,
        stagger: 0.09,
        ease: 'power3.out',
        delay: 0.28,
        clearProps: 'transform,opacity',
      });
    }

    rootEl.querySelectorAll('.geo-shape').forEach((shape, idx) => {
      gsap.from(shape, {
        scale: 0.8,
        opacity: 0,
        x: idx % 2 === 0 ? 44 : -34,
        duration: 0.95,
        delay: 0.22 + idx * 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    });

    rootEl.querySelectorAll('.c-hero-bg-img').forEach((bgImg) => {
      gsap.from(bgImg, {
        scale: 1.16,
        duration: 1.45,
        ease: 'power3.out',
        delay: 0.16,
        clearProps: 'transform',
      });
    });

    rootEl.querySelectorAll('.c-hero-shutter').forEach((shutter) => {
      gsap.from(shutter, {
        xPercent: 28,
        opacity: 0,
        duration: 1.05,
        ease: 'power4.out',
        delay: 0.2,
        clearProps: 'transform,opacity',
      });
    });

    rootEl.querySelectorAll('.c-hero-inset').forEach((inset) => {
      gsap.from(inset, {
        clipPath: 'inset(0% 100% 0% 0%)',
        y: 26,
        duration: 0.95,
        ease: 'power4.out',
        delay: 0.36,
        clearProps: 'clipPath,transform',
      });
    });

    rootEl.querySelectorAll('.geo-float-loop').forEach((el, idx) => {
      gsap.to(el, {
        y: idx % 2 === 0 ? -12 : 12,
        rotation: idx % 2 === 0 ? 5 : -5,
        duration: 3.8 + idx * 0.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });

    rootEl.querySelectorAll('[data-scroll-split]').forEach((heading) => {
      const units = heading.querySelectorAll('.split-unit');
      if (units.length) {
        gsap.from(units, {
          yPercent: 115,
          opacity: 0,
          duration: 0.85,
          stagger: 0.036,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: heading, start: 'top 83%', once: true },
        });
      }
      const underlines = heading.querySelectorAll('.split-em-underline');
      if (underlines.length) {
        gsap.from(underlines, {
          scaleX: 0,
          duration: 0.72,
          delay: 0.24,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: heading, start: 'top 83%', once: true },
        });
      }
    });

    rootEl.querySelectorAll('.reveal-up').forEach((el) => {
      gsap.from(el, {
        y: 40,
        opacity: 0,
        duration: 0.82,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 84%', once: true },
      });
    });

    rootEl.querySelectorAll('.stagger-cards').forEach((group) => {
      const items = group.querySelectorAll('.stagger-card');
      if (!items.length) return;
      gsap.from(items, {
        y: 44,
        scale: 0.94,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: group, start: 'top 82%', once: true },
      });
    });

    rootEl.querySelectorAll('.stagger-list').forEach((list) => {
      const rows = list.querySelectorAll('.stagger-row');
      if (!rows.length) return;
      gsap.from(rows, {
        x: -28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.075,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: list, start: 'top 83%', once: true },
      });
    });

    rootEl.querySelectorAll('.img-mask-reveal').forEach((frame) => {
      const img = frame.querySelector('img');
      gsap.from(frame, {
        clipPath: 'inset(100% 0% 0% 0%)',
        opacity: 0.25,
        duration: 1.05,
        ease: 'power4.out',
        clearProps: 'clipPath,opacity',
        scrollTrigger: { trigger: frame, start: 'top 82%', once: true },
      });
      if (img) {
        gsap.from(img, {
          scale: 1.14,
          duration: 1.25,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: frame, start: 'top 82%', once: true },
        });
      }
    });

    rootEl.querySelectorAll('.curtain-reveal').forEach((el) => {
      gsap.from(el, {
        clipPath: 'inset(0% 100% 0% 0%)',
        duration: 1.05,
        ease: 'power4.inOut',
        clearProps: 'clipPath',
        scrollTrigger: { trigger: el, start: 'top 82%', once: true },
      });
    });

    rootEl.querySelectorAll('.circular-reveal').forEach((el) => {
      gsap.from(el, {
        clipPath: 'circle(4% at 50% 50%)',
        opacity: 0.55,
        duration: 1.15,
        ease: 'power3.out',
        clearProps: 'clipPath,opacity',
        scrollTrigger: { trigger: el, start: 'top 82%', once: true },
      });
    });

    rootEl.querySelectorAll('.parallax-slow').forEach((el) => {
      gsap.to(el, {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    });

    rootEl.querySelectorAll('.parallax-fast').forEach((el) => {
      gsap.to(el, {
        y: -44,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.75,
        },
      });
    });

    rootEl.querySelectorAll('.geo-parallax').forEach((el) => {
      gsap.to(el, {
        y: -52,
        rotation: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: el.closest('section') || el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.9,
        },
      });
    });
  });

  // MOBILE & TABLET (<= 960px): Tangible touch-safe motion with adapted distances
  mm.add('(max-width: 960px)', () => {
    rootEl.querySelectorAll('[data-hero-split]').forEach((headline) => {
      const units = headline.querySelectorAll('.split-unit');
      if (units.length) {
        gsap.from(units, {
          yPercent: 80,
          opacity: 0,
          duration: 0.62,
          stagger: 0.012,
          ease: 'power3.out',
          delay: 0.16,
          clearProps: 'transform,opacity',
        });
      }
      const underlines = headline.querySelectorAll('.split-em-underline');
      if (underlines.length) {
        gsap.from(underlines, {
          scaleX: 0,
          duration: 0.52,
          delay: 0.34,
          ease: 'power2.out',
          clearProps: 'transform',
        });
      }
    });

    const heroFades = rootEl.querySelectorAll('.hero-fade');
    if (heroFades.length) {
      gsap.from(heroFades, {
        y: 18,
        opacity: 0,
        duration: 0.56,
        stagger: 0.06,
        ease: 'power2.out',
        delay: 0.24,
        clearProps: 'transform,opacity',
      });
    }

    rootEl.querySelectorAll('.c-hero-bg-img').forEach((bgImg) => {
      gsap.from(bgImg, {
        scale: 1.08,
        duration: 0.95,
        ease: 'power2.out',
        delay: 0.14,
        clearProps: 'transform',
      });
    });

    rootEl.querySelectorAll('.c-hero-inset').forEach((inset) => {
      gsap.from(inset, {
        y: 18,
        opacity: 0,
        duration: 0.62,
        ease: 'power2.out',
        delay: 0.28,
        clearProps: 'transform,opacity',
      });
    });

    rootEl.querySelectorAll('[data-scroll-split]').forEach((heading) => {
      const units = heading.querySelectorAll('.split-unit');
      if (units.length) {
        gsap.from(units, {
          yPercent: 82,
          opacity: 0,
          duration: 0.6,
          stagger: 0.024,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: heading, start: 'top 86%', once: true },
        });
      }
      const underlines = heading.querySelectorAll('.split-em-underline');
      if (underlines.length) {
        gsap.from(underlines, {
          scaleX: 0,
          duration: 0.5,
          delay: 0.18,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: heading, start: 'top 86%', once: true },
        });
      }
    });

    rootEl.querySelectorAll('.reveal-up').forEach((el) => {
      gsap.from(el, {
        y: 22,
        opacity: 0,
        duration: 0.54,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });

    rootEl.querySelectorAll('.stagger-cards').forEach((group) => {
      const items = group.querySelectorAll('.stagger-card');
      if (!items.length) return;
      gsap.from(items, {
        y: 24,
        scale: 0.96,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: group, start: 'top 86%', once: true },
      });
    });

    rootEl.querySelectorAll('.stagger-list').forEach((list) => {
      const rows = list.querySelectorAll('.stagger-row');
      if (!rows.length) return;
      gsap.from(rows, {
        x: -14,
        opacity: 0,
        duration: 0.48,
        stagger: 0.055,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: list, start: 'top 88%', once: true },
      });
    });

    rootEl.querySelectorAll('.img-mask-reveal, .curtain-reveal').forEach((frame) => {
      const img = frame.querySelector('img');
      gsap.from(frame, {
        clipPath: 'inset(45% 0% 0% 0%)',
        opacity: 0.15,
        y: 18,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'clipPath,transform,opacity',
        scrollTrigger: { trigger: frame, start: 'top 86%', once: true },
      });
      if (img) {
        gsap.from(img, {
          scale: 1.08,
          duration: 0.85,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: frame, start: 'top 86%', once: true },
        });
      }
    });

    rootEl.querySelectorAll('.circular-reveal').forEach((el) => {
      gsap.from(el, {
        clipPath: 'circle(24% at 50% 50%)',
        opacity: 0.65,
        duration: 0.8,
        ease: 'power2.out',
        clearProps: 'clipPath,opacity',
        scrollTrigger: { trigger: el, start: 'top 86%', once: true },
      });
    });
  });

  // SHARED ACROSS ALL VIEWPORTS: Eyebrow rules, SVG strokes, counters, orbital rotation, marquee
  rootEl.querySelectorAll('.eyebrow-bar').forEach((bar) => {
    gsap.from(bar, {
      scaleX: 0,
      duration: 0.68,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: bar, start: 'top 88%', once: true },
    });
  });

  rootEl.querySelectorAll('.svg-draw').forEach((path) => {
    if (typeof path.getTotalLength !== 'function') return;
    const len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1.35,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: path.closest('section') || path,
        start: 'top 84%',
        once: true,
      },
    });
  });

  rootEl.querySelectorAll('.count-up').forEach((el) => {
    const targetVal = Number(el.dataset.target || el.textContent);
    if (Number.isNaN(targetVal) || targetVal <= 0) return;
    const counter = { val: 0 };
    gsap.to(counter, {
      val: targetVal,
      duration: 1.25,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      onUpdate: () => {
        el.textContent = String(Math.round(counter.val));
      },
    });
  });

  rootEl.querySelectorAll('.scroll-rotate').forEach((svg) => {
    gsap.to(svg, {
      rotation: 180,
      ease: 'none',
      scrollTrigger: {
        trigger: svg.closest('section') || svg,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.9,
      },
    });
  });

  rootEl.querySelectorAll('.editorial-marquee-track').forEach((track) => {
    gsap.to(track, {
      xPercent: -50,
      duration: 24,
      ease: 'none',
      repeat: -1,
    });
  });
}
