import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { prefersReducedMotion, registerGSAP } from '../animations/sharedAnimations';
import OptimizedImage from './OptimizedImage';
import SplitText from './SplitText';

const HERO_SLIDES = [
  {
    id: 'welcome',
    eyebrow: 'WELCOME TO NOBLE COLLEGE',
    headingSegments: ['Your ', { text: 'Future', em: true }, ' Starts Here.'],
    headingPlain: 'Your Future Starts Here.',
    description:
      'Discover academic opportunities, develop your skills and build a strong foundation for your future.',
    primaryCta: { label: 'Explore Programmes', to: '/academics' },
    secondaryCta: { label: 'Apply Now', to: '/apply' },
    image: {
      name: 'campus-avenue-building',
      width: 1408,
      height: 1056,
      alt: 'Tree-lined Noble College campus avenue leading to the main academic building with students in Palavanatham, Aruppukottai',
    },
    kenBurnsPan: -1.4,
  },
  {
    id: 'academic-excellence',
    eyebrow: 'QUALITY EDUCATION',
    headingSegments: ['Learn. ', { text: 'Explore.', em: true }, ' Achieve.'],
    headingPlain: 'Learn. Explore. Achieve.',
    description:
      'Discover academic opportunities across Arts and Science programmes.',
    primaryCta: { label: 'Explore Programmes', to: '/academics' },
    secondaryCta: { label: 'Apply Now', to: '/apply' },
    image: {
      name: 'infrastructure-lab',
      width: 1376,
      height: 768,
      alt: 'Noble College students conducting laboratory practicals inside campus science facility',
    },
    kenBurnsPan: 1.4,
  },
  {
    id: 'campus-life',
    eyebrow: 'CAMPUS EXPERIENCE',
    headingSegments: ['More Than Just ', { text: 'Education.', em: true }],
    headingPlain: 'More Than Just Education.',
    description:
      'Experience learning, student activities, cultural events and campus opportunities.',
    primaryCta: { label: 'Campus Life', to: '/campus-life' },
    secondaryCta: { label: 'Apply Now', to: '/apply' },
    image: {
      name: 'student-life',
      width: 1200,
      height: 896,
      alt: 'Male and female students collaborating outdoors on Noble College campus',
    },
    kenBurnsPan: -1.2,
  },
  {
    id: 'student-development',
    eyebrow: 'BUILD YOUR FUTURE',
    headingSegments: ['Skills. Knowledge. ', { text: 'Confidence.', em: true }],
    headingPlain: 'Skills. Knowledge. Confidence.',
    description:
      'Develop your potential through academic learning and extracurricular activities.',
    primaryCta: { label: 'Explore Programmes', to: '/academics' },
    secondaryCta: { label: 'Apply Now', to: '/apply' },
    image: {
      name: 'infrastructure-hall',
      width: 1376,
      height: 768,
      alt: 'Noble College seminar hall supporting lectures, cultural activities, and student development',
    },
    kenBurnsPan: 1.2,
  },
];

const AUTOPLAY_MS = 5000;

/**
 * Alternating 4-point diagonal mask coordinates so GSAP interpolates
 * slanted edges smoothly without snapping or aspect ratio artifacts.
 */
function getDiagonalClipFrom(transitionCount, direction) {
  const forward = direction >= 0;
  const alt = transitionCount % 2 === 0;

  if (forward) {
    return alt
      ? 'polygon(100% 0%, 100% 0%, 100% 100%, 124% 100%)'
      : 'polygon(0% 0%, 0% 0%, -24% 100%, 0% 100%)';
  }
  return alt
    ? 'polygon(0% 0%, 0% 0%, -24% 100%, 0% 100%)'
    : 'polygon(100% 0%, 100% 0%, 100% 100%, 124% 100%)';
}

const FULL_CLIP = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';

/**
 * Homepage-scoped Section 1: Cinematic Full-Width Hero Carousel.
 * 4 slides, 5s autoplay with infinite loop, hover/focus pause, mobile swipe,
 * crossfade + alternating diagonal clip-path masks, Ken Burns zoom + pan,
 * scroll-linked background parallax, smooth outgoing text exit, and
 * choreographed incoming text + progress indicator timelines.
 */
export default function HeroCarousel() {
  const rootRef = useRef(null);
  const outgoingRef = useRef(null);
  const outgoingContentRef = useRef(null);
  const incomingRef = useRef(null);
  const incomingImgRef = useRef(null);
  const contentRef = useRef(null);
  const progressFillRef = useRef(null);
  const dotProgressRef = useRef(null);
  const swipeStartX = useRef(null);
  const transitionStepRef = useRef(0);

  const [slideState, setSlideState] = useState({
    active: 0,
    prev: null,
    direction: 1,
    step: 0,
  });
  const [isPaused, setIsPaused] = useState(false);
  const reducedMotion = prefersReducedMotion();

  const navigateSlide = useCallback((targetIndex, explicitDir = null) => {
    setSlideState((curr) => {
      const total = HERO_SLIDES.length;
      const normalized = ((targetIndex % total) + total) % total;
      if (normalized === curr.active) return curr;

      const inferredDir =
        explicitDir !== null
          ? explicitDir
          : normalized > curr.active || (curr.active === total - 1 && normalized === 0)
            ? 1
            : -1;

      const nextStep = transitionStepRef.current + 1;
      transitionStepRef.current = nextStep;

      return {
        active: normalized,
        prev: curr.active,
        direction: inferredDir,
        step: nextStep,
      };
    });
  }, []);

  const goNext = useCallback(() => {
    navigateSlide(slideState.active + 1, 1);
  }, [navigateSlide, slideState.active]);

  const goPrev = useCallback(() => {
    navigateSlide(slideState.active - 1, -1);
  }, [navigateSlide, slideState.active]);

  // 5-second infinite autoplay; pause on hover, focus, hidden tab, or reduced motion
  useEffect(() => {
    if (reducedMotion || isPaused) return undefined;

    const timerId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        goNext();
      }
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timerId);
  }, [reducedMotion, isPaused, goNext]);

  // Subtle GPU-friendly background parallax on scroll
  useLayoutEffect(() => {
    if (reducedMotion) return undefined;
    registerGSAP();

    const root = rootRef.current;
    if (!root) return undefined;

    const ctx = gsap.context(() => {
      const parallaxTargets = root.querySelectorAll('.hero-slide-parallax');
      if (!parallaxTargets.length) return;

      gsap.fromTo(
        parallaxTargets,
        { yPercent: -3 },
        {
          yPercent: 9,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, [reducedMotion, slideState.active, slideState.prev]);

  // Coordinated GSAP slide choreography: outgoing exit, diagonal mask + crossfade, Ken Burns, staggered text
  useLayoutEffect(() => {
    if (reducedMotion) return undefined;
    const root = rootRef.current;
    if (!root) return undefined;

    const isTransition = slideState.prev !== null;

    const ctx = gsap.context(() => {
      const slideTl = gsap.timeline();

      // 1. Smooth exit animation for previous slide's text & layer
      if (isTransition && outgoingRef.current) {
        if (outgoingContentRef.current) {
          const outNodes = outgoingContentRef.current.querySelectorAll(
            '.hero-slide-eyebrow, .hero-slide-title, .hero-slide-desc, .hero-slide-actions'
          );
          slideTl.to(
            outNodes,
            {
              y: -14,
              opacity: 0,
              duration: 0.34,
              stagger: 0.04,
              ease: 'power2.in',
            },
            0
          );
        }

        slideTl.fromTo(
          outgoingRef.current,
          { scale: 1, opacity: 1 },
          {
            scale: 0.965,
            opacity: 0,
            duration: 0.92,
            ease: 'power3.inOut',
          },
          0.08
        );
      }

      // 2. Incoming slide alternating diagonal mask reveal + smooth crossfade
      if (incomingRef.current) {
        if (isTransition) {
          const startClip = getDiagonalClipFrom(slideState.step, slideState.direction);
          slideTl.fromTo(
            incomingRef.current,
            { clipPath: startClip, opacity: 0.45 },
            {
              clipPath: FULL_CLIP,
              opacity: 1,
              duration: 0.95,
              ease: 'power4.inOut',
              clearProps: 'clipPath,opacity',
            },
            0.06
          );
        } else {
          gsap.set(incomingRef.current, { opacity: 1, clipPath: FULL_CLIP });
        }
      }

      // 3. Subtle continuous Ken Burns zoom + gentle lateral drift
      if (incomingImgRef.current) {
        const panX = HERO_SLIDES[slideState.active].kenBurnsPan || 0;
        gsap.fromTo(
          incomingImgRef.current,
          { scale: 1.0, xPercent: 0 },
          {
            scale: 1.068,
            xPercent: panX,
            duration: AUTOPLAY_MS / 1000 + 0.9,
            ease: 'none',
          }
        );
      }

      // 4. Staggered text entrance: Eyebrow -> Heading words -> Underline -> Description -> Sequential CTAs
      if (contentRef.current) {
        const eyebrow = contentRef.current.querySelector('.hero-slide-eyebrow');
        const words = contentRef.current.querySelectorAll('.hero-slide-title .split-unit');
        const underline = contentRef.current.querySelector('.hero-slide-title .split-em-underline');
        const descLines = contentRef.current.querySelectorAll('.hero-desc-line .split-unit');
        const ctas = contentRef.current.querySelectorAll('.hero-slide-cta-item');

        const baseOffset = isTransition ? 0.24 : 0.14;

        if (eyebrow) {
          slideTl.fromTo(
            eyebrow,
            { x: -16, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.46, ease: 'power3.out', clearProps: 'transform,opacity' },
            baseOffset
          );
        }

        if (words.length) {
          slideTl.fromTo(
            words,
            { yPercent: 112, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.68,
              stagger: 0.055,
              ease: 'power4.out',
              clearProps: 'transform,opacity',
            },
            baseOffset + 0.08
          );
        }

        if (underline) {
          slideTl.fromTo(
            underline,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.56, ease: 'power3.out', clearProps: 'transform' },
            baseOffset + 0.34
          );
        }

        if (descLines.length) {
          slideTl.fromTo(
            descLines,
            { yPercent: 100, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.6,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            baseOffset + 0.26
          );
        }

        if (ctas.length) {
          slideTl.fromTo(
            ctas,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.48,
              stagger: 0.11,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            baseOffset + 0.38
          );
        }
      }
    }, root);

    return () => ctx.revert();
  }, [slideState.active, slideState.prev, slideState.direction, slideState.step, reducedMotion]);

  // Progress bar inside active pill + bottom hairline synced to 5s autoplay and hover pause
  useEffect(() => {
    const targets = [progressFillRef.current, dotProgressRef.current].filter(Boolean);
    if (!targets.length || reducedMotion) return undefined;

    const tween = gsap.fromTo(
      targets,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: AUTOPLAY_MS / 1000,
        ease: 'none',
      }
    );
    if (isPaused) tween.pause();

    return () => tween.kill();
  }, [slideState.active, reducedMotion]);

  useEffect(() => {
    const targets = [progressFillRef.current, dotProgressRef.current].filter(Boolean);
    if (!targets.length || reducedMotion) return;

    targets.forEach((el) => {
      gsap.getTweensOf(el).forEach((tw) => {
        if (isPaused) tw.pause();
        else tw.resume();
      });
    });
  }, [isPaused, reducedMotion]);

  // Clear outgoing layer once transition completes so DOM remains light
  useEffect(() => {
    if (slideState.prev === null) return undefined;
    const clearId = window.setTimeout(() => {
      setSlideState((curr) => (curr.prev !== null ? { ...curr, prev: null } : curr));
    }, reducedMotion ? 50 : 1020);
    return () => window.clearTimeout(clearId);
  }, [slideState.active, slideState.prev, reducedMotion]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  const handleTouchStart = (e) => {
    swipeStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e) => {
    setIsPaused(false);
    if (swipeStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  const activeIdx = slideState.active;
  const activeSlide = HERO_SLIDES[activeIdx];
  const prevSlide =
    slideState.prev !== null && slideState.prev !== activeIdx
      ? HERO_SLIDES[slideState.prev]
      : null;

  return (
    <section
      ref={rootRef}
      className="hero-carousel"
      aria-roledescription="carousel"
      aria-label="Noble College Showcase Carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Outgoing Slide Layer (smooth crossfade + outgoing text exit) */}
      {prevSlide && (
        <div
          key={`out-${prevSlide.id}`}
          ref={outgoingRef}
          className="hero-slide hero-slide--outgoing"
          aria-hidden="true"
        >
          <div className="hero-slide-media">
            <div className="hero-slide-parallax">
              <OptimizedImage
                name={prevSlide.image.name}
                alt=""
                className={`hero-slide-img hero-slide-img--${prevSlide.id}`}
                width={prevSlide.image.width}
                height={prevSlide.image.height}
                sizes="100vw"
              />
            </div>
            <div className="hero-slide-scrim" />
          </div>
          <div className="container hero-slide-inner">
            <div ref={outgoingContentRef} className="hero-slide-content">
              <span className="hero-slide-eyebrow">{prevSlide.eyebrow}</span>
              <p className="hero-slide-title">{prevSlide.headingPlain}</p>
              <p className="hero-slide-desc">{prevSlide.description}</p>
              <div className="hero-slide-actions">
                <span className="btn btn-primary">{prevSlide.primaryCta.label}</span>
                <span className="btn btn-light">{prevSlide.secondaryCta.label}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Active Incoming Slide Layer */}
      <div
        ref={incomingRef}
        key={activeSlide.id}
        className="hero-slide hero-slide--active"
        role="group"
        aria-roledescription="slide"
        aria-label={`Slide ${activeIdx + 1} of ${HERO_SLIDES.length}: ${activeSlide.headingPlain}`}
      >
        <div className="hero-slide-media">
          <div className="hero-slide-parallax">
            <div ref={incomingImgRef} className="hero-slide-kenburns">
              <OptimizedImage
                name={activeSlide.image.name}
                alt={activeSlide.image.alt}
                className={`hero-slide-img hero-slide-img--${activeSlide.id}`}
                width={activeSlide.image.width}
                height={activeSlide.image.height}
                sizes="100vw"
                priority={activeIdx === 0}
              />
            </div>
          </div>
          <div className="hero-slide-scrim" aria-hidden="true" />
        </div>

        <div className="container hero-slide-inner">
          <div ref={contentRef} className="hero-slide-content">
            <span className="hero-slide-eyebrow">{activeSlide.eyebrow}</span>
            <h1 className="hero-slide-title">
              <SplitText mode="words" segments={activeSlide.headingSegments} />
            </h1>
            <p className="hero-slide-desc hero-desc-line">
              <SplitText mode="lines" highlightUnderline={false} segments={[activeSlide.description]} />
            </p>
            <div className="hero-slide-actions">
              <span className="hero-slide-cta-item">
                <Link to={activeSlide.primaryCta.to} className="btn btn-primary">
                  <span>{activeSlide.primaryCta.label}</span>
                  <span className="btn-arrow" aria-hidden="true">
                    <ArrowRight size={16} strokeWidth={2} />
                  </span>
                </Link>
              </span>
              <span className="hero-slide-cta-item">
                <Link to={activeSlide.secondaryCta.to} className="btn btn-light">
                  <span>{activeSlide.secondaryCta.label}</span>
                </Link>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Previous & Next Navigation Controls */}
      <button
        type="button"
        className="hero-arrow-btn hero-arrow-prev"
        onClick={goPrev}
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} strokeWidth={2.2} aria-hidden="true" />
      </button>

      <button
        type="button"
        className="hero-arrow-btn hero-arrow-next"
        onClick={goNext}
        aria-label="Next slide"
      >
        <ChevronRight size={20} strokeWidth={2.2} aria-hidden="true" />
      </button>

      {/* Bottom Slide Indicators */}
      <div className="hero-indicators" role="tablist" aria-label="Select hero slide">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Slide ${idx + 1}: ${slide.headingPlain}`}
              className={`hero-dot${isActive ? ' is-active' : ''}`}
              onClick={() => navigateSlide(idx)}
            >
              {isActive && (
                <span
                  ref={dotProgressRef}
                  className="hero-dot-progress"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Full-Width Minimal Autoplay Progress Hairline */}
      <div className="hero-bottom-progress-track" aria-hidden="true">
        <span ref={progressFillRef} className="hero-bottom-progress-fill" />
      </div>
    </section>
  );
}
