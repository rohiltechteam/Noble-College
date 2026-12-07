import gsap from 'gsap';
import { initSharedScrollAnimations, prefersReducedMotion, registerGSAP } from './sharedAnimations';

/**
 * Campus-Life responsive GSAP choreography:
 * - Desktop (>=1025px): Horizontal timeline pin + scrub + synced progress bar fill
 * - Mobile/Tablet (<=1024px): Scroll-triggered staggered card entrance over touch-snap track
 * - Clubs wrapper lateral slide (safe alongside Motion filter layout transitions)
 * - Editorial clip-path curtains + zoom-settle on Campus Gallery
 */
export function runStudentLifeAnimations(rootEl) {
  registerGSAP();
  initSharedScrollAnimations(rootEl);

  if (!rootEl || prefersReducedMotion()) return;

  const pinWrap = rootEl.querySelector('#timeline-pin');
  const track = rootEl.querySelector('#timeline-track');
  const progressFill = rootEl.querySelector('.timeline-progress-fill');
  const supportGrid = rootEl.querySelector('.sl-support-grid');
  const supportCards = rootEl.querySelectorAll('.sl-support-card');
  const galleryGrid = rootEl.querySelector('.campus-gallery-grid');
  const galleryCards = rootEl.querySelectorAll('.campus-gallery-card');
  const mm = gsap.matchMedia();

  if (pinWrap && track) {
    mm.add('(min-width: 1025px)', () => {
      const scrollDistance = () => Math.max(0, track.scrollWidth - pinWrap.clientWidth + 80);
      if (scrollDistance() <= 0) return undefined;

      const tween = gsap.to(track, {
        x: () => -scrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinWrap,
          start: 'top 108px',
          end: () => `+=${scrollDistance() + 180}`,
          scrub: 0.85,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          refreshPriority: 1,
          invalidateOnRefresh: true,
        },
      });

      const barTween = progressFill
        ? gsap.fromTo(
            progressFill,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: pinWrap,
                start: 'top 108px',
                end: () => `+=${scrollDistance() + 180}`,
                scrub: 0.85,
                invalidateOnRefresh: true,
              },
            }
          )
        : null;

      return () => {
        tween.kill();
        if (barTween) barTween.kill();
        gsap.set(track, { clearProps: 'transform' });
      };
    });

    mm.add('(max-width: 1024px)', () => {
      const cards = track.querySelectorAll('.timeline-card');
      if (cards.length) {
        gsap.from(cards, {
          y: 14,
          opacity: 0,
          duration: 0.48,
          stagger: 0.055,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: track,
            start: 'top 90%',
            once: true,
          },
        });
      }
    });
  }

  mm.add('(min-width: 961px)', () => {
    if (galleryGrid && galleryCards.length) {
      galleryCards.forEach((card, idx) => {
        const img = card.querySelector('img');
        gsap.from(card, {
          clipPath: 'inset(100% 0% 0% 0%)',
          y: 34,
          duration: 0.92,
          delay: (idx % 2) * 0.12,
          ease: 'power4.out',
          clearProps: 'clipPath,transform',
          scrollTrigger: { trigger: card, start: 'top 84%', once: true },
        });
        if (img) {
          gsap.from(img, {
            scale: 1.16,
            duration: 1.2,
            delay: (idx % 2) * 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: card, start: 'top 84%', once: true },
          });
        }
      });
    }
  });

  mm.add('(max-width: 960px)', () => {
    if (galleryGrid && galleryCards.length) {
      gsap.from(galleryCards, {
        y: 16,
        opacity: 0,
        duration: 0.52,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: galleryGrid, start: 'top 90%', once: true },
      });
    }
  });

  if (supportGrid && supportCards.length) {
    gsap.from(supportCards, {
      y: 16,
      opacity: 0,
      duration: 0.55,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: supportGrid, start: 'top 88%', once: true },
    });
  }
}
