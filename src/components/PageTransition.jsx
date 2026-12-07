import { motion, useReducedMotion } from 'motion/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Editorial route-transition shell pairing a brief full-height Navy/Teal curtain wipe
 * and top hairline sweep without applying persistent transforms to the page wrapper.
 */
export default function PageTransition({ children }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0.01 }}
      animate={{ opacity: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => {
        ScrollTrigger.refresh();
      }}
    >
      {!reduceMotion && (
        <>
          <motion.div
            className="liquid-route-wave"
            aria-hidden="true"
            initial={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 0.96 }}
            animate={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 }}
            transition={{ duration: 0.44, ease: [0.77, 0, 0.175, 1] }}
          />
          <motion.div
            className="route-curtain-bar"
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: 0 }}
            transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
          />
        </>
      )}
      {children}
    </motion.div>
  );
}
