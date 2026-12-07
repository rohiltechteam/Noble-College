import gsap from 'gsap';
import { initSharedScrollAnimations, prefersReducedMotion, registerGSAP } from './sharedAnimations';

/**
 * Research & Achievements responsive GSAP choreography:
 * - Rotating orbital compass SVG strokes (handled with .svg-draw + .scroll-rotate)
 * - 3D perspective staggered pillar rows
 * - Directional horizontal wipe across Rank Holders & Disclosures ledger rows
 * - Statutory Committees stagger + Verification Register wrapper slide
 */
export function runResearchAnimations(rootEl) {
  registerGSAP();
  initSharedScrollAnimations(rootEl);

  if (!rootEl || prefersReducedMotion()) return;

  const mm = gsap.matchMedia();
  const pillarsWrap = rootEl.querySelector('.res-pillars-list');
  const pillarItems = rootEl.querySelectorAll('.res-pillar-item');
  const rankRows = rootEl.querySelectorAll('#rank-holders .resource-band');
  const disclosureRows = rootEl.querySelectorAll('#disclosures .resource-band');
  const committeesGrid = rootEl.querySelector('.res-committees-grid');
  const committeeCards = rootEl.querySelectorAll('.res-committee-card');
  const registerStage = rootEl.querySelector('.res-register-stage');

  mm.add('(min-width: 961px)', () => {
    if (pillarsWrap && pillarItems.length) {
      gsap.from(pillarItems, {
        transformPerspective: 860,
        rotateY: -8,
        x: 24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: pillarsWrap, start: 'top 86%', once: true },
      });
    }

    if (rankRows.length) {
      gsap.from(rankRows, {
        x: -28,
        opacity: 0,
        duration: 0.62,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: rootEl.querySelector('#rank-holders .resource-list'), start: 'top 86%', once: true },
      });
    }

    if (disclosureRows.length) {
      gsap.from(disclosureRows, {
        x: 28,
        opacity: 0,
        duration: 0.62,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: rootEl.querySelector('#disclosures .resource-list'), start: 'top 86%', once: true },
      });
    }

    if (committeesGrid && committeeCards.length) {
      gsap.from(committeeCards, {
        y: 22,
        scale: 0.96,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: committeesGrid, start: 'top 86%', once: true },
      });
    }

    if (registerStage) {
      gsap.from(registerStage, {
        y: 20,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: registerStage, start: 'top 88%', once: true },
      });
    }
  });

  mm.add('(max-width: 960px)', () => {
    if (pillarsWrap && pillarItems.length) {
      gsap.from(pillarItems, {
        y: 14,
        opacity: 0,
        duration: 0.48,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: pillarsWrap, start: 'top 90%', once: true },
      });
    }

    if (rankRows.length) {
      gsap.from(rankRows, {
        y: 14,
        opacity: 0,
        duration: 0.48,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: rootEl.querySelector('#rank-holders .resource-list'), start: 'top 90%', once: true },
      });
    }

    if (disclosureRows.length) {
      gsap.from(disclosureRows, {
        y: 14,
        opacity: 0,
        duration: 0.48,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: rootEl.querySelector('#disclosures .resource-list'), start: 'top 90%', once: true },
      });
    }

    if (committeesGrid && committeeCards.length) {
      gsap.from(committeeCards, {
        y: 14,
        opacity: 0,
        duration: 0.48,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: committeesGrid, start: 'top 90%', once: true },
      });
    }
  });
}
