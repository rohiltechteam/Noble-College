import gsap from 'gsap';
import { initSharedScrollAnimations, prefersReducedMotion, registerGSAP } from './sharedAnimations';

/**
 * Departments Directory & Profile GSAP choreography:
 * - Directory: toolbar lateral sweep, wrapped card container entrance (keeps Motion `layout`
 *   on inner filtered cards conflict-free), and staggered degree tags.
 * - Profile Detail: opposing hero-overview glide, degree tag pop, staggered interactive
 *   accordion drawers, and cross-department exploration rail.
 */
export function runDepartmentsAnimations(rootEl) {
  registerGSAP();
  initSharedScrollAnimations(rootEl);

  if (!rootEl || prefersReducedMotion()) return;

  const mm = gsap.matchMedia();

  // Directory elements
  const toolbar = rootEl.querySelector('.dept-toolbar-row');
  const dirStage = rootEl.querySelector('.dept-directory-stage');
  const tags = rootEl.querySelectorAll('.dept-directory-stage .dept-tag');

  // Detail profile elements
  const overviewCopy = rootEl.querySelector('.dept-overview-copy');
  const detailTags = rootEl.querySelectorAll('.dept-detail-tags .dept-tag');
  const accordionList = rootEl.querySelector('.dept-accordions-grid');
  const accordionCards = rootEl.querySelectorAll('.dept-accordion-item');
  const switcherRail = rootEl.querySelector('.dept-switcher-grid');
  const switcherCards = rootEl.querySelectorAll('.dept-switcher-card');

  mm.add('(min-width: 961px)', () => {
    if (toolbar) {
      gsap.from(toolbar, {
        y: -14,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: toolbar, start: 'top 88%', once: true },
      });
    }

    if (dirStage) {
      gsap.from(dirStage, {
        x: 34,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: dirStage, start: 'top 86%', once: true },
      });
    }

    if (overviewCopy) {
      gsap.from(overviewCopy, {
        x: 32,
        opacity: 0,
        duration: 0.82,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: overviewCopy, start: 'top 86%', once: true },
      });
    }

    if (accordionList && accordionCards.length) {
      gsap.from(accordionCards, {
        transformPerspective: 860,
        rotateX: 10,
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: accordionList, start: 'top 86%', once: true },
      });
    }

    if (switcherRail && switcherCards.length) {
      gsap.from(switcherCards, {
        x: -22,
        opacity: 0,
        duration: 0.58,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: switcherRail, start: 'top 88%', once: true },
      });
    }
  });

  mm.add('(max-width: 960px)', () => {
    if (dirStage) {
      gsap.from(dirStage, {
        y: 16,
        opacity: 0,
        duration: 0.52,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: dirStage, start: 'top 90%', once: true },
      });
    }

    if (overviewCopy) {
      gsap.from(overviewCopy, {
        y: 16,
        opacity: 0,
        duration: 0.52,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: overviewCopy, start: 'top 90%', once: true },
      });
    }

    if (accordionList && accordionCards.length) {
      gsap.from(accordionCards, {
        y: 14,
        opacity: 0,
        duration: 0.48,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: accordionList, start: 'top 90%', once: true },
      });
    }

    if (switcherRail && switcherCards.length) {
      gsap.from(switcherCards, {
        y: 12,
        opacity: 0,
        duration: 0.48,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: switcherRail, start: 'top 90%', once: true },
      });
    }
  });

  if (tags.length) {
    gsap.from(tags, {
      scale: 0.88,
      opacity: 0,
      duration: 0.42,
      stagger: 0.035,
      ease: 'back.out(1.4)',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: dirStage || tags[0], start: 'top 88%', once: true },
    });
  }

  if (detailTags.length) {
    gsap.from(detailTags, {
      scale: 0.85,
      opacity: 0,
      duration: 0.44,
      stagger: 0.06,
      delay: 0.16,
      ease: 'back.out(1.5)',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: overviewCopy || detailTags[0], start: 'top 88%', once: true },
    });
  }
}
