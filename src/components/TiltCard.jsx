import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';

/**
 * Interactive 3D perspective card tilt with subtle pointer radial glow.
 * Uses Motion values so hover tilt executes off React's render loop.
 */
export default function TiltCard({
  children,
  className = '',
  style,
  maxTilt = 6,
  glowColor = 'rgba(255, 255, 255, 0.14)',
}) {
  const cardRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });
  const sheenBg = useMotionTemplate`radial-gradient(circle at ${pointerX}% ${pointerY}%, ${glowColor}, transparent 60%)`;

  const handleMouseMove = (e) => {
    if (reduceMotion || !cardRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRotateY.set((px - 0.5) * maxTilt * 2);
    rawRotateX.set((0.5 - py) * maxTilt * 2);
    pointerX.set(px * 100);
    pointerY.set(py * 100);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    pointerX.set(50);
    pointerY.set(50);
  };

  return (
    <motion.div
      ref={cardRef}
      className={`tilt-card-shell ${className}`.trim()}
      style={{
        perspective: 1100,
        ...(reduceMotion ? {} : { rotateX, rotateY }),
        ...style,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {!reduceMotion && (
        <motion.span
          className="tilt-card-sheen"
          aria-hidden="true"
          style={{ background: sheenBg }}
        />
      )}
      {children}
    </motion.div>
  );
}
