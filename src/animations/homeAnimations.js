import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initSharedScrollAnimations, prefersReducedMotion, registerGSAP } from './sharedAnimations';

/**
 * Homepage section-by-section GSAP choreography (scoped inside `gsap.context(..., pageRef)`).
 * Gives each major homepage section a distinct, responsive motion signature while preserving
 * ScrollFanShowcase as the primary 3-stage pinned centerpiece and avoiding conflicts with
 * Motion's interactive Academic Pathways tab/card transitions.
 */
export function runHomeAnimations(rootEl) {
  registerGSAP();
  initSharedScrollAnimations(rootEl);

  if (!rootEl || prefersReducedMotion()) return undefined;

  const mm = gsap.matchMedia();

  const heroBgImg = rootEl.querySelector('.hero-cinema-img');
  const mainFrame = rootEl.querySelector('#hero-main-frame');
  const mainImg = mainFrame?.querySelector('img');
  const subFrame = rootEl.querySelector('#hero-sub-frame');
  const heroFloatPill = mainFrame?.querySelector('.hero-float-pill');

  const dashboard = rootEl.querySelector('.navy-dashboard');
  const dashCells = rootEl.querySelectorAll('.navy-dash-cell');
  const dashRules = rootEl.querySelectorAll('.navy-dash-rule');
  const pillarsGrid = rootEl.querySelector('.home-pillars-grid');
  const pillarCards = rootEl.querySelectorAll('.home-pillar-item');

  const progStage = rootEl.querySelector('.home-prog-stage');
  const progToolbar = rootEl.querySelector('.home-prog-toolbar');

  const aboutChipsWrap = rootEl.querySelector('.about-pillars-wrap');
  const aboutChips = rootEl.querySelectorAll('.about-pillar-chip');

  const ledgerWrap = rootEl.querySelector('.why-ledger-wrap');
  const ledgerFill = rootEl.querySelector('.why-progress-fill');
  const whyRows = rootEl.querySelectorAll('.why-row');

  const stewardshipCard = rootEl.querySelector('.stewardship-card');
  const stewardshipLeft = rootEl.querySelector('.stewardship-left');
  const stewardshipRight = rootEl.querySelector('.stewardship-right');
  const stewardshipBadges = rootEl.querySelectorAll('.stewardship-badges-row > *');

  const newsGrid = rootEl.querySelector('.home-news-grid');
  const newsCards = rootEl.querySelectorAll('.home-news-card');
  const newsMediaFrames = rootEl.querySelectorAll('.home-news-media');

  const ctaSection = rootEl.querySelector('.final-cta-section');
  const ctaGlow = rootEl.querySelector('.final-cta-glow');
  const ctaGeoLeft = rootEl.querySelector('.final-cta-geo-left');
  const ctaGeoRight = rootEl.querySelector('.final-cta-geo-right');
  const ctaActions = rootEl.querySelectorAll('.cta-action-item');

  // DESKTOP & LARGE LAPTOP (>= 1025px)
  mm.add('(min-width: 1025px)', () => {
    // 1. Hero Full-Bleed Backdrop Zoom-Settle + Layered Curtain Reveal
    if (heroBgImg) {
      gsap.from(heroBgImg, {
        scale: 1.16,
        duration: 1.5,
        ease: 'power3.out',
        delay: 0.16,
        clearProps: 'transform',
      });
    }

    if (mainFrame) {
      gsap.from(mainFrame, {
        clipPath: 'inset(0% 100% 0% 0%)',
        scale: 0.94,
        duration: 1.1,
        ease: 'power4.out',
        delay: 0.22,
        clearProps: 'clipPath,transform',
      });
    }

    if (mainImg) {
      gsap.from(mainImg, {
        scale: 1.18,
        duration: 1.45,
        ease: 'power3.out',
        delay: 0.22,
        clearProps: 'transform',
      });
    }

    if (heroFloatPill) {
      gsap.from(heroFloatPill, {
        y: -18,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        delay: 0.62,
        clearProps: 'transform,opacity',
      });
    }

    if (subFrame) {
      gsap.from(subFrame, {
        y: 44,
        x: -24,
        scale: 0.88,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        delay: 0.42,
        clearProps: 'transform,opacity',
      });
    }

    // 2. Highlights 3D Perspective Pillar Entry (distinct from counters above)
    if (pillarsGrid && pillarCards.length) {
      gsap.from(pillarCards, {
        transformPerspective: 920,
        rotateX: 20,
        y: 42,
        scale: 0.92,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: pillarsGrid,
          start: 'top 82%',
          once: true,
        },
      });
    }

    // 3. Academic Programmes Horizontal Cascade Entry (wraps Motion grid safely)
    if (progToolbar) {
      gsap.from(progToolbar, {
        x: -30,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: progToolbar,
          start: 'top 88%',
          once: true,
        },
      });
    }

    if (progStage) {
      gsap.from(progStage, {
        x: 42,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: progStage,
          start: 'top 86%',
          once: true,
        },
      });
    }

    // 7. Governance & Disclosures Opposing Horizontal Split Curtain
    if (stewardshipCard && stewardshipLeft && stewardshipRight) {
      gsap.from(stewardshipLeft, {
        x: -38,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: stewardshipCard,
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from(stewardshipRight, {
        x: 38,
        opacity: 0,
        duration: 0.85,
        delay: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: stewardshipCard,
          start: 'top 85%',
          once: true,
        },
      });
    }

    // 8. News & Notices Editorial Curtain Wipe + Asymmetric Lift
    if (newsGrid && newsCards.length) {
      gsap.from(newsCards, {
        y: (idx) => 30 + idx * 18,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: newsGrid,
          start: 'top 82%',
          once: true,
        },
      });

      newsMediaFrames.forEach((frame, idx) => {
        const img = frame.querySelector('img');
        gsap.from(frame, {
          clipPath: 'inset(0% 100% 0% 0%)',
          duration: 1.0,
          delay: idx * 0.12,
          ease: 'power4.out',
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: newsGrid,
            start: 'top 82%',
            once: true,
          },
        });
        if (img) {
          gsap.from(img, {
            scale: 1.16,
            duration: 1.2,
            delay: idx * 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: newsGrid,
              start: 'top 82%',
              once: true,
            },
          });
        }
      });
    }

    // 9. Admissions CTA Scrubbed Counter-Gliding Geometric Shapes
    if (ctaSection && ctaGeoLeft && ctaGeoRight) {
      gsap.fromTo(
        ctaGeoLeft,
        { x: -24, y: 18 },
        {
          x: 28,
          y: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: ctaSection,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        }
      );

      gsap.fromTo(
        ctaGeoRight,
        { x: 24, y: -18 },
        {
          x: -28,
          y: 16,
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
  });

  // TABLET & MOBILE (<= 1024px): Touch-friendly, snappy responsive choreography
  mm.add('(max-width: 1024px)', () => {
    // 1. Hero Responsive Reveal
    if (mainFrame) {
      gsap.from(mainFrame, {
        opacity: 0,
        y: 18,
        scale: 0.97,
        duration: 0.62,
        ease: 'power2.out',
        delay: 0.08,
        clearProps: 'transform,opacity',
      });
    }

    if (mainImg) {
      gsap.from(mainImg, {
        scale: 1.05,
        duration: 0.8,
        ease: 'power2.out',
        delay: 0.08,
        clearProps: 'transform',
      });
    }

    if (subFrame) {
      gsap.from(subFrame, {
        opacity: 0,
        y: 14,
        duration: 0.55,
        ease: 'power2.out',
        delay: 0.2,
        clearProps: 'transform,opacity',
      });
    }

    // 2. Pillars Lateral Slide-In
    if (pillarsGrid && pillarCards.length) {
      gsap.from(pillarCards, {
        x: (idx) => (idx % 2 === 0 ? -16 : 16),
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: pillarsGrid,
          start: 'top 90%',
          once: true,
        },
      });
    }

    // 3. Academic Programmes Slide Entrance
    if (progStage) {
      gsap.from(progStage, {
        x: 20,
        opacity: 0,
        duration: 0.58,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: progStage,
          start: 'top 90%',
          once: true,
        },
      });
    }

    // 7. Governance Card Lift
    if (stewardshipCard) {
      gsap.from(stewardshipCard, {
        y: 18,
        scale: 0.97,
        opacity: 0,
        duration: 0.58,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: stewardshipCard,
          start: 'top 90%',
          once: true,
        },
      });
    }

    // 8. News Cards Staggered Touch Reveal
    if (newsGrid && newsCards.length) {
      gsap.from(newsCards, {
        y: 18,
        scale: 0.97,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: newsGrid,
          start: 'top 90%',
          once: true,
        },
      });
    }
  });

  // SHARED RESPONSIVE ACROSS ALL VIEWPORTS
  // 2a. Metric Cells & Accent Underline Sweep
  if (dashboard && dashCells.length) {
    gsap.from(dashCells, {
      y: 18,
      opacity: 0,
      duration: 0.58,
      stagger: 0.07,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: dashboard,
        start: 'top 88%',
        once: true,
      },
    });
  }

  if (dashboard && dashRules.length) {
    gsap.from(dashRules, {
      scaleX: 0,
      duration: 0.72,
      stagger: 0.08,
      delay: 0.14,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: dashboard,
        start: 'top 88%',
        once: true,
      },
    });
  }

  // 4. About Mission Coaching/Vocational Pill Fold-In
  if (aboutChipsWrap && aboutChips.length) {
    gsap.from(aboutChips, {
      x: -18,
      opacity: 0,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: aboutChipsWrap,
        start: 'top 88%',
        once: true,
      },
    });
  }

  // 6. Why Choose Noble Scroll-Synchronized Timeline + Active Chapter Toggle
  if (ledgerWrap && ledgerFill) {
    gsap.fromTo(
      ledgerFill,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: ledgerWrap,
          start: 'top 76%',
          end: 'bottom 68%',
          scrub: 0.65,
        },
      }
    );
  }

  whyRows.forEach((row) => {
    ScrollTrigger.create({
      trigger: row,
      start: 'top 62%',
      end: 'bottom 38%',
      toggleClass: { targets: row, className: 'is-active-chapter' },
    });
  });

  // 7a. Governance Verification Badges Stagger
  if (stewardshipCard && stewardshipBadges.length) {
    gsap.from(stewardshipBadges, {
      scale: 0.88,
      opacity: 0,
      duration: 0.45,
      stagger: 0.12,
      delay: 0.18,
      ease: 'back.out(1.4)',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: stewardshipCard,
        start: 'top 86%',
        once: true,
      },
    });
  }

  // 9a. Final CTA Ambient Glow Bloom + Magnetic Button Cluster Reveal
  if (ctaSection && ctaGlow) {
    gsap.fromTo(
      ctaGlow,
      { scale: 0.72, opacity: 0.35 },
      {
        scale: 1.12,
        opacity: 0.88,
        ease: 'none',
        scrollTrigger: {
          trigger: ctaSection,
          start: 'top bottom',
          end: 'center center',
          scrub: 0.85,
        },
      }
    );
  }

  if (ctaSection && ctaActions.length) {
    gsap.from(ctaActions, {
      y: 16,
      scale: 0.94,
      opacity: 0,
      duration: 0.55,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: ctaSection,
        start: 'top 84%',
        once: true,
      },
    });
  }

  // Ensure lower ScrollTriggers measure accurately after ScrollFanShowcase pin spacing mounts
  const rafId = window.requestAnimationFrame(() => {
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  });

  return () => {
    window.cancelAnimationFrame(rafId);
  };
}
