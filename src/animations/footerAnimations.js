import gsap from 'gsap';
import { prefersReducedMotion, registerGSAP } from './sharedAnimations';

/**
 * Structured Deep Maroon Footer GSAP choreography scoped inside `gsap.context(..., footerRef)`:
 * - Staggered column headings + left-to-right underline draw + staggered links
 * - Contact block and bottom legal/copyright reveal
 */
export function runFooterAnimations(rootEl) {
  registerGSAP();
  if (!rootEl || prefersReducedMotion()) return;

  const mainRow = rootEl.querySelector('.footer-main-row');
  const colTitles = rootEl.querySelectorAll('.footer-col-title');
  const colLines = rootEl.querySelectorAll('.footer-col-line');
  const linkItems = rootEl.querySelectorAll('.footer-link-item');
  const contactRows = rootEl.querySelectorAll('.footer-contact-row');
  const legalLinks = rootEl.querySelectorAll('.footer-legal-link');
  const bottomBar = rootEl.querySelector('.footer-bottom-bar');

  if (mainRow) {
    if (colTitles.length) {
      gsap.from(colTitles, {
        y: 10,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: mainRow, start: 'top 92%', once: true },
      });
    }

    if (colLines.length) {
      gsap.fromTo(
        colLines,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.65,
          stagger: 0.08,
          delay: 0.06,
          ease: 'power3.out',
          transformOrigin: 'left center',
          clearProps: 'transform',
          scrollTrigger: { trigger: mainRow, start: 'top 92%', once: true },
        }
      );
    }

    if (linkItems.length) {
      gsap.from(linkItems, {
        y: 8,
        opacity: 0,
        duration: 0.42,
        stagger: 0.025,
        delay: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: mainRow, start: 'top 92%', once: true },
      });
    }

    if (contactRows.length) {
      gsap.from(contactRows, {
        y: 8,
        opacity: 0,
        duration: 0.45,
        stagger: 0.04,
        delay: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: mainRow, start: 'top 92%', once: true },
      });
    }
  }

  if (bottomBar && legalLinks.length) {
    gsap.from(legalLinks, {
      y: 6,
      opacity: 0,
      duration: 0.4,
      stagger: 0.04,
      delay: 0.1,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: bottomBar, start: 'top 98%', once: true },
    });
  }
}
