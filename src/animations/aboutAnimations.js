import gsap from 'gsap';
import { initSharedScrollAnimations, prefersReducedMotion, registerGSAP } from './sharedAnimations';

/**
 * About-page responsive GSAP choreography (scoped inside `gsap.context(..., pageRef)`).
 * Pairs panoramic image zoom-settle, scrubbed 2018 vertical timeline rail, opposing Vision/Mission
 * panel gates, interactive strengths reveal, organogram hierarchy cascade, and SVG arcs.
 */
export function runAboutAnimations(rootEl) {
  registerGSAP();
  initSharedScrollAnimations(rootEl);

  if (!rootEl || prefersReducedMotion()) return;

  const mm = gsap.matchMedia();
  const panorama = rootEl.querySelector('#about-panorama');
  const panoramaImg = panorama?.querySelector('img');
  const storyYear = rootEl.querySelector('.story-year-display');
  const storyTimeline = rootEl.querySelector('#story-timeline');
  const railFill = rootEl.querySelector('#story-rail-fill');
  const mvGrid = rootEl.querySelector('.mv-split-grid');
  const mvNavy = rootEl.querySelector('.mv-panel-navy');
  const mvTeal = rootEl.querySelector('.mv-panel-teal');

  mm.add('(min-width: 961px)', () => {
    if (panorama) {
      gsap.from(panorama, {
        clipPath: 'inset(100% 0% 0% 0%)',
        scale: 0.96,
        duration: 1.05,
        ease: 'power4.out',
        delay: 0.24,
        clearProps: 'clipPath,transform',
      });
    }

    if (panoramaImg) {
      gsap.from(panoramaImg, {
        scale: 1.15,
        duration: 1.35,
        ease: 'power3.out',
        delay: 0.24,
        clearProps: 'transform',
      });
    }

    if (storyYear && storyTimeline) {
      gsap.to(storyYear, {
        y: -26,
        ease: 'none',
        scrollTrigger: {
          trigger: storyTimeline,
          start: 'top 80%',
          end: 'bottom 60%',
          scrub: 0.9,
        },
      });
    }

    if (mvGrid && mvNavy && mvTeal) {
      gsap.from(mvNavy, {
        x: -36,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: mvGrid, start: 'top 86%', once: true },
      });

      gsap.from(mvTeal, {
        x: 36,
        opacity: 0,
        duration: 0.85,
        delay: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: mvGrid, start: 'top 86%', once: true },
      });
    }

    const strengthRows = rootEl.querySelectorAll('.strength-row');
    if (strengthRows.length) {
      gsap.from(strengthRows, {
        x: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.045,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: rootEl.querySelector('#strength-list'),
          start: 'top 86%',
          once: true,
        },
      });
    }

    const closingRows = rootEl.querySelectorAll('.closing-link-row');
    if (closingRows.length) {
      gsap.from(closingRows, {
        x: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: rootEl.querySelector('.closing-links'),
          start: 'top 88%',
          once: true,
        },
      });
    }
  });

  mm.add('(max-width: 960px)', () => {
    if (panorama) {
      gsap.from(panorama, {
        opacity: 0,
        y: 14,
        duration: 0.55,
        ease: 'power2.out',
        delay: 0.14,
        clearProps: 'transform,opacity',
      });
    }

    if (mvGrid && mvNavy && mvTeal) {
      gsap.from([mvNavy, mvTeal], {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: mvGrid, start: 'top 90%', once: true },
      });
    }

    const strengthRows = rootEl.querySelectorAll('.strength-row');
    if (strengthRows.length) {
      gsap.from(strengthRows, {
        y: 12,
        opacity: 0,
        duration: 0.45,
        stagger: 0.035,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: rootEl.querySelector('#strength-list'),
          start: 'top 90%',
          once: true,
        },
      });
    }

    const closingRows = rootEl.querySelectorAll('.closing-link-row');
    if (closingRows.length) {
      gsap.from(closingRows, {
        y: 14,
        opacity: 0,
        duration: 0.48,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: rootEl.querySelector('.closing-links'),
          start: 'top 90%',
          once: true,
        },
      });
    }
  });

  // SHARED: Timeline rail scrub, motto arcs, verified strip & organogram cascade
  if (railFill && storyTimeline) {
    gsap.to(railFill, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: storyTimeline,
        start: 'top 74%',
        end: 'bottom 70%',
        scrub: 0.6,
      },
    });
  }

  const verifiedStats = rootEl.querySelectorAll('.verified-stat-item');
  if (verifiedStats.length) {
    gsap.from(verifiedStats, {
      y: 16,
      scale: 0.94,
      opacity: 0,
      duration: 0.58,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: rootEl.querySelector('.verified-strip'),
        start: 'top 88%',
        once: true,
      },
    });
  }

  const orgNodes = rootEl.querySelectorAll('.org-node-card');
  if (orgNodes.length) {
    gsap.from(orgNodes, {
      y: 18,
      opacity: 0,
      duration: 0.6,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: rootEl.querySelector('.org-tree-shell'),
        start: 'top 86%',
        once: true,
      },
    });
  }

  rootEl.querySelectorAll('.motto-arc-draw').forEach((path, idx) => {
    if (typeof path.getTotalLength !== 'function') return;
    const len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1.5,
      delay: idx * 0.12,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: path.closest('.motto-stage') || path,
        start: 'top 80%',
        once: true,
      },
    });
  });
}
