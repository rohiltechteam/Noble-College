import gsap from 'gsap';
import { initSharedScrollAnimations, prefersReducedMotion, registerGSAP } from './sharedAnimations';

/**
 * Downloads Repository GSAP choreography:
 * Animates toolbar reveal and outer document list container safely so Motion `layout`
 * category filtering and search transitions remain completely smooth and conflict-free.
 */
export function runDownloadsAnimations(rootEl) {
  registerGSAP();
  initSharedScrollAnimations(rootEl);

  if (!rootEl || prefersReducedMotion()) return;

  const mm = gsap.matchMedia();
  const toolbar = rootEl.querySelector('.downloads-toolbar');
  const stage = rootEl.querySelector('.downloads-repo-stage');

  mm.add('(min-width: 961px)', () => {
    if (toolbar) {
      gsap.from(toolbar, {
        y: -14,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: toolbar, start: 'top 90%', once: true },
      });
    }

    if (stage) {
      gsap.from(stage, {
        y: 22,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: stage, start: 'top 88%', once: true },
      });
    }
  });

  mm.add('(max-width: 960px)', () => {
    if (stage) {
      gsap.from(stage, {
        y: 14,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: stage, start: 'top 92%', once: true },
      });
    }
  });
}
