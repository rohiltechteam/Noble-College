import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../animations/sharedAnimations';

/**
 * Lightweight animated particle / constellation network overlay tuned for Navy/Teal surfaces.
 * Automatically pauses offscreen via IntersectionObserver and reduces node density on small screens.
 */
export default function AmbientParticles({
  className = '',
  tone = 'light',
  density = 26,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined' || prefersReducedMotion()) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const isSmall = window.matchMedia('(max-width: 768px)').matches;
    const count = isSmall ? Math.min(12, Math.round(density * 0.45)) : density;
    const maxDist = isSmall ? 95 : 135;

    const nodes = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00028,
      vy: (Math.random() - 0.5) * 0.00028,
      r: 1.4 + Math.random() * 1.4,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    let strokeRgb = tone === 'dark-ink' ? '11, 29, 70' : '126, 212, 216';
    let dotRgb = tone === 'dark-ink' ? '7, 91, 96' : '255, 255, 255';

    const syncThemeColors = () => {
      if (tone !== 'adaptive') return;
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      strokeRgb = isDark ? '126, 212, 216' : '7, 91, 96';
      dotRgb = isDark ? '255, 255, 255' : '11, 29, 70';
    };
    syncThemeColors();

    const mo = new MutationObserver(syncThemeColors);
    if (tone === 'adaptive') {
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    }

    const draw = () => {
      if (isVisible && width > 0 && height > 0) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > 1) n.vx *= -1;
          if (n.y < 0 || n.y > 1) n.vy *= -1;
        }

        for (let i = 0; i < nodes.length; i += 1) {
          const ax = nodes[i].x * width;
          const ay = nodes[i].y * height;

          for (let j = i + 1; j < nodes.length; j += 1) {
            const bx = nodes[j].x * width;
            const by = nodes[j].y * height;
            const dist = Math.hypot(ax - bx, ay - by);
            if (dist < maxDist) {
              const alpha = (1 - dist / maxDist) * 0.24;
              ctx.strokeStyle = `rgba(${strokeRgb}, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(ax, ay);
              ctx.lineTo(bx, by);
              ctx.stroke();
            }
          }

          ctx.fillStyle = `rgba(${dotRgb}, 0.45)`;
          ctx.beginPath();
          ctx.arc(ax, ay, nodes[i].r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
    };
  }, [density, tone]);

  return <canvas ref={canvasRef} className={`ambient-particles-canvas ${className}`.trim()} aria-hidden="true" />;
}
