import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import '../styles/carousel.css';

/**
 * Accessible, touch-swipe & drag enabled Carousel driven cleanly by Motion.
 * Adapts visible slides responsively (3 desktop / 2 tablet / 1.15 peek mobile) without
 * external carousel dependencies and avoids automatic slide jumps while reading.
 */
export default function CinematicCarousel({
  items = [],
  renderItem,
  ariaLabel = 'Interactive Showcase Carousel',
  desktopCols = 3,
}) {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(desktopCols);
  const [stepPx, setStepPx] = useState(0);

  const measureLayout = useCallback(() => {
    if (typeof window === 'undefined') return;
    const width = window.innerWidth;
    const cols = width <= 640 ? 1 : width <= 1024 ? Math.min(2, desktopCols) : desktopCols;
    setVisibleCount(cols);

    const track = trackRef.current;
    if (!track || !track.children.length) return;
    const firstSlide = track.children[0];
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || '20') || 20;
    setStepPx(firstSlide.offsetWidth + gap);
  }, [desktopCols]);

  useEffect(() => {
    measureLayout();
    window.addEventListener('resize', measureLayout, { passive: true });
    return () => window.removeEventListener('resize', measureLayout);
  }, [measureLayout, items.length]);

  const maxIndex = Math.max(0, items.length - visibleCount);

  useEffect(() => {
    setActiveIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const goTo = (nextIdx) => {
    setActiveIndex(Math.max(0, Math.min(maxIndex, nextIdx)));
  };

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      goTo(activeIndex + 1);
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      goTo(activeIndex - 1);
    }
  };

  if (!items.length) return null;

  const translateX = -(activeIndex * stepPx);
  const totalStops = maxIndex + 1;

  return (
    <div
      className={`cc-root cc-cols-${desktopCols}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <div className="cc-viewport">
        <motion.div
          ref={trackRef}
          className="cc-track"
          animate={{ x: translateX }}
          transition={
            reduceMotion
              ? { duration: 0.01 }
              : { type: 'spring', stiffness: 280, damping: 32, mass: 0.7 }
          }
          drag={reduceMotion || maxIndex === 0 ? false : 'x'}
          dragConstraints={{ left: -(maxIndex * stepPx), right: 0 }}
          dragElastic={0.14}
          onDragEnd={handleDragEnd}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') goTo(activeIndex + 1);
            if (e.key === 'ArrowLeft') goTo(activeIndex - 1);
          }}
        >
          {items.map((item, idx) => {
            const isInFocus = idx >= activeIndex && idx < activeIndex + visibleCount;
            return (
              <div
                key={item.id || item.key || item.title || idx}
                className={`cc-slide${isInFocus ? '' : ' is-dimmed'}`}
              >
                {renderItem(item, idx, isInFocus)}
              </div>
            );
          })}
        </motion.div>
      </div>

      {totalStops > 1 && (
        <div className="cc-controls-bar">
          <div className="cc-indicators" role="tablist" aria-label="Carousel slides">
            {Array.from({ length: totalStops }, (_, stopIdx) => (
              <button
                key={stopIdx}
                type="button"
                role="tab"
                aria-selected={activeIndex === stopIdx}
                aria-label={`View group ${stopIdx + 1} of ${totalStops}`}
                className={`cc-dot${activeIndex === stopIdx ? ' is-active' : ''}`}
                onClick={() => goTo(stopIdx)}
              />
            ))}
          </div>

          <div className="cc-nav-group">
            <span className="cc-counter" aria-live="polite">
              {String(activeIndex + 1).padStart(2, '0')} / {String(totalStops).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="cc-nav-btn"
              onClick={() => goTo(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous items"
            >
              <ArrowLeft size={17} strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="cc-nav-btn"
              onClick={() => goTo(activeIndex + 1)}
              disabled={activeIndex >= maxIndex}
              aria-label="Next items"
            >
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
