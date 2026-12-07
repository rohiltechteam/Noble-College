import { useEffect, useRef, useState } from 'react';

/**
 * Refined architectural minimal interactive cursor (desktop fine pointer only):
 * - Crisp core dot tracks the native pointer without lag
 * - Thin 1px geometric ring smoothly trails without halo glow or heavy blur
 * - Subtle ring expansion on links/buttons/cards and tactile snap on click
 * - Adapts automatically between Light surfaces (Navy/Teal) and Brand/Dark surfaces
 */
export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCapability = () => {
      setEnabled(finePointer.matches && !reduceMotion.matches);
    };
    syncCapability();

    finePointer.addEventListener('change', syncCapability);
    reduceMotion.addEventListener('change', syncCapability);
    return () => {
      finePointer.removeEventListener('change', syncCapability);
      reduceMotion.removeEventListener('change', syncCapability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return undefined;

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let visible = false;
    let interactive = false;
    let onBrandSurface = false;
    let pressed = false;
    let rafId = 0;

    const updateSurfaceTone = (el) => {
      const isDarkDoc = document.documentElement.getAttribute('data-theme') === 'dark';
      const inDarkBand = Boolean(
        el?.closest?.('.band-navy, .band-teal, .site-header, .site-footer, .mobile-drawer')
      );
      const nextSurface = isDarkDoc || inDarkBand;
      if (nextSurface !== onBrandSurface) {
        onBrandSurface = nextSurface;
        ring.classList.toggle('is-light-ink', onBrandSurface);
        dot.classList.toggle('is-light-ink', onBrandSurface);
      }
    };

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        curX = targetX;
        curY = targetY;
        ring.style.opacity = '1';
        dot.style.opacity = '1';
      }
      updateSurfaceTone(e.target);

      const hoverTarget = e.target?.closest?.(
        'a, button, input, select, textarea, .tilt-card-shell, [role="tab"]'
      );
      const nextInteractive = Boolean(hoverTarget);
      if (nextInteractive !== interactive) {
        interactive = nextInteractive;
        ring.classList.toggle('is-interactive', interactive);
        dot.classList.toggle('is-interactive', interactive);
      }
    };

    const onDown = () => {
      pressed = true;
      ring.classList.add('is-pressed');
      dot.classList.add('is-pressed');
    };

    const onUp = () => {
      pressed = false;
      ring.classList.remove('is-pressed');
      dot.classList.remove('is-pressed');
    };

    const onLeave = () => {
      visible = false;
      ring.style.opacity = '0';
      dot.style.opacity = '0';
      if (pressed) onUp();
    };

    const tick = () => {
      curX += (targetX - curX) * 0.28;
      curY += (targetY - curY) * 0.28;
      ring.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <span ref={ringRef} className="minimal-cursor-ring" aria-hidden="true" />
      <span ref={dotRef} className="minimal-cursor-dot" aria-hidden="true" />
    </>
  );
}
