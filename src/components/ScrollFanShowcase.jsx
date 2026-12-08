import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { prefersReducedMotion, registerGSAP } from '../animations/sharedAnimations';
import OptimizedImage from './OptimizedImage';
import SplitText from './SplitText';
import '../styles/scroll-fan.css';

const STAGE_LABELS = [
  '01 / Fanned Deck',
  '02 / Campus Spaces',
  '03 / Unified Orbit',
];

/**
 * Reusable 3-stage GSAP pinned visual storytelling showcase adapted cleanly for
 * Noble College across Desktop (>=1025px), Tablet (768-1024px) & Mobile (<=767px).
 *
 * Stage 1: Symmetric Fanned Deck with depth stacking and floating labels
 * Stage 2: Convergence & Asymmetric Diagonal Cascade alongside narrative & actions
 * Stage 3: Radial / Orbital Focal Expansion around central college highlight
 */
export default function ScrollFanShowcase({
  cards = [],
  eyebrow = 'Campus & Infrastructure',
  stage1Segments = ['Spaces Built for ', { text: 'Discovery.', em: true }],
  storyTitle = 'Built for Focused Learning',
  storyCopy = 'From ICT-enabled lecture spaces and modern science laboratories to quiet reading rooms and collaborative peer spaces.',
  orbitalTitle = 'FLY HIGH Since 2018',
  orbitalSubtitle = 'Co-Educational • MKU Affiliated • ISO 9001:2015 Certified',
  surfaceClass = 'band-teal',
  actions = [
    { label: 'Facilities & Library', to: '/infrastructure', variant: 'light' },
    { label: 'Campus Life', to: '/campus-life', variant: 'outline-brand' },
  ],
}) {
  const sectionRef = useRef(null);
  const reducedMotion = prefersReducedMotion();
  const visibleCards = cards.slice(0, 5);

  useLayoutEffect(() => {
    registerGSAP();
    const root = sectionRef.current;
    if (!root || reducedMotion || visibleCards.length === 0) return undefined;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(
        {
          isMobile: '(max-width: 767px)',
          isTablet: '(min-width: 768px) and (max-width: 1024px)',
          isDesktop: '(min-width: 1025px)',
        },
        (context) => {
          const { isMobile, isTablet } = context.conditions;

          const scrollEnd = isMobile ? '+=1850' : isTablet ? '+=2300' : '+=2900';
          const scrubVal = isMobile ? 0.65 : 0.95;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: scrollEnd,
              pin: true,
              pinSpacing: true,
              scrub: scrubVal,
              anticipatePin: 1,
              refreshPriority: 2,
              invalidateOnRefresh: true,
            },
          });

          // Initial neutral stacked pose & stage-0 progress indicator active
          gsap.set(q('.fan-card-item'), {
            yPercent: isMobile ? 12 : isTablet ? 14 : 18,
            xPercent: 0,
            rotateZ: 0,
            scale: 0.92,
          });
          gsap.set(q('.scroll-fan-story'), { autoAlpha: 0, y: 20 });
          gsap.set(q('.scroll-fan-orbital'), { autoAlpha: 0, scale: 0.88 });
          gsap.set(q('.fan-step-pill'), { opacity: 0.45, scale: 0.96 });
          gsap.set(q('.fan-step-0'), { opacity: 1, scale: 1 });

          // STAGE 1 — Symmetric Fanned Deck
          const fanX = isMobile
            ? [-42, -21, 0, 21, 42]
            : isTablet
              ? [-76, -38, 0, 38, 76]
              : [-122, -61, 0, 61, 122];
          const fanRot = isMobile
            ? [-7, -3.5, 0, 3.5, 7]
            : isTablet
              ? [-9, -4.5, 0, 4.5, 9]
              : [-11, -5.5, 0, 5.5, 11];
          const fanScale = [0.9, 0.95, 1.04, 0.95, 0.9];

          visibleCards.forEach((_, idx) => {
            tl.to(
              q(`.fan-card-${idx}`),
              {
                xPercent: fanX[idx] ?? 0,
                yPercent: isMobile ? 10 : isTablet ? 12 : 16,
                rotateZ: fanRot[idx] ?? 0,
                scale: fanScale[idx] ?? 1,
                ease: 'power2.out',
                duration: 1,
              },
              0
            );
          });

          tl.to(
            q('.fan-bubble-tag'),
            { opacity: 1, y: -4, stagger: 0.06, duration: 0.5 },
            0.3
          );

          // STAGE 2 — Convergence & Diagonal Cascade + Narrative Story
          tl.to(
            q('.fan-card-item'),
            {
              xPercent: 0,
              yPercent: 0,
              rotateZ: 0,
              scale: 0.84,
              stagger: 0.035,
              duration: 0.72,
              ease: 'power2.inOut',
            },
            1.25
          )
            .to(q('.fan-bubble-tag'), { opacity: 0, duration: 0.32 }, 1.25)
            .to(q('.scroll-fan-heading'), { autoAlpha: 0, y: -20, duration: 0.42 }, 1.25)
            .to(q('.fan-step-0'), { opacity: 0.45, scale: 0.96, duration: 0.25 }, 1.5)
            .to(q('.fan-step-1'), { opacity: 1, scale: 1, duration: 0.25 }, 1.6);

          tl.to(
            q('.scroll-fan-story'),
            { autoAlpha: 1, y: 0, duration: 0.65, ease: 'power2.out' },
            1.78
          );

          const cascadeX = isMobile
            ? [-32, -16, 0, 16, 32]
            : isTablet
              ? [-52, -26, 0, 26, 52]
              : [18, 44, 70, 96, 122];
          const cascadeY = isMobile
            ? [20, 24, 28, 32, 36]
            : isTablet
              ? [14, 20, 26, 32, 38]
              : [-14, 0, 14, 28, 42];
          const cascadeScale = [1, 0.96, 0.92, 0.88, 0.84];

          visibleCards.forEach((_, idx) => {
            tl.to(
              q(`.fan-card-${idx}`),
              {
                xPercent: cascadeX[idx] ?? 0,
                yPercent: cascadeY[idx] ?? 0,
                rotateZ: isMobile || isTablet ? 0 : (idx - 2) * 1.4,
                scale: cascadeScale[idx] ?? 0.9,
                duration: 0.85,
                ease: 'power2.out',
              },
              2.0
            );
          });

          // STAGE 3 — Radial / Orbital Focal Expansion
          tl.to(
            q('.fan-card-item'),
            { autoAlpha: 0, scale: 0.65, duration: 0.48, stagger: 0.03 },
            3.15
          )
            .to(q('.scroll-fan-story'), { autoAlpha: 0, y: -16, duration: 0.38 }, 3.15)
            .to(q('.fan-step-1'), { opacity: 0.45, scale: 0.96, duration: 0.25 }, 3.2)
            .to(q('.fan-step-2'), { opacity: 1, scale: 1, duration: 0.25 }, 3.3);

          tl.to(
            q('.scroll-fan-orbital'),
            { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'power2.out' },
            3.5
          )
            .fromTo(
              q('.orbital-card'),
              { scale: 0.35, opacity: 0 },
              { scale: 1, opacity: 1, stagger: 0.06, duration: 0.65, ease: 'back.out(1.35)' },
              3.6
            )
            .to(
              q('.orbital-ring-svg'),
              { rotation: 28, duration: 1.0, ease: 'power1.inOut' },
              3.9
            )
            .to(
              q('.orbital-ring'),
              { scale: isMobile ? 1.04 : 1.09, duration: 1.0, ease: 'power1.inOut' },
              4.1
            );
        }
      );

      return () => {
        mm.revert();
      };
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion, visibleCards.length]);

  if (reducedMotion) {
    return (
      <section className={`section ${surfaceClass}`} aria-label={eyebrow}>
        <div className="container">
          <div className="eyebrow">
            <span className="eyebrow-bar" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h2 className="editorial-h2">
            <SplitText mode="words" segments={stage1Segments} />
          </h2>
          <p className="lead-copy" style={{ marginTop: '12px' }}>
            {storyCopy}
          </p>
          {actions.length > 0 && (
            <div style={{ marginTop: '18px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {actions.map((act) => (
                <Link key={act.to} to={act.to} className={`btn btn-${act.variant}`}>
                  <span>{act.label}</span>
                  <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                </Link>
              ))}
            </div>
          )}
          <div className="scroll-fan-reduced-grid">
            {visibleCards.map((card) => (
              <article className="photo-frame" style={{ aspectRatio: '16 / 10' }} key={card.id || card.title}>
                <OptimizedImage
                  name={card.name}
                  alt={card.alt}
                  width={card.width}
                  height={card.height}
                  sizes="(max-width: 960px) 100vw, 32vw"
                />
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className={`scroll-fan-section ${surfaceClass}`}
      aria-label={eyebrow}
    >
      <div className="container scroll-fan-stage">
        {/* Stage 1 Heading */}
        <div className="scroll-fan-heading">
          <div className="eyebrow" style={{ justifyContent: 'center' }}>
            <span className="eyebrow-bar" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h2 className="editorial-h2">
            <SplitText mode="words" segments={stage1Segments} />
          </h2>
        </div>

        {/* Stage 2 Narrative Column */}
        <div className="scroll-fan-story">
          <div className="eyebrow" style={{ marginBottom: '2px' }}>
            <span className="eyebrow-bar" aria-hidden="true" />
            <span>Campus Spaces</span>
          </div>
          <h3 className="editorial-h2" style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.45rem)' }}>
            {storyTitle}
          </h3>
          <p className="lead-copy" style={{ fontSize: '0.96rem' }}>
            {storyCopy}
          </p>
          {actions.length > 0 && (
            <div className="scroll-fan-actions">
              {actions.map((act) => (
                <Link key={act.to} to={act.to} className={`btn btn-${act.variant}`}>
                  <span>{act.label}</span>
                  <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Stages 1 & 2 Card Deck */}
        <div className="scroll-fan-deck" aria-hidden="true">
          {visibleCards.map((card, idx) => (
            <div className={`fan-card-item fan-card-${idx}`} key={card.id || card.title}>
              <span className="fan-bubble-tag">{card.kicker}</span>
              <OptimizedImage
                name={card.name}
                alt={card.alt}
                width={card.width}
                height={card.height}
                sizes="(max-width: 767px) 45vw, 24vw"
              />
              <div className="fan-card-overlay">
                <span className="fan-card-kicker">{card.kicker}</span>
                <div className="fan-card-title">{card.title}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Stage 3 Radial / Orbital Showcase */}
        <div className="scroll-fan-orbital">
          <div className="orbital-ring">
            <svg className="orbital-ring-svg" viewBox="0 0 200 200" fill="none" aria-hidden="true">
              <circle cx="100" cy="100" r="92" stroke="rgba(255, 255, 255, 0.45)" strokeWidth="1" strokeDasharray="4 5" />
              <circle cx="100" cy="100" r="68" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.5" />
            </svg>

            {visibleCards.map((card, idx) => (
              <div className={`orbital-card orbital-card--${idx}`} key={`orb-${card.id || idx}`}>
                <OptimizedImage
                  name={card.name}
                  alt={card.alt}
                  width={card.width}
                  height={card.height}
                  sizes="150px"
                />
              </div>
            ))}

            <div className="orbital-center">
              <div
                style={{
                  fontFamily: 'var(--font-ui)',
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-on-dark)',
                  marginBottom: '6px',
                }}
              >
                Noble College Campus
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.25rem, 2.1vw, 1.8rem)', marginBottom: '6px' }}>
                {orbitalTitle}
              </h3>
              <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.86)', lineHeight: 1.5 }}>
                {orbitalSubtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Scrub-Linked 3-Stage Choreography Indicator */}
        <div className="scroll-fan-steps" aria-hidden="true">
          {STAGE_LABELS.map((label, idx) => (
            <span key={label} className={`fan-step-pill fan-step-${idx}`}>
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
