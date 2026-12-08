import { useEffect, useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { prefersReducedMotion, registerGSAP } from '../animations/sharedAnimations';
import OptimizedImage from './OptimizedImage';
import SplitText from './SplitText';

const HOME_JOURNEY_ACTIVITIES = [
  {
    num: '01',
    cat: 'Civic Service',
    title: 'National Service Scheme (NSS)',
    copy: 'Structured community service, rural outreach, and civic responsibility across surrounding communities.',
    image: 'student-life',
    width: 1200,
    height: 896,
    alt: 'Noble College students collaborating outdoors on campus courtyard',
    authentic: true,
    sourceLabel: 'Verified Campus Photo',
  },
  {
    num: '02',
    cat: 'Health Awareness',
    title: 'Red Ribbon Club (RRC)',
    copy: 'Health awareness, peer education, and social wellbeing campaigns.',
    image: 'editorial-rrc',
    width: 896,
    height: 1200,
    alt: 'Representative visual illustrating Red Ribbon Club awareness',
    authentic: false,
    sourceLabel: 'Representative Visual',
  },
  {
    num: '03',
    cat: 'Creative Expression',
    title: 'Fine Arts',
    copy: 'Fine Arts Club events encouraging music, artistic expression, and collegiate talent.',
    image: 'infrastructure-hall',
    width: 1376,
    height: 768,
    alt: 'Noble College seminar and Fine Arts venue',
    authentic: true,
    sourceLabel: 'Verified Campus Photo',
  },
  {
    num: '04',
    cat: 'Vocational Skill',
    title: 'Typewriting',
    copy: 'Practical keyboard speed and office documentation proficiency for workplace readiness.',
    image: 'editorial-typewriting',
    width: 1200,
    height: 896,
    alt: 'Representative visual illustrating typewriting training',
    authentic: false,
    sourceLabel: 'Representative Visual',
  },
  {
    num: '05',
    cat: 'Vocational Craft',
    title: 'Tailoring',
    copy: 'Hands-on garment construction and independent vocational self-reliance training.',
    image: 'editorial-tailoring',
    width: 896,
    height: 1200,
    alt: 'Representative visual illustrating tailoring craft training',
    authentic: false,
    sourceLabel: 'Representative Visual',
  },
  {
    num: '06',
    cat: 'Embroidery Craft',
    title: 'Aari Work',
    copy: 'Traditional ornamental embroidery artistry and creative needlework design.',
    image: 'editorial-aari',
    width: 896,
    height: 1200,
    alt: 'Representative visual illustrating Aari embroidery needlecraft',
    authentic: false,
    sourceLabel: 'Representative Visual',
  },
  {
    num: '07',
    cat: 'Free Career Cell',
    title: 'Competitive Examination Coaching',
    copy: 'Free campus coaching for TNPSC, RRB, Banking, UPSC, and SSC examinations alongside degree study.',
    image: 'about-campus',
    width: 896,
    height: 1200,
    alt: 'Students studying in Noble College reading hall for competitive exams',
    authentic: true,
    sourceLabel: 'Verified Campus Photo',
  },
  {
    num: '08',
    cat: 'Campus Community',
    title: 'Cultural Activities',
    copy: 'Institutional programmes, seminars, and cultural participation building confidence.',
    image: 'hero-campus',
    width: 1376,
    height: 768,
    alt: 'Noble College campus courtyard hosting student community',
    authentic: true,
    sourceLabel: 'Verified Campus Photo',
  },
  {
    num: '09',
    cat: 'Physical Recreation',
    title: 'Sports',
    copy: 'Campus outdoor recreation and student fitness initiatives (grounds inventory pending confirmation).',
    image: 'student-life',
    width: 1200,
    height: 896,
    alt: 'Noble College campus grounds and outdoor student space',
    authentic: true,
    sourceLabel: 'Verified Campus Photo',
  },
];

function buildActivityCurve(anchors, width, height, isMobile) {
  if (!anchors.length || width <= 0 || height <= 0) return { d: '' };

  if (isMobile) {
    const laneX = width < 480 ? 22 : 28;
    const first = anchors[0];
    let d = `M ${laneX} 8 C ${(laneX + 16).toFixed(1)} ${(first.y * 0.45).toFixed(1)}, ${(laneX - 10).toFixed(1)} ${(first.y * 0.72).toFixed(1)}, ${first.x.toFixed(1)} ${first.y.toFixed(1)}`;
    for (let i = 0; i < anchors.length - 1; i += 1) {
      const a = anchors[i];
      const b = anchors[i + 1];
      const span = b.y - a.y;
      const swingX = i % 2 === 0 ? laneX + 18 : Math.max(8, laneX - 12);
      d += ` C ${swingX.toFixed(1)} ${(a.y + span * 0.34).toFixed(1)}, ${swingX.toFixed(1)} ${(b.y - span * 0.34).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    }
    const last = anchors[anchors.length - 1];
    const endY = Math.min(height - 10, last.y + 52);
    d += ` C ${(laneX - 8).toFixed(1)} ${(last.y + 24).toFixed(1)}, ${laneX} ${endY.toFixed(1)}, ${laneX} ${endY.toFixed(1)}`;
    return { d };
  }

  const first = anchors[0];
  let d = `M ${(width * 0.5).toFixed(1)} 6 C ${(width * 0.5).toFixed(1)} ${(first.y * 0.45).toFixed(1)}, ${first.x.toFixed(1)} ${(first.y * 0.65).toFixed(1)}, ${first.x.toFixed(1)} ${first.y.toFixed(1)}`;
  for (let i = 0; i < anchors.length - 1; i += 1) {
    const a = anchors[i];
    const b = anchors[i + 1];
    const span = b.y - a.y;
    const midY = a.y + span * 0.5;
    d += ` C ${a.x.toFixed(1)} ${midY.toFixed(1)}, ${b.x.toFixed(1)} ${midY.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }
  const last = anchors[anchors.length - 1];
  const endY = Math.min(height - 12, last.y + 64);
  d += ` C ${last.x.toFixed(1)} ${(last.y + 32).toFixed(1)}, ${(width * 0.5).toFixed(1)} ${(endY - 24).toFixed(1)}, ${(width * 0.5).toFixed(1)} ${endY.toFixed(1)}`;
  return { d };
}

/**
 * Homepage-scoped Section 6: Student Activities & Campus Life Organic SVG Journey.
 * Draws a continuous curved cubic-Bezier SVG path as the user scrolls, animates a
 * marker along the path, reveals images via clip-path masks, and adapts to a vertical
 * SVG rail on tablet and mobile without altering any other page.
 */
export default function HomeActivitiesJourney() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const svgRef = useRef(null);
  const mainPathRef = useRef(null);
  const glowPathRef = useRef(null);
  const travelerRef = useRef(null);
  const nodeRefs = useRef([]);
  const dotRefs = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === 'undefined') return undefined;
    let raf = 0;
    const ro = new ResizeObserver(() => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    ro.observe(canvas);
    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  useLayoutEffect(() => {
    registerGSAP();
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const svg = svgRef.current;
    const mainPath = mainPathRef.current;
    const glowPath = glowPathRef.current;
    const traveler = travelerRef.current;
    if (!section || !canvas || !svg || !mainPath || !glowPath) return undefined;

    const reduced = prefersReducedMotion();

    const computePath = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      const isMobile = window.matchMedia('(max-width: 960px)').matches;

      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

      const anchors = HOME_JOURNEY_ACTIVITIES.map((_, idx) => {
        const node = nodeRefs.current[idx];
        const pin = node?.querySelector('.hj-anchor');
        if (!pin) return null;
        const pRect = pin.getBoundingClientRect();
        return {
          x: pRect.left - rect.left + pRect.width * 0.5,
          y: pRect.top - rect.top + pRect.height * 0.5,
        };
      }).filter(Boolean);

      const { d } = buildActivityCurve(anchors, width, height, isMobile);
      mainPath.setAttribute('d', d);
      glowPath.setAttribute('d', d);

      anchors.forEach((pt, idx) => {
        const g = dotRefs.current[idx];
        if (g) g.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
      });

      const totalLen = typeof mainPath.getTotalLength === 'function' ? mainPath.getTotalLength() : 0;
      return { totalLen, anchors };
    };

    if (reduced) {
      computePath();
      nodeRefs.current.forEach((n) => n?.classList.add('is-reached'));
      return undefined;
    }

    const ctx = gsap.context(() => {
      let cachedLen = 0;

      const syncGeometry = () => {
        const { totalLen } = computePath();
        cachedLen = totalLen;
        if (totalLen > 0) {
          gsap.set([mainPath, glowPath], {
            strokeDasharray: totalLen,
          });
        }
      };

      syncGeometry();

      const progressProxy = { p: 0 };
      const applyProgress = (p) => {
        if (cachedLen <= 0) return;
        const offset = cachedLen * (1 - p);
        mainPath.style.strokeDashoffset = `${offset}`;
        glowPath.style.strokeDashoffset = `${offset}`;
        if (traveler && typeof mainPath.getPointAtLength === 'function') {
          const pt = mainPath.getPointAtLength(Math.min(cachedLen, Math.max(0, cachedLen * p)));
          traveler.setAttribute('cx', pt.x.toFixed(1));
          traveler.setAttribute('cy', pt.y.toFixed(1));
        }
      };

      applyProgress(0);

      gsap.to(progressProxy, {
        p: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: canvas,
          start: 'top 76%',
          end: 'bottom 78%',
          scrub: 0.65,
          invalidateOnRefresh: true,
          onRefresh: () => {
            syncGeometry();
            applyProgress(progressProxy.p);
          },
          onUpdate: () => applyProgress(progressProxy.p),
        },
      });

      // Sequential node image clip-path mask + category/description reveal
      HOME_JOURNEY_ACTIVITIES.forEach((_, idx) => {
        const node = nodeRefs.current[idx];
        if (!node) return;
        const shutter = node.querySelector('.hj-shutter');
        const img = node.querySelector('.hj-shutter img');
        const metaItems = node.querySelectorAll('.hj-meta-anim');
        const isEven = idx % 2 === 1;

        ScrollTrigger.create({
          trigger: node,
          start: 'top 78%',
          once: true,
          onEnter: () => node.classList.add('is-reached'),
        });

        if (shutter) {
          gsap.from(shutter, {
            clipPath: isEven ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)',
            opacity: 0.3,
            duration: 0.95,
            ease: 'power4.out',
            clearProps: 'clipPath,opacity',
            scrollTrigger: { trigger: node, start: 'top 82%', once: true },
          });
        }

        if (img) {
          gsap.from(img, {
            scale: 1.14,
            duration: 1.15,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: node, start: 'top 82%', once: true },
          });
        }

        if (metaItems.length) {
          gsap.from(metaItems, {
            y: 16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: node, start: 'top 82%', once: true },
          });
        }
      });
    }, section);

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section band-neutral hj-section"
      aria-labelledby="activities-home-title"
    >
      <div className="container">
        <div className="hj-header">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-bar" aria-hidden="true" />
              <span>Student Activities &amp; Campus Life</span>
            </div>
            <h2 id="activities-home-title" className="editorial-h2" data-scroll-split>
              <SplitText mode="words" segments={['Life Beyond ', { text: 'Lectures.', em: true }]} />
            </h2>
          </div>
          <div>
            <p className="lead-copy reveal-up" style={{ marginBottom: '18px' }}>
              NSS, Red Ribbon Club, Fine Arts, practical vocational training, competitive examination
              coaching, cultural forums, and student sports across our co-educational campus.
            </p>
            <Link to="/campus-life" className="btn btn-outline">
              <span>Explore Campus Life</span>
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div ref={canvasRef} className="hj-canvas">
          <svg
            ref={svgRef}
            className="hj-svg"
            aria-hidden="true"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              ref={glowPathRef}
              className="hj-path-glow"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              ref={mainPathRef}
              className="hj-path-main"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            {HOME_JOURNEY_ACTIVITIES.map((act, idx) => (
              <g
                key={act.num}
                ref={(el) => {
                  dotRefs.current[idx] = el;
                }}
                className="hj-node-dot"
              >
                <circle r="10" className="hj-dot-halo" />
                <circle r="4.8" className="hj-dot-core" />
              </g>
            ))}
            <circle ref={travelerRef} r="6.5" className="hj-traveler" />
          </svg>

          <div className="hj-list">
            {HOME_JOURNEY_ACTIVITIES.map((act, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={act.num}
                  ref={(el) => {
                    nodeRefs.current[idx] = el;
                  }}
                  className={`hj-item${isReversed ? ' is-reversed' : ''}`}
                >
                  <div className="hj-media-col">
                    <span className="hj-anchor" aria-hidden="true" />
                    <div className="hj-shutter">
                      <OptimizedImage
                        name={act.image}
                        alt={act.alt}
                        width={act.width}
                        height={act.height}
                        sizes="(max-width: 960px) 84vw, 38vw"
                      />
                      <span
                        className={`hj-source-pill${act.authentic ? ' is-authentic' : ''}`}
                      >
                        {act.sourceLabel}
                      </span>
                    </div>
                  </div>

                  <div className="hj-copy-col">
                    <div className="hj-meta-anim hj-kicker">
                      <span className="hj-num">{act.num}</span>
                      <span>{act.cat}</span>
                    </div>
                    <h3 className="hj-meta-anim hj-title">{act.title}</h3>
                    <p className="hj-meta-anim hj-copy">{act.copy}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
