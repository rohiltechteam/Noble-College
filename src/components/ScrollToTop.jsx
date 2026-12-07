import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

const RING_CIRCUMFERENCE = 138.2;

/**
 * Combines route scroll-reset (plus hash target scrolling), global scroll-progress
 * hairline, and animated back-to-top ring button.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const timer = window.setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 140);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    setProgress(0);
    setVisible(false);
    return undefined;
  }, [pathname, hash]);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
      setProgress(ratio);
      setVisible(scrollTop > 360);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div
        className="scroll-line"
        aria-hidden="true"
        style={{ transform: `scaleX(${progress})` }}
      />

      <AnimatePresence>
        {visible && (
          <motion.button
            type="button"
            className="back-top"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 18, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.9 }}
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <svg className="ring-svg" viewBox="0 0 50 50" aria-hidden="true">
              <circle
                cx="25"
                cy="25"
                r="22"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="2"
              />
              <circle
                cx="25"
                cy="25"
                r="22"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={RING_CIRCUMFERENCE * (1 - progress)}
              />
            </svg>
            <ArrowUp size={17} strokeWidth={2} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
