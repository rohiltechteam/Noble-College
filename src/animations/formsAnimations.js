import gsap from 'gsap';
import { initSharedScrollAnimations, prefersReducedMotion, registerGSAP } from './sharedAnimations';

/**
 * Utility to animate an SVG stroke length from hidden to drawn when scrolled into view.
 */
function animateSvgStroke(el, triggerEl, options = {}) {
  if (!el || typeof el.getTotalLength !== 'function') return;
  const len = el.getTotalLength();
  if (!len || Number.isNaN(len)) return;
  gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
  gsap.to(el, {
    strokeDashoffset: 0,
    duration: options.duration ?? 1.05,
    delay: options.delay ?? 0.1,
    ease: options.ease ?? 'power2.out',
    scrollTrigger: {
      trigger: triggerEl,
      start: options.start ?? 'top 86%',
      once: true,
    },
  });
}

/**
 * Cinematic Editorial Contact Experience + ApplyNow GSAP Choreography:
 * Scoped cleanly inside `gsap.context()` & `gsap.matchMedia()`.
 */
export function runFormsAnimations(rootEl) {
  registerGSAP();
  initSharedScrollAnimations(rootEl);

  if (!rootEl || prefersReducedMotion()) return;

  const mm = gsap.matchMedia();

  // Section 1: Hero elements
  const heroFrame = rootEl.querySelector('.ce-hero-frame');
  const heroBgImg = rootEl.querySelector('.ce-hero-bg-img');
  const heroInset = rootEl.querySelector('.ce-hero-inset-stage');
  const heroTitleUnits = rootEl.querySelectorAll('.ce-hero-title .split-unit');
  const heroSub = rootEl.querySelector('.ce-hero-sub');
  const heroLead = rootEl.querySelector('.ce-hero-lead');
  const heroCrumb = rootEl.querySelector('.ce-hero-breadcrumb');
  const heroSvgPath = rootEl.querySelector('.ce-hero-svg-path');
  const scrollCue = rootEl.querySelector('.ce-scroll-cue');

  // Section 2: Intro
  const introBand = rootEl.querySelector('.ce-intro-band');
  const introTitleUnits = rootEl.querySelectorAll('.ce-intro-title .split-unit');
  const introTexts = rootEl.querySelectorAll('.ce-stagger-txt');
  const introMainFrame = rootEl.querySelector('.ce-intro-main-frame');
  const introMainImg = rootEl.querySelector('.ce-intro-main-img');
  const introOverlap = rootEl.querySelector('.ce-intro-overlap-frame');
  const introSvgPath = rootEl.querySelector('.ce-intro-svg-path');

  // Section 3: Contact Directory Channels
  const channelsGrid = rootEl.querySelector('.ce-channels-grid');
  const channelItems = rootEl.querySelectorAll('.ce-channel-item');
  const channelLines = rootEl.querySelectorAll('.ce-channel-line line');

  // Section 5: Enquiry Studio
  const studioSection = rootEl.querySelector('.ce-studio-band');
  const studioTitleUnits = rootEl.querySelectorAll('.ce-studio-title .split-unit');
  const studioPhoto = rootEl.querySelector('.ce-studio-photo');
  const studioGuidance = rootEl.querySelectorAll('.ce-studio-guidance li');
  const studioFormWrap = rootEl.querySelector('.ce-studio-form-wrap');
  const studioBorderRect = rootEl.querySelector('.ce-form-border-rect');

  // Section 6: Campus Location
  const locationSection = rootEl.querySelector('.ce-location-band');
  const locationTitleUnits = rootEl.querySelectorAll('.ce-location-title .split-unit');
  const routePath = rootEl.querySelector('.ce-route-path');
  const mapWrap = rootEl.querySelector('.ce-location-map-wrap');
  const locationCard = rootEl.querySelector('.ce-location-card');

  // Section 7: FAQ
  const faqSection = rootEl.querySelector('.ce-faq-band');
  const faqTitleUnits = rootEl.querySelectorAll('.ce-faq-title .split-unit');
  const faqPhotoWrap = rootEl.querySelector('.ce-faq-photo');
  const faqPhotoImg = rootEl.querySelector('.ce-faq-photo-img');
  const faqItems = rootEl.querySelectorAll('.ce-faq-item');

  // Section 8: Final Closing CTA
  const closingBand = rootEl.querySelector('.ce-closing-band');
  const closingBgImg = rootEl.querySelector('.ce-closing-bg-img');
  const closingTitleUnits = rootEl.querySelectorAll('.ce-closing-title .split-unit');
  const closingSvgPath = rootEl.querySelector('.ce-closing-svg-path');
  const closingInset = rootEl.querySelector('.ce-closing-inset');
  const closingActions = rootEl.querySelector('.ce-closing-actions');

  // ApplyNow (preserved intact)
  const applyStepper = rootEl.querySelector('.apply-stepper');
  const applyStepBtns = rootEl.querySelectorAll('.apply-step-btn');
  const applyCard = rootEl.querySelector('.apply-card');

  // 1. Hero Curtain + Multi-layer Parallax + Scroll Transform into Next Section
  if (heroFrame) {
    gsap.from(heroFrame, {
      clipPath: 'inset(8% 0% 8% 0%)',
      duration: 1.05,
      ease: 'power4.out',
      clearProps: 'clipPath',
    });

    mm.add('(min-width: 961px)', () => {
      gsap.to(heroFrame, {
        scale: 0.95,
        borderRadius: '24px',
        ease: 'none',
        scrollTrigger: {
          trigger: heroFrame,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    });

    if (heroBgImg) {
      gsap.fromTo(
        heroBgImg,
        { scale: 1.12 },
        { scale: 1, duration: 1.35, ease: 'power3.out' }
      );
      gsap.to(heroBgImg, {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: heroFrame,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.85,
        },
      });
    }
  }

  if (heroInset) {
    gsap.from(heroInset, {
      y: 36,
      opacity: 0,
      duration: 0.95,
      delay: 0.25,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
    gsap.to(heroInset, {
      yPercent: -16,
      ease: 'none',
      scrollTrigger: {
        trigger: heroFrame || heroInset,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.9,
      },
    });
  }

  if (heroCrumb) {
    gsap.from(heroCrumb, {
      y: 12,
      opacity: 0,
      duration: 0.55,
      delay: 0.08,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    });
  }

  if (heroTitleUnits.length) {
    gsap.from(heroTitleUnits, {
      yPercent: 112,
      opacity: 0,
      duration: 0.78,
      stagger: 0.06,
      delay: 0.14,
      ease: 'power4.out',
      clearProps: 'transform,opacity',
    });
  }

  if (heroSub || heroLead) {
    gsap.from([heroSub, heroLead].filter(Boolean), {
      y: 18,
      opacity: 0,
      duration: 0.68,
      stagger: 0.1,
      delay: 0.3,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }

  if (heroSvgPath && typeof heroSvgPath.getTotalLength === 'function') {
    const len = heroSvgPath.getTotalLength();
    gsap.set(heroSvgPath, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(heroSvgPath, {
      strokeDashoffset: 0,
      duration: 1.1,
      delay: 0.36,
      ease: 'power2.out',
    });
  }

  if (scrollCue) {
    gsap.from(scrollCue, {
      opacity: 0,
      y: 10,
      duration: 0.6,
      delay: 0.52,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    });
  }

  // 2. Section Two – Institutional Introduction
  if (introBand) {
    if (introTitleUnits.length) {
      gsap.from(introTitleUnits, {
        yPercent: 108,
        opacity: 0,
        duration: 0.72,
        stagger: 0.05,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: introBand, start: 'top 84%', once: true },
      });
    }
    if (introTexts.length) {
      gsap.from(introTexts, {
        y: 18,
        opacity: 0,
        duration: 0.62,
        stagger: 0.12,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: introBand, start: 'top 84%', once: true },
      });
    }
    if (introMainFrame) {
      gsap.from(introMainFrame, {
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 0.96,
        ease: 'power4.out',
        clearProps: 'clipPath',
        scrollTrigger: { trigger: introMainFrame, start: 'top 85%', once: true },
      });
    }
    if (introMainImg) {
      gsap.to(introMainImg, {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: introMainFrame || introBand,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }
    if (introOverlap) {
      gsap.from(introOverlap, {
        x: -26,
        y: 26,
        opacity: 0,
        duration: 0.82,
        delay: 0.18,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: introMainFrame || introBand, start: 'top 82%', once: true },
      });
    }
    if (introSvgPath) {
      animateSvgStroke(introSvgPath, introBand, { duration: 1.2, delay: 0.2 });
    }
  }

  // 3. Section Three – Contact Directory Channels + Conduit SVG Lines
  if (channelsGrid) {
    channelLines.forEach((line, idx) => {
      animateSvgStroke(line, channelsGrid, { duration: 0.85, delay: 0.08 + idx * 0.1 });
    });

    if (channelItems.length) {
      gsap.from(channelItems, {
        y: 24,
        opacity: 0,
        duration: 0.68,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: channelsGrid, start: 'top 86%', once: true },
      });
    }
  }

  // 5. Section Five – Enquiry Studio & Animated SVG Form Border
  if (studioSection) {
    if (studioTitleUnits.length) {
      gsap.from(studioTitleUnits, {
        yPercent: 108,
        opacity: 0,
        duration: 0.7,
        stagger: 0.05,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: studioSection, start: 'top 84%', once: true },
      });
    }
    if (studioPhoto) {
      gsap.from(studioPhoto, {
        clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)',
        duration: 0.9,
        ease: 'power4.out',
        clearProps: 'clipPath',
        scrollTrigger: { trigger: studioPhoto, start: 'top 86%', once: true },
      });
    }
    if (studioGuidance.length) {
      gsap.from(studioGuidance, {
        x: -18,
        opacity: 0,
        duration: 0.52,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: studioGuidance[0], start: 'top 88%', once: true },
      });
    }
    if (studioFormWrap) {
      gsap.from(studioFormWrap, {
        y: 26,
        opacity: 0,
        duration: 0.78,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: studioFormWrap, start: 'top 86%', once: true },
      });
    }
    if (studioBorderRect && studioFormWrap) {
      animateSvgStroke(studioBorderRect, studioFormWrap, { duration: 1.5, delay: 0.15 });
    }
  }

  // 6. Section Six – Campus Location Experience
  if (locationSection) {
    if (locationTitleUnits.length) {
      gsap.from(locationTitleUnits, {
        yPercent: 108,
        opacity: 0,
        duration: 0.7,
        stagger: 0.05,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: locationSection, start: 'top 85%', once: true },
      });
    }
    if (routePath) {
      animateSvgStroke(routePath, locationSection, { duration: 1.2, delay: 0.15 });
    }
    if (mapWrap) {
      gsap.from(mapWrap, {
        clipPath: 'inset(12% 0% 0% 0% round 12px)',
        opacity: 0.35,
        duration: 0.92,
        ease: 'power4.out',
        clearProps: 'clipPath,opacity',
        scrollTrigger: { trigger: mapWrap, start: 'top 86%', once: true },
      });
    }
    if (locationCard) {
      gsap.from(locationCard, {
        x: 24,
        opacity: 0,
        duration: 0.72,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: locationCard, start: 'top 86%', once: true },
      });
    }
  }

  // 7. Section Seven – FAQ Photo Curtain & Items
  if (faqSection) {
    if (faqTitleUnits.length) {
      gsap.from(faqTitleUnits, {
        yPercent: 108,
        opacity: 0,
        duration: 0.7,
        stagger: 0.05,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: faqSection, start: 'top 85%', once: true },
      });
    }
    if (faqPhotoWrap) {
      gsap.from(faqPhotoWrap, {
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 0.92,
        ease: 'power4.out',
        clearProps: 'clipPath',
        scrollTrigger: { trigger: faqPhotoWrap, start: 'top 86%', once: true },
      });
    }
    if (faqPhotoImg) {
      gsap.to(faqPhotoImg, {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: faqPhotoWrap || faqSection,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }
    if (faqItems.length) {
      gsap.from(faqItems, {
        y: 16,
        opacity: 0,
        duration: 0.48,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: faqSection, start: 'top 84%', once: true },
      });
    }
  }

  // 8. Section Eight – Final Cinematic Closing CTA
  if (closingBand) {
    if (closingBgImg) {
      gsap.fromTo(
        closingBgImg,
        { scale: 1.1 },
        {
          scale: 1,
          duration: 1.25,
          ease: 'power3.out',
          scrollTrigger: { trigger: closingBand, start: 'top 88%', once: true },
        }
      );
      gsap.to(closingBgImg, {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: closingBand,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.85,
        },
      });
    }
    if (closingTitleUnits.length) {
      gsap.from(closingTitleUnits, {
        yPercent: 112,
        opacity: 0,
        duration: 0.74,
        stagger: 0.055,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: closingBand, start: 'top 86%', once: true },
      });
    }
    if (closingSvgPath) {
      animateSvgStroke(closingSvgPath, closingBand, { duration: 1.05, delay: 0.18 });
    }
    if (closingActions) {
      gsap.from(closingActions, {
        y: 14,
        opacity: 0,
        duration: 0.56,
        delay: 0.24,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: closingBand, start: 'top 86%', once: true },
      });
    }
    if (closingInset) {
      gsap.from(closingInset, {
        clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)',
        y: 22,
        duration: 0.92,
        ease: 'power4.out',
        clearProps: 'clipPath,transform',
        scrollTrigger: { trigger: closingBand, start: 'top 86%', once: true },
      });
    }
  }

  // ApplyNow (preserved cleanly without affecting Contact)
  mm.add('(min-width: 961px)', () => {
    if (applyStepper && applyStepBtns.length) {
      gsap.from(applyStepBtns, {
        x: -22,
        opacity: 0,
        duration: 0.58,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: applyStepper, start: 'top 88%', once: true },
      });
    }
    if (applyCard) {
      gsap.from(applyCard, {
        y: 24,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: applyCard, start: 'top 88%', once: true },
      });
    }
  });

  mm.add('(max-width: 960px)', () => {
    if (applyCard) {
      gsap.from(applyCard, {
        y: 14,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: applyCard, start: 'top 92%', once: true },
      });
    }
  });
}
