import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

/**
 * Editorial blur-morph rotating institutional kicker phrase.
 * Falls back immediately to the primary static phrase under `prefers-reduced-motion`.
 */
export default function MorphingKicker({
  phrases = [],
  intervalMs = 3400,
  className = '',
}) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion || phrases.length <= 1) return undefined;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs, phrases.length, reduceMotion]);

  if (!phrases.length) return null;

  if (reduceMotion) {
    return <span className={`morph-kicker-text ${className}`.trim()}>{phrases[0]}</span>;
  }

  return (
    <span className={`morph-kicker-shell ${className}`.trim()} aria-live="off">
      <AnimatePresence mode="wait">
        <motion.span
          key={phrases[index]}
          initial={{ opacity: 0, y: 7, filter: 'blur(3px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -7, filter: 'blur(3px)' }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="morph-kicker-text"
        >
          {phrases[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
