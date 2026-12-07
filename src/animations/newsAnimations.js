import gsap from 'gsap';
import { initSharedScrollAnimations, prefersReducedMotion, registerGSAP } from './sharedAnimations';

/**
 * News & Events and Dispatch Detail GSAP choreography:
 * - NewsEvents: Toolbar slide + outer grid entrance (Motion handles category card transitions)
 *   + initial editorial media curtain wipe.
 * - NewsEventDetail: Fixed reading progress bar scrubbed over article body + staggered body paragraphs.
 */
export function runNewsAnimations(rootEl) {
  registerGSAP();
  initSharedScrollAnimations(rootEl);

  if (!rootEl || prefersReducedMotion()) return;

  const mm = gsap.matchMedia();

  // NewsEvents elements
  const toolbar = rootEl.querySelector('.news-toolbar-row');
  const newsStage = rootEl.querySelector('.news-grid-stage');
  const newsMedia = rootEl.querySelectorAll('.news-grid-stage .news-card-media');

  // NewsEventDetail elements
  const readingBar = rootEl.querySelector('.reading-progress-bar');
  const articleBody = rootEl.querySelector('.news-article-body');
  const articleParas = rootEl.querySelectorAll('.news-detail-para');
  const articleFooter = rootEl.querySelector('.news-detail-footer');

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

    if (newsStage) {
      gsap.from(newsStage, {
        y: 26,
        opacity: 0,
        duration: 0.78,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: newsStage, start: 'top 86%', once: true },
      });
    }

    if (newsMedia.length) {
      newsMedia.forEach((frame, idx) => {
        gsap.from(frame, {
          clipPath: 'inset(0% 100% 0% 0%)',
          duration: 0.9,
          delay: (idx % 3) * 0.08,
          ease: 'power4.out',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: newsStage || frame, start: 'top 86%', once: true },
        });
      });
    }
  });

  mm.add('(max-width: 960px)', () => {
    if (newsStage) {
      gsap.from(newsStage, {
        y: 16,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: newsStage, start: 'top 92%', once: true },
      });
    }
  });

  // Shared News Detail Reading Progress Bar + Paragraphs Stagger
  if (readingBar && articleBody) {
    gsap.fromTo(
      readingBar,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: articleBody,
          start: 'top 25%',
          end: 'bottom 80%',
          scrub: 0.4,
        },
      }
    );
  }

  if (articleBody && articleParas.length) {
    gsap.from(articleParas, {
      y: 14,
      opacity: 0,
      duration: 0.55,
      stagger: 0.09,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: articleBody, start: 'top 88%', once: true },
    });
  }

  if (articleFooter) {
    gsap.from(articleFooter, {
      y: 16,
      opacity: 0,
      duration: 0.55,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: articleFooter, start: 'top 94%', once: true },
    });
  }
}
