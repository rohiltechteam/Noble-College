import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initSharedScrollAnimations, prefersReducedMotion, registerGSAP } from './sharedAnimations';

/**
 * Homepage section-by-section GSAP & ScrollTrigger choreography
 * (scoped strictly inside `gsap.context(..., pageRef)`).
 * Each section implements a distinct motion signature:
 * - Section 2: Horizontal strip reveal, SVG icon stroke draw, vertical separator draw, 2018 count-up
 * - Section 3: Staggered 3D perspective card cascade + image clip-path reveal + sequential text
 * - Section 4: Animated horizontal SVG connector draw + image expansion reveal + card entrance
 * - Section 5: Split-screen vertical photo curtain + scrubbed parallax + word/line split + SVG check draw + CTA last
 * - Section 7: Image mask reveal + parallax + numbered badge scale + staggered achievement cards
 * - Section 8: Staggered news cards + badge scale + date slide
 * - Section 9: Background zoom + left-to-right overlay wipe + split heading + sequential CTA scale
 */
export function runHomeAnimations(rootEl) {
  registerGSAP();
  initSharedScrollAnimations(rootEl);

  if (!rootEl || prefersReducedMotion()) return undefined;

  // SECTION 2 — Institutional Highlights Strip (Individual Icon Choreography)
  const stripSection = rootEl.querySelector('.highlights-strip-section');
  const stripMask = rootEl.querySelector('.highlights-strip-mask');
  const stripItems = rootEl.querySelectorAll('.highlight-strip-item');
  const stripSeps = rootEl.querySelectorAll('.highlight-sep-line');
  const yearEl = rootEl.querySelector('.hi-year-count');
  const hoverCleanups = [];

  const prepStroke = (nodes) => {
    const list = Array.from(nodes || []);
    return list.map((shape) => {
      if (typeof shape.getTotalLength !== 'function') return { shape, len: 0 };
      const len = Math.max(shape.getTotalLength(), 1);
      gsap.set(shape, { strokeDasharray: len, strokeDashoffset: len });
      return { shape, len };
    });
  };

  const animateHighlightIcon = (tl, item, id, startTime) => {
    const iconBox = item.querySelector('.highlight-strip-icon');

    if (id === 'est') {
      const outlineEls = prepStroke(
        item.querySelectorAll('.hi-cal-outline, .hi-cal-pins, .hi-cal-divider')
      );
      const dateBg = item.querySelector('.hi-cal-date-bg');
      const dots = item.querySelector('.hi-cal-dots');
      const yearBadge = item.querySelector('.hi-year-badge');

      outlineEls.forEach(({ shape, len }, i) => {
        if (!len) return;
        tl.to(
          shape,
          {
            strokeDashoffset: 0,
            duration: 0.45,
            ease: 'power2.out',
            clearProps: 'strokeDasharray,strokeDashoffset',
          },
          startTime + i * 0.08
        );
      });

      if (dateBg) {
        tl.fromTo(
          dateBg,
          { scale: 0.65, opacity: 0, transformOrigin: '50% 50%' },
          { scale: 1, opacity: 1, duration: 0.42, ease: 'back.out(1.6)' },
          startTime + 0.24
        );
      }
      if (dots) {
        tl.fromTo(
          dots,
          { opacity: 0, scale: 0.85, transformOrigin: '50% 50%' },
          { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' },
          startTime + 0.3
        );
      }
      if (yearBadge) {
        tl.fromTo(
          yearBadge,
          {
            borderColor: 'rgba(243, 212, 138, 0)',
            backgroundColor: 'rgba(243, 212, 138, 0)',
            boxShadow: '0 0 0 rgba(243, 212, 138, 0)',
          },
          {
            borderColor: 'rgba(243, 212, 138, 0.52)',
            backgroundColor: 'rgba(243, 212, 138, 0.14)',
            boxShadow: '0 0 12px rgba(243, 212, 138, 0.22)',
            duration: 0.55,
            ease: 'power2.out',
          },
          startTime + 0.52
        );
      }
      return;
    }

    if (id === 'coed') {
      const primary = item.querySelector('.hi-user-primary');
      const secondary = item.querySelector('.hi-user-secondary');
      const ring = item.querySelector('.hi-users-ring');
      const primaryPaths = prepStroke(primary?.querySelectorAll('.hi-draw'));
      const secondaryPaths = prepStroke(secondary?.querySelectorAll('.hi-draw'));

      if (primary) {
        tl.from(
          primary,
          { x: -3, opacity: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity' },
          startTime
        );
      }
      primaryPaths.forEach(({ shape, len }) => {
        if (len) {
          tl.to(
            shape,
            {
              strokeDashoffset: 0,
              duration: 0.48,
              ease: 'power2.out',
              clearProps: 'strokeDasharray,strokeDashoffset',
            },
            startTime + 0.04
          );
        }
      });

      if (secondary) {
        tl.from(
          secondary,
          { x: 3, opacity: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity' },
          startTime + 0.16
        );
      }
      secondaryPaths.forEach(({ shape, len }) => {
        if (len) {
          tl.to(
            shape,
            {
              strokeDashoffset: 0,
              duration: 0.46,
              ease: 'power2.out',
              clearProps: 'strokeDasharray,strokeDashoffset',
            },
            startTime + 0.2
          );
        }
      });

      if (ring) {
        tl.fromTo(
          ring,
          { scale: 0.55, opacity: 0.72 },
          { scale: 1.28, opacity: 0, duration: 0.8, ease: 'power2.out' },
          startTime + 0.18
        );
      }
      return;
    }

    if (id === 'streams') {
      const bookGroup = item.querySelector('.hi-book-group');
      const bookPaths = prepStroke(
        item.querySelectorAll('.hi-book-spine, .hi-book-left, .hi-book-right')
      );
      const pageLines = prepStroke(item.querySelectorAll('.hi-book-pages'));

      if (bookGroup) {
        tl.from(
          bookGroup,
          {
            scale: 0.82,
            rotation: -7,
            transformOrigin: '50% 80%',
            duration: 0.56,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          startTime
        );
      }
      bookPaths.forEach(({ shape, len }, i) => {
        if (len) {
          tl.to(
            shape,
            {
              strokeDashoffset: 0,
              duration: 0.52,
              ease: 'power2.out',
              clearProps: 'strokeDasharray,strokeDashoffset',
            },
            startTime + i * 0.06
          );
        }
      });
      pageLines.forEach(({ shape, len }) => {
        if (len) {
          tl.to(
            shape,
            {
              strokeDashoffset: 0,
              duration: 0.42,
              ease: 'power2.out',
              clearProps: 'strokeDasharray,strokeDashoffset',
            },
            startTime + 0.34
          );
        }
      });
      return;
    }

    if (id === 'mku') {
      const frame = prepStroke(item.querySelectorAll('.hi-landmark-base, .hi-landmark-roof'));
      const pillars = prepStroke(item.querySelectorAll('.hi-landmark-pillar'));

      frame.forEach(({ shape, len }, i) => {
        if (len) {
          tl.to(
            shape,
            {
              strokeDashoffset: 0,
              duration: 0.42,
              ease: 'power2.out',
              clearProps: 'strokeDasharray,strokeDashoffset',
            },
            startTime + i * 0.08
          );
        }
      });

      pillars.forEach(({ shape, len }, i) => {
        if (!len) return;
        tl.to(
          shape,
          {
            strokeDashoffset: 0,
            stroke: '#F3D48A',
            duration: 0.36,
            ease: 'power2.out',
            clearProps: 'strokeDasharray,strokeDashoffset',
          },
          startTime + 0.22 + i * 0.075
        );
      });
      return;
    }

    // ISO 9001:2015 — Badge Check outline draw -> checkmark -> subtle gold glow
    const seal = prepStroke(item.querySelectorAll('.hi-badge-outline'));
    const check = prepStroke(item.querySelectorAll('.hi-badge-check'));

    seal.forEach(({ shape, len }) => {
      if (len) {
        tl.to(
          shape,
          {
            strokeDashoffset: 0,
            duration: 0.62,
            ease: 'power2.out',
            clearProps: 'strokeDasharray,strokeDashoffset',
          },
          startTime
        );
      }
    });

    check.forEach(({ shape, len }) => {
      if (len) {
        tl.to(
          shape,
          {
            strokeDashoffset: 0,
            duration: 0.38,
            ease: 'power2.out',
            clearProps: 'strokeDasharray,strokeDashoffset',
          },
          startTime + 0.36
        );
      }
    });

    if (iconBox) {
      tl.fromTo(
        iconBox,
        { boxShadow: '0 0 0 rgba(243, 212, 138, 0)' },
        {
          boxShadow: '0 0 18px rgba(243, 212, 138, 0.38)',
          duration: 0.45,
          ease: 'power2.out',
        },
        startTime + 0.62
      ).to(
        iconBox,
        {
          boxShadow: '0 0 10px rgba(243, 212, 138, 0.16)',
          duration: 0.55,
          ease: 'power1.out',
        },
        startTime + 1.07
      );
    }
  };

  if (stripSection && stripItems.length) {
    let stripReady = false;
    const stripTl = gsap.timeline({
      scrollTrigger: {
        trigger: stripSection,
        start: 'top 90%',
        once: true,
      },
      onComplete: () => {
        stripReady = true;
      },
    });

    // 1. Horizontal mask reveal across the strip
    if (stripMask) {
      stripTl.from(
        stripMask,
        {
          clipPath: 'inset(0% 100% 0% 0%)',
          duration: 0.72,
          ease: 'power3.inOut',
          clearProps: 'clipPath',
        },
        0
      );
    }

    // 2. Vertical separators scale down sequentially
    if (stripSeps.length) {
      stripTl.from(
        stripSeps,
        {
          scaleY: 0,
          opacity: 0,
          duration: 0.45,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
        0.18
      );
    }

    // 3. Per-item unique SVG choreography + text stagger + bottom accent draw + hover replay
    stripItems.forEach((item, idx) => {
      const id = item.getAttribute('data-highlight') || '';
      const iconBox = item.querySelector('.highlight-strip-icon');
      const valEl = item.querySelector('.highlight-strip-val');
      const labelEl = item.querySelector('.highlight-strip-label');
      const ruleEl = item.querySelector('.highlight-accent-rule');
      const itemStart = 0.24 + idx * 0.09;

      if (iconBox) {
        stripTl.from(
          iconBox,
          {
            scale: 0.84,
            opacity: 0,
            duration: 0.36,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          itemStart
        );
      }

      animateHighlightIcon(stripTl, item, id, itemStart + 0.05);

      const textNodes = [valEl, labelEl].filter(Boolean);
      if (textNodes.length) {
        stripTl.from(
          textNodes,
          {
            y: 10,
            opacity: 0,
            duration: 0.42,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          itemStart + 0.1
        );
      }

      if (ruleEl) {
        stripTl.from(
          ruleEl,
          {
            scaleX: 0,
            duration: 0.5,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          itemStart + 0.24
        );
      }

      // Subtle hover replay / emphasis per icon (never loops infinitely)
      const onHover = () => {
        if (!stripReady || prefersReducedMotion()) return;

        if (id === 'est') {
          const dateBg = item.querySelector('.hi-cal-date-bg');
          const yearBadge = item.querySelector('.hi-year-badge');
          if (dateBg) {
            gsap.fromTo(
              dateBg,
              { scale: 0.85, opacity: 0.5, transformOrigin: '50% 50%' },
              { scale: 1, opacity: 1, duration: 0.35, ease: 'power2.out', overwrite: 'auto' }
            );
          }
          if (yearBadge) {
            gsap.fromTo(
              yearBadge,
              { boxShadow: '0 0 18px rgba(243, 212, 138, 0.44)' },
              { boxShadow: '0 0 12px rgba(243, 212, 138, 0.22)', duration: 0.55, ease: 'power2.out', overwrite: 'auto' }
            );
          }
        } else if (id === 'coed') {
          const ring = item.querySelector('.hi-users-ring');
          const primary = item.querySelector('.hi-user-primary');
          const secondary = item.querySelector('.hi-user-secondary');
          if (ring) {
            gsap.fromTo(
              ring,
              { scale: 0.65, opacity: 0.65 },
              { scale: 1.32, opacity: 0, duration: 0.65, ease: 'power2.out', overwrite: 'auto' }
            );
          }
          if (primary) {
            gsap.fromTo(primary, { x: -2 }, { x: 0, duration: 0.32, ease: 'power2.out', overwrite: 'auto' });
          }
          if (secondary) {
            gsap.fromTo(secondary, { x: 2 }, { x: 0, duration: 0.32, delay: 0.06, ease: 'power2.out', overwrite: 'auto' });
          }
        } else if (id === 'streams') {
          const bookGroup = item.querySelector('.hi-book-group');
          if (bookGroup) {
            gsap.fromTo(
              bookGroup,
              { scale: 0.94, rotation: -5, transformOrigin: '50% 80%' },
              { scale: 1, rotation: 0, duration: 0.45, ease: 'power3.out', clearProps: 'transform', overwrite: 'auto' }
            );
          }
        } else if (id === 'mku') {
          const pillars = item.querySelectorAll('.hi-landmark-pillar');
          if (pillars.length) {
            gsap.fromTo(
              pillars,
              { scaleY: 0.72, opacity: 0.55, transformOrigin: '50% 100%' },
              { scaleY: 1, opacity: 1, duration: 0.34, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity', overwrite: 'auto' }
            );
          }
        } else if (id === 'iso') {
          const check = item.querySelector('.hi-badge-check');
          if (check && typeof check.getTotalLength === 'function') {
            const len = Math.max(check.getTotalLength(), 1);
            gsap.fromTo(
              check,
              { strokeDasharray: len, strokeDashoffset: len },
              { strokeDashoffset: 0, duration: 0.42, ease: 'power2.out', clearProps: 'strokeDasharray,strokeDashoffset', overwrite: 'auto' }
            );
          }
          if (iconBox) {
            gsap.fromTo(
              iconBox,
              { boxShadow: '0 0 20px rgba(243, 212, 138, 0.45)' },
              { boxShadow: '0 0 10px rgba(243, 212, 138, 0.16)', duration: 0.65, ease: 'power2.out', overwrite: 'auto' }
            );
          }
        }
      };

      item.addEventListener('mouseenter', onHover);
      hoverCleanups.push(() => item.removeEventListener('mouseenter', onHover));
    });

    // 4. Actual establishment year count-up from 0 to 2018
    if (yearEl) {
      const counter = { val: 0 };
      stripTl.to(
        counter,
        {
          val: 2018,
          duration: 1.15,
          ease: 'power3.out',
          onStart: () => {
            yearEl.textContent = '0';
          },
          onUpdate: () => {
            yearEl.textContent = String(Math.round(counter.val));
          },
          onComplete: () => {
            yearEl.textContent = '2018';
          },
        },
        0.34
      );
    }
  }

  // SECTION 3 — Academic Programmes (3D Cascade + Image Clip-Path + Sequential Text)
  const courseGrid = rootEl.querySelector('.home-course-grid');
  const courseCards = rootEl.querySelectorAll('.home-course-card');

  if (courseGrid && courseCards.length) {
    gsap.from(courseCards, {
      transformPerspective: 950,
      rotateX: 12,
      y: 34,
      opacity: 0,
      duration: 0.72,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: courseGrid, start: 'top 84%', once: true },
    });

    courseCards.forEach((card, idx) => {
      const media = card.querySelector('.home-course-media');
      const title = card.querySelector('.home-course-title');
      const desc = card.querySelector('.home-course-desc');

      if (media) {
        gsap.from(media, {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 0.88,
          delay: idx * 0.06,
          ease: 'power4.out',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: courseGrid, start: 'top 84%', once: true },
        });
      }

      if (title || desc) {
        gsap.from([title, desc].filter(Boolean), {
          y: 12,
          opacity: 0,
          duration: 0.48,
          stagger: 0.08,
          delay: 0.14 + idx * 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: courseGrid, start: 'top 84%', once: true },
        });
      }
    });
  }

  // SECTION 4 — Explore Departments (Connector Line + Image Expansion + Sequential Entrance)
  const deptsGrid = rootEl.querySelector('.home-depts-grid');
  const deptCards = rootEl.querySelectorAll('.home-dept-card');
  const deptLine = rootEl.querySelector('.home-dept-line-draw');

  if (deptLine && typeof deptLine.getTotalLength === 'function') {
    const len = deptLine.getTotalLength();
    gsap.set(deptLine, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(deptLine, {
      strokeDashoffset: 0,
      duration: 1.15,
      ease: 'power2.out',
      scrollTrigger: { trigger: deptsGrid, start: 'top 86%', once: true },
    });
  }

  if (deptsGrid && deptCards.length) {
    gsap.from(deptCards, {
      y: 26,
      opacity: 0,
      duration: 0.65,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: deptsGrid, start: 'top 85%', once: true },
    });

    deptCards.forEach((card, idx) => {
      const media = card.querySelector('.home-dept-media');
      if (media) {
        gsap.from(media, {
          clipPath: 'inset(0% 50% 0% 50%)',
          duration: 0.82,
          delay: idx * 0.07,
          ease: 'power3.out',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: deptsGrid, start: 'top 85%', once: true },
        });
      }
    });
  }

  // SECTION 5 — Why Choose Us (Split-Screen Vertical Curtain + Parallax + Check SVG Draw + CTA Last)
  const whySection = rootEl.querySelector('.why-choose-section');
  const whyMedia = rootEl.querySelector('.why-choose-media');
  const whyImg = rootEl.querySelector('.why-choose-img');
  const whyBenefits = rootEl.querySelectorAll('.why-strength-item');
  const whyChecks = rootEl.querySelectorAll('.why-check-draw');
  const whyCta = rootEl.querySelector('.why-choose-cta');

  if (whyMedia) {
    gsap.from(whyMedia, {
      clipPath: 'inset(100% 0% 0% 0%)',
      duration: 1.05,
      ease: 'power4.out',
      clearProps: 'clipPath',
      scrollTrigger: { trigger: whySection, start: 'top 80%', once: true },
    });
  }

  if (whyImg && whyMedia) {
    gsap.fromTo(
      whyImg,
      { scale: 1.12, yPercent: 0 },
      {
        scale: 1.02,
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: whyMedia,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      }
    );
  }

  if (whyBenefits.length) {
    gsap.from(whyBenefits, {
      x: 20,
      opacity: 0,
      duration: 0.55,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: whySection, start: 'top 76%', once: true },
    });
  }

  whyChecks.forEach((chk, idx) => {
    if (typeof chk.getTotalLength !== 'function') return;
    const len = chk.getTotalLength();
    gsap.set(chk, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(chk, {
      strokeDashoffset: 0,
      duration: 0.5,
      delay: 0.14 + idx * 0.08,
      ease: 'power2.out',
      scrollTrigger: { trigger: whySection, start: 'top 76%', once: true },
    });
  });

  if (whyCta) {
    gsap.from(whyCta, {
      y: 16,
      opacity: 0,
      duration: 0.55,
      delay: 0.52,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: whySection, start: 'top 76%', once: true },
    });
  }

  // SECTION 7 — Achievements & Student Experiences
  const achSection = rootEl.querySelector('.home-ach-section');
  const achPhotoFrame = rootEl.querySelector('.home-ach-photo-frame');
  const achPhotoImg = rootEl.querySelector('.home-ach-photo-img');
  const achCards = rootEl.querySelectorAll('.ach-exp-card');
  const achNums = rootEl.querySelectorAll('.ach-exp-num');

  if (achPhotoFrame) {
    gsap.from(achPhotoFrame, {
      clipPath: 'inset(0% 100% 0% 0%)',
      duration: 1.0,
      ease: 'power4.out',
      clearProps: 'clipPath',
      scrollTrigger: { trigger: achSection, start: 'top 82%', once: true },
    });
  }

  if (achPhotoImg && achPhotoFrame) {
    gsap.to(achPhotoImg, {
      yPercent: -10,
      ease: 'none',
      scrollTrigger: {
        trigger: achPhotoFrame,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.8,
      },
    });
  }

  if (achCards.length) {
    gsap.from(achCards, {
      y: 22,
      opacity: 0,
      duration: 0.62,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: achSection, start: 'top 80%', once: true },
    });
  }

  if (achNums.length) {
    gsap.from(achNums, {
      scale: 0.4,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      delay: 0.12,
      ease: 'back.out(1.6)',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: achSection, start: 'top 80%', once: true },
    });
  }

  // SECTION 8 — News & Events
  const newsSection = rootEl.querySelector('.home-news-section');
  const newsCards = rootEl.querySelectorAll('.home-news-card');
  const newsBadges = rootEl.querySelectorAll('.home-news-badge');
  const newsDates = rootEl.querySelectorAll('.home-news-date');

  if (newsCards.length) {
    gsap.from(newsCards, {
      y: 24,
      opacity: 0,
      duration: 0.65,
      stagger: 0.11,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: newsSection, start: 'top 82%', once: true },
    });
  }

  if (newsBadges.length) {
    gsap.from(newsBadges, {
      scale: 0.75,
      opacity: 0,
      duration: 0.45,
      stagger: 0.11,
      delay: 0.18,
      ease: 'back.out(1.4)',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: newsSection, start: 'top 82%', once: true },
    });
  }

  if (newsDates.length) {
    gsap.from(newsDates, {
      x: -14,
      opacity: 0,
      duration: 0.45,
      stagger: 0.11,
      delay: 0.15,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: newsSection, start: 'top 82%', once: true },
    });
  }

  // SECTION 9 — Admissions CTA (Background zoom + left-to-right overlay wipe + button sequence)
  const ctaSection = rootEl.querySelector('.final-cta-section');
  const ctaBgImg = rootEl.querySelector('.final-cta-bg-img');
  const ctaWipe = rootEl.querySelector('.final-cta-overlay-wipe');
  const ctaDesc = rootEl.querySelector('.final-cta-desc');
  const ctaPrimary = rootEl.querySelector('.cta-action-primary');
  const ctaSecondary = rootEl.querySelectorAll('.cta-action-secondary');

  if (ctaBgImg) {
    gsap.fromTo(
      ctaBgImg,
      { scale: 1.12 },
      {
        scale: 1.02,
        ease: 'none',
        scrollTrigger: {
          trigger: ctaSection,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.9,
        },
      }
    );
  }

  if (ctaWipe) {
    gsap.from(ctaWipe, {
      scaleX: 0,
      duration: 0.95,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: ctaSection, start: 'top 84%', once: true },
    });
  }

  if (ctaDesc) {
    gsap.from(ctaDesc, {
      y: 16,
      opacity: 0,
      duration: 0.6,
      delay: 0.18,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: ctaSection, start: 'top 84%', once: true },
    });
  }

  if (ctaPrimary) {
    gsap.from(ctaPrimary, {
      scale: 0.88,
      opacity: 0,
      duration: 0.5,
      delay: 0.28,
      ease: 'back.out(1.4)',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: ctaSection, start: 'top 84%', once: true },
    });
  }

  if (ctaSecondary.length) {
    gsap.from(ctaSecondary, {
      y: 14,
      opacity: 0,
      duration: 0.48,
      stagger: 0.1,
      delay: 0.4,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: ctaSection, start: 'top 84%', once: true },
    });
  }

  const rafId = window.requestAnimationFrame(() => {
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  });

  return () => {
    window.cancelAnimationFrame(rafId);
    hoverCleanups.forEach((fn) => fn());
  };
}
