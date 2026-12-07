import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initSharedScrollAnimations, prefersReducedMotion, registerGSAP } from './sharedAnimations';

/**
 * Admissions-page responsive GSAP choreography:
 * - Five-step admission journey with scroll-scrubbed progress rail & active step highlighting
 * - Eligibility list staggered badge & row cascade
 * - Essential admission cards mask wipe (desktop) / smooth slide (mobile)
 * - Direct enquiry CTA halo scale bloom
 */
export function runAdmissionsAnimations(rootEl) {
  registerGSAP();
  initSharedScrollAnimations(rootEl);

  if (!rootEl || prefersReducedMotion()) return;

  const mm = gsap.matchMedia();
  const processWrap = rootEl.querySelector('.adm-process-wrap');
  const railFill = rootEl.querySelector('.adm-process-rail-fill');
  const stepRows = rootEl.querySelectorAll('.adm-step-row');
  const eligItems = rootEl.querySelectorAll('.adm-elig-item');
  const docsGrid = rootEl.querySelector('.adm-info-grid');
  const docCards = rootEl.querySelectorAll('.adm-info-card');
  const ctaBanner = rootEl.querySelector('.adm-cta-banner');
  const ctaHalo = rootEl.querySelector('.adm-cta-halo');

  // Vertical progress rail scrub for 5-step process
  if (processWrap && railFill) {
    gsap.to(railFill, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: processWrap,
        start: 'top 74%',
        end: 'bottom 66%',
        scrub: 0.65,
      },
    });
  }

  stepRows.forEach((row) => {
    ScrollTrigger.create({
      trigger: row,
      start: 'top 64%',
      end: 'bottom 36%',
      toggleClass: { targets: row, className: 'is-step-active' },
    });
  });

  mm.add('(min-width: 961px)', () => {
    if (eligItems.length) {
      gsap.from(eligItems, {
        x: 22,
        opacity: 0,
        duration: 0.56,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: rootEl.querySelector('.adm-elig-list'), start: 'top 86%', once: true },
      });
    }

    if (stepRows.length) {
      gsap.from(stepRows, {
        x: -20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: processWrap, start: 'top 86%', once: true },
      });
    }

    if (docsGrid && docCards.length) {
      gsap.from(docCards, {
        clipPath: 'inset(10% 0% 0% 0%)',
        y: 22,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: 'power4.out',
        clearProps: 'clipPath,transform,opacity',
        scrollTrigger: { trigger: docsGrid, start: 'top 86%', once: true },
      });
    }
  });

  mm.add('(max-width: 960px)', () => {
    if (eligItems.length) {
      gsap.from(eligItems, {
        y: 14,
        opacity: 0,
        duration: 0.48,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: rootEl.querySelector('.adm-elig-list'), start: 'top 90%', once: true },
      });
    }

    if (stepRows.length) {
      gsap.from(stepRows, {
        y: 16,
        opacity: 0,
        duration: 0.48,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: processWrap, start: 'top 90%', once: true },
      });
    }

    if (docsGrid && docCards.length) {
      gsap.from(docCards, {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: docsGrid, start: 'top 90%', once: true },
      });
    }
  });

  if (ctaBanner && ctaHalo) {
    gsap.fromTo(
      ctaHalo,
      { scale: 0.72, opacity: 0.4 },
      {
        scale: 1.15,
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: ctaBanner,
          start: 'top bottom',
          end: 'center center',
          scrub: 0.85,
        },
      }
    );
  }
}
