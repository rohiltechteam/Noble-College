import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initSharedScrollAnimations, prefersReducedMotion, registerGSAP } from './sharedAnimations';

/**
 * Infrastructure-page GSAP choreography:
 * - Scroll-linked active chapter index & scrubbed vertical progress rail
 * - Scroll-controlled sticky cinema expansion (scale 0.93 -> 1.03)
 * - Outer carousel wrapper entrance (keeping Motion slide/drag inside CinematicCarousel clean)
 * - Alternating library resource card slides + closing full-width campus parallax backdrop
 */
export function runInfrastructureAnimations(rootEl, onChapterActive) {
  registerGSAP();
  initSharedScrollAnimations(rootEl);

  if (!rootEl) return;

  const chapters = rootEl.querySelectorAll('.infra-chapter');
  chapters.forEach((chapter, idx) => {
    ScrollTrigger.create({
      trigger: chapter,
      start: 'top 52%',
      end: 'bottom 48%',
      refreshPriority: 1,
      onEnter: () => onChapterActive(idx),
      onEnterBack: () => onChapterActive(idx),
    });
  });

  if (prefersReducedMotion()) return;

  const mm = gsap.matchMedia();
  const chaptersWrap = rootEl.querySelector('.infra-chapters-wrap');
  const railFill = rootEl.querySelector('.infra-rail-fill');
  const cinema = rootEl.querySelector('.infra-cinema');
  const carouselStage = rootEl.querySelector('.infra-fac-carousel-stage');
  const libGrid = rootEl.querySelector('.infra-lib-grid');
  const libCards = rootEl.querySelectorAll('.infra-lib-card');
  const ctaImg = rootEl.querySelector('.infra-cta-backdrop img');

  if (chaptersWrap && railFill) {
    gsap.fromTo(
      railFill,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: chaptersWrap,
          start: 'top 68%',
          end: 'bottom 60%',
          scrub: 0.65,
        },
      }
    );
  }

  mm.add('(min-width: 961px)', () => {
    if (cinema && chaptersWrap) {
      gsap.fromTo(
        cinema,
        { scale: 0.92 },
        {
          scale: 1.02,
          ease: 'none',
          scrollTrigger: {
            trigger: chaptersWrap,
            start: 'top 78%',
            end: 'bottom 50%',
            scrub: 0.75,
          },
        }
      );
    }

    if (carouselStage) {
      gsap.from(carouselStage, {
        x: 36,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: carouselStage, start: 'top 83%', once: true },
      });
    }

    if (libGrid && libCards.length) {
      gsap.from(libCards, {
        x: (idx) => (idx % 2 === 0 ? -32 : 32),
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: libGrid, start: 'top 84%', once: true },
      });
    }

    if (ctaImg) {
      gsap.to(ctaImg, {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: ctaImg.closest('section') || ctaImg,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.85,
        },
      });
    }
  });

  mm.add('(max-width: 960px)', () => {
    if (carouselStage) {
      gsap.from(carouselStage, {
        y: 18,
        opacity: 0,
        duration: 0.55,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: carouselStage, start: 'top 88%', once: true },
      });
    }

    if (libGrid && libCards.length) {
      gsap.from(libCards, {
        y: 16,
        opacity: 0,
        duration: 0.52,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: libGrid, start: 'top 88%', once: true },
      });
    }
  });
}
