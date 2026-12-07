import gsap from 'gsap';
import { initSharedScrollAnimations, prefersReducedMotion, registerGSAP } from './sharedAnimations';

/**
 * Academics-page responsive GSAP choreography:
 * - Perspective degree-list entry cascade (desktop rotateX vs touch lateral slide)
 * - Stream summary column stagger
 * - Pedagogy stamp index pops
 * - Syllabus / Calendar editorial cards mask reveal
 */
export function runAcademicsAnimations(rootEl) {
  registerGSAP();
  initSharedScrollAnimations(rootEl);

  if (!rootEl || prefersReducedMotion()) return;

  const mm = gsap.matchMedia();
  const navBar = rootEl.querySelector('.academics-nav-bar');
  const degreeList = rootEl.querySelector('.degree-list');
  const degreeRows = rootEl.querySelectorAll('.degree-row');
  const ribbon = rootEl.querySelector('.course-count-ribbon');
  const streamCols = rootEl.querySelectorAll('.course-stream-col');
  const facultyList = rootEl.querySelector('#faculty');
  const facultyItems = rootEl.querySelectorAll('#faculty .honour-item');
  const facultyIdxBadges = rootEl.querySelectorAll('#faculty .honour-idx');
  const docGrid = rootEl.querySelector('.acad-docs-grid');
  const docCards = rootEl.querySelectorAll('.acad-doc-card');

  mm.add('(min-width: 961px)', () => {
    if (navBar) {
      gsap.from(navBar, {
        y: -16,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: navBar, start: 'top 88%', once: true },
      });
    }

    if (degreeList && degreeRows.length) {
      gsap.from(degreeRows, {
        transformPerspective: 860,
        rotateX: 12,
        x: -22,
        opacity: 0,
        duration: 0.68,
        stagger: 0.065,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: degreeList, start: 'top 86%', once: true },
      });
    }

    if (docGrid && docCards.length) {
      gsap.from(docCards, {
        clipPath: 'inset(12% 0% 0% 0%)',
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power4.out',
        clearProps: 'clipPath,transform,opacity',
        scrollTrigger: { trigger: docGrid, start: 'top 86%', once: true },
      });
    }
  });

  mm.add('(max-width: 960px)', () => {
    if (degreeList && degreeRows.length) {
      gsap.from(degreeRows, {
        x: -14,
        opacity: 0,
        duration: 0.48,
        stagger: 0.045,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: degreeList, start: 'top 90%', once: true },
      });
    }

    if (docGrid && docCards.length) {
      gsap.from(docCards, {
        y: 16,
        opacity: 0,
        duration: 0.52,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: docGrid, start: 'top 90%', once: true },
      });
    }
  });

  // SHARED: Stream Breakdown Columns & Pedagogy Index Badges
  if (ribbon && streamCols.length) {
    gsap.from(streamCols, {
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: ribbon, start: 'top 88%', once: true },
    });
  }

  if (facultyList && facultyItems.length) {
    gsap.from(facultyItems, {
      x: 20,
      opacity: 0,
      duration: 0.58,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: facultyList, start: 'top 86%', once: true },
    });
  }

  if (facultyList && facultyIdxBadges.length) {
    gsap.from(facultyIdxBadges, {
      scale: 0.65,
      opacity: 0,
      duration: 0.5,
      stagger: 0.09,
      delay: 0.12,
      ease: 'back.out(1.6)',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: facultyList, start: 'top 86%', once: true },
    });
  }
}
