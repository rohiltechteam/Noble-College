import { useEffect, useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import OptimizedImage from './OptimizedImage';
import SplitText from './SplitText';
import { prefersReducedMotion, registerGSAP } from '../animations/sharedAnimations';

const JOURNEY_STAGES = [
  {
    num: '01',
    title: 'Discover Noble',
    kicker: 'Institutional Ethos & Campus',
    desc: 'Founded in 2018 at Palavanatham, Virudhunagar, Noble College brings together disciplined academic culture, MKU affiliation, and ISO 9001:2015 certified standards.',
    to: '/about',
    cta: 'Explore About Noble',
    image: 'about-campus',
    width: 1408,
    height: 768,
    aspect: '16 / 10',
    focal: 'center 35%',
    alt: 'Students studying inside the sunlit academic hall at Noble College',
    alignClass: 'ce-journey-stage--left',
  },
  {
    num: '02',
    title: 'Explore Opportunities',
    kicker: '14 Programmes • Coaching • Vocational Skills',
    desc: 'Review undergraduate and postgraduate degrees across 5 academic departments alongside campus laboratories, student clubs, and free competitive examination coaching.',
    to: '/academics',
    cta: 'Browse Programmes',
    image: 'infrastructure-lab',
    width: 1376,
    height: 768,
    aspect: '4 / 5',
    focal: 'center center',
    alt: 'Students working inside Noble College computing and science laboratory',
    alignClass: 'ce-journey-stage--right',
  },
  {
    num: '03',
    title: 'Connect With Our Team',
    kicker: 'Direct Admissions & Academic Desk',
    desc: 'Speak directly with the College Office during working hours, prepare an enquiry message below, or visit our Palavanatham campus for personalized academic guidance.',
    to: '#enquiry-studio',
    cta: 'Open Enquiry Studio',
    isAnchor: true,
    image: 'student-life',
    width: 1200,
    height: 896,
    aspect: '4 / 3',
    focal: 'center 25%',
    alt: 'Co-educational college students collaborating outdoors on campus',
    alignClass: 'ce-journey-stage--center',
  },
];

function buildJourneyPath(anchors, width, height, isMobile) {
  if (!anchors.length || width <= 0 || height <= 0) return { d: '', points: [] };

  if (isMobile) {
    const laneX = width < 480 ? 20 : 28;
    const first = anchors[0];
    let d = `M ${laneX} 8 C ${(laneX + 18).toFixed(1)} ${(first.y * 0.45).toFixed(1)}, ${(laneX - 10).toFixed(1)} ${(first.y * 0.72).toFixed(1)}, ${first.x.toFixed(1)} ${first.y.toFixed(1)}`;
    for (let i = 0; i < anchors.length - 1; i += 1) {
      const a = anchors[i];
      const b = anchors[i + 1];
      const span = b.y - a.y;
      const swingX = i % 2 === 0 ? laneX + 18 : Math.max(8, laneX - 12);
      d += ` C ${swingX.toFixed(1)} ${(a.y + span * 0.34).toFixed(1)}, ${swingX.toFixed(1)} ${(b.y - span * 0.34).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    }
    const last = anchors[anchors.length - 1];
    d += ` C ${(laneX - 8).toFixed(1)} ${(last.y + 42).toFixed(1)}, ${laneX} ${(Math.min(height - 12, last.y + 84)).toFixed(1)}, ${laneX} ${(Math.min(height - 8, last.y + 92)).toFixed(1)}`;
    return { d, points: anchors };
  }

  // Asymmetric diagonal composition sweeping left -> far-right -> center-balanced
  const [a0, a1, a2] = anchors;
  const startX = Math.max(24, a0.x - width * 0.14);
  let d = `M ${startX.toFixed(1)} 16 C ${(startX + width * 0.08).toFixed(1)} ${(a0.y * 0.45).toFixed(1)}, ${(a0.x - 42).toFixed(1)} ${(a0.y - 24).toFixed(1)}, ${a0.x.toFixed(1)} ${a0.y.toFixed(1)}`;

  if (a1) {
    const span01 = Math.max(120, a1.y - a0.y);
    const mid01X = (a0.x + a1.x) * 0.5 + width * 0.06;
    const mid01Y = a0.y + span01 * 0.48;
    d += ` C ${(a0.x + width * 0.14).toFixed(1)} ${(a0.y + span01 * 0.24).toFixed(1)}, ${(mid01X + 40).toFixed(1)} ${(mid01Y - 36).toFixed(1)}, ${a1.x.toFixed(1)} ${a1.y.toFixed(1)}`;
  }

  if (a2) {
    const prev = a1 || a0;
    const span12 = Math.max(120, a2.y - prev.y);
    d += ` C ${(prev.x - width * 0.08).toFixed(1)} ${(prev.y + span12 * 0.32).toFixed(1)}, ${(a2.x + width * 0.16).toFixed(1)} ${(a2.y - span12 * 0.28).toFixed(1)}, ${a2.x.toFixed(1)} ${a2.y.toFixed(1)}`;
  }

  const last = anchors[anchors.length - 1];
  const endY = Math.min(height - 14, last.y + 96);
  d += ` C ${(last.x - 36).toFixed(1)} ${(last.y + 42).toFixed(1)}, ${(last.x + 24).toFixed(1)} ${(endY - 24).toFixed(1)}, ${last.x.toFixed(1)} ${endY.toFixed(1)}`;

  return { d, points: anchors };
}

export default function ContactJourneyTrail() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const glowRef = useRef(null);
  const travelerRef = useRef(null);
  const stageRefs = useRef([]);
  const dotRefs = useRef([]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    let raf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  useLayoutEffect(() => {
    registerGSAP();
    const sectionEl = sectionRef.current;
    const stageEl = stageRef.current;
    const svgEl = svgRef.current;
    const pathEl = pathRef.current;
    const glowEl = glowRef.current;
    const traveler = travelerRef.current;
    if (!sectionEl || !stageEl || !svgEl || !pathEl || !glowEl) return undefined;

    const reduced = prefersReducedMotion();

    const buildAndAnimate = () => {
      const rect = stageEl.getBoundingClientRect();
      const width = Math.max(260, Math.round(stageEl.clientWidth));
      const height = Math.max(360, Math.round(stageEl.scrollHeight));
      const isMobile = window.innerWidth <= 960;

      const anchors = stageRefs.current
        .filter(Boolean)
        .map((node) => {
          const pin = node.querySelector('.ce-journey-pin') || node;
          const pRect = pin.getBoundingClientRect();
          return {
            x: pRect.left - rect.left + pRect.width * 0.5,
            y: pRect.top - rect.top + pRect.height * 0.5,
          };
        });

      if (!anchors.length) return undefined;

      const { d, points } = buildJourneyPath(anchors, width, height, isMobile);
      svgEl.setAttribute('viewBox', `0 0 ${width} ${height}`);
      svgEl.setAttribute('width', String(width));
      svgEl.setAttribute('height', String(height));
      pathEl.setAttribute('d', d);
      glowEl.setAttribute('d', d);

      dotRefs.current.forEach((dot, i) => {
        const pt = points[i];
        if (dot && pt) {
          dot.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
        }
      });

      const totalLength = pathEl.getTotalLength();
      if (!totalLength || Number.isNaN(totalLength)) return undefined;

      // Map each anchor waypoint to its exact arc-length fraction [0..1]
      const SAMPLES = 220;
      const sampled = [];
      for (let s = 0; s <= SAMPLES; s += 1) {
        const pt = pathEl.getPointAtLength((s / SAMPLES) * totalLength);
        sampled.push({ progress: s / SAMPLES, x: pt.x, y: pt.y });
      }

      const nodeProgress = points.map((pt, idx) => {
        let best = (idx + 0.3) / (points.length + 0.5);
        let bestDist = Infinity;
        for (let s = 0; s < sampled.length; s += 1) {
          const dx = sampled[s].x - pt.x;
          const dy = sampled[s].y - pt.y;
          const dist = dx * dx + dy * dy;
          if (dist < bestDist) {
            bestDist = dist;
            best = sampled[s].progress;
          }
        }
        return best;
      });

      for (let i = 1; i < nodeProgress.length; i += 1) {
        if (nodeProgress[i] <= nodeProgress[i - 1] + 0.08) {
          nodeProgress[i] = Math.min(0.92, nodeProgress[i - 1] + 0.08);
        }
      }

      if (reduced) {
        gsap.set([pathEl, glowEl], { strokeDasharray: totalLength, strokeDashoffset: 0 });
        if (traveler) gsap.set(traveler, { opacity: 0 });
        stageRefs.current.forEach((el) => {
          if (!el) return;
          el.classList.add('is-active');
          const frame = el.querySelector('.ce-journey-frame');
          const img = el.querySelector('img');
          const copy = el.querySelector('.ce-journey-copy');
          if (frame) gsap.set(frame, { clearProps: 'all' });
          if (img) gsap.set(img, { scale: 1, clearProps: 'transform' });
          if (copy) gsap.set(copy, { opacity: 1, y: 0 });
        });
        dotRefs.current.forEach((dot) => {
          if (dot) gsap.set(dot, { opacity: 1, scale: 1 });
        });
        return undefined;
      }

      gsap.set([pathEl, glowEl], {
        strokeDasharray: totalLength,
        strokeDashoffset: totalLength,
      });

      const firstPt = pathEl.getPointAtLength(0);
      if (traveler) {
        gsap.set(traveler, {
          attr: { cx: firstPt.x, cy: firstPt.y },
          opacity: 0.95,
        });
      }

      const ctx = gsap.context(() => {
        const titleUnits = sectionEl.querySelectorAll('.ce-journey-heading .split-unit');
        if (titleUnits.length) {
          gsap.from(titleUnits, {
            yPercent: 110,
            opacity: 0,
            duration: 0.72,
            stagger: 0.05,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top 84%',
              once: true,
            },
          });
        }

        const master = gsap.timeline({
          scrollTrigger: {
            trigger: stageEl,
            start: isMobile ? 'top 80%' : 'top 74%',
            end: isMobile ? 'bottom 70%' : 'bottom 72%',
            scrub: 0.75,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              const p = self ? self.progress : 0;
              const pt = pathEl.getPointAtLength(p * totalLength);
              if (traveler) {
                traveler.setAttribute('cx', pt.x.toFixed(1));
                traveler.setAttribute('cy', pt.y.toFixed(1));
              }
            },
            onUpdate: (self) => {
              const p = self.progress;
              const pt = pathEl.getPointAtLength(p * totalLength);
              if (traveler) {
                traveler.setAttribute('cx', pt.x.toFixed(1));
                traveler.setAttribute('cy', pt.y.toFixed(1));
              }
              stageRefs.current.forEach((el, i) => {
                if (!el) return;
                el.classList.toggle('is-active', p >= (nodeProgress[i] ?? 1) - 0.04);
              });
            },
          },
        });

        master.to(
          [pathEl, glowEl],
          {
            strokeDashoffset: 0,
            duration: 1,
            ease: 'none',
          },
          0
        );

        stageRefs.current.forEach((el, i) => {
          if (!el) return;
          const frame = el.querySelector('.ce-journey-frame');
          const img = el.querySelector('img');
          const copy = el.querySelector('.ce-journey-copy');
          const dot = dotRefs.current[i];

          const p = nodeProgress[i] ?? (i + 0.5) / 3.5;
          const startAt = Math.max(0, p - 0.11);
          const dur = Math.min(0.24, 1 - startAt);

          if (frame) {
            master.fromTo(
              frame,
              {
                clipPath:
                  i % 2 === 0
                    ? 'inset(100% 0% 0% 0%)'
                    : 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)',
                y: isMobile ? 16 : 26,
                opacity: 0.18,
              },
              {
                clipPath:
                  i % 2 === 0
                    ? 'inset(0% 0% 0% 0%)'
                    : 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
                y: 0,
                opacity: 1,
                duration: dur,
                ease: 'power3.out',
              },
              startAt
            );
          }

          if (img) {
            master.fromTo(
              img,
              { scale: 1.12 },
              { scale: 1, duration: dur * 1.15, ease: 'power2.out' },
              startAt
            );
          }

          if (copy) {
            master.fromTo(
              copy,
              { opacity: 0.22, y: 18 },
              { opacity: 1, y: 0, duration: dur * 0.85, ease: 'power2.out' },
              Math.min(0.92, startAt + dur * 0.18)
            );
          }

          if (dot) {
            master.fromTo(
              dot,
              { opacity: 0.15, scale: 0.35, transformOrigin: 'center center' },
              { opacity: 1, scale: 1, duration: 0.08, ease: 'back.out(2)' },
              Math.max(0, p - 0.03)
            );
          }
        });
      }, sectionEl);

      return ctx;
    };

    let ctx = buildAndAnimate();
    const initRaf = requestAnimationFrame(() => ScrollTrigger.refresh());
    const onResize = () => {
      if (ctx) ctx.revert();
      ctx = buildAndAnimate();
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(initRaf);
      window.removeEventListener('resize', onResize);
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="ce-journey-section band-navy"
      aria-labelledby="contact-journey-title"
    >
      <div className="container">
        <div className="ce-journey-header">
          <div className="eyebrow">
            <span className="eyebrow-bar" aria-hidden="true" />
            <span>The Pathway to Campus</span>
          </div>
          <h2 id="contact-journey-title" className="ce-journey-heading">
            <SplitText
              mode="words"
              highlightUnderline={false}
              segments={['From First Enquiry to ', { text: 'Campus Dialogue.', em: true }]}
            />
          </h2>
        </div>

        <div ref={stageRef} className="ce-journey-canvas">
          <svg
            ref={svgRef}
            className="ce-journey-svg"
            aria-hidden="true"
            fill="none"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="ceJourneyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#F7D9DE" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <path
              ref={glowRef}
              stroke="#FFFFFF"
              strokeOpacity="0.22"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              ref={pathRef}
              stroke="url(#ceJourneyGrad)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {JOURNEY_STAGES.map((stage, idx) => (
              <g
                key={stage.num}
                ref={(el) => {
                  dotRefs.current[idx] = el;
                }}
              >
                <circle r="13" fill="rgba(255, 255, 255, 0.2)" />
                <circle r="5.5" fill="#FFFFFF" stroke="#850018" strokeWidth="2.5" />
              </g>
            ))}
            <circle
              ref={travelerRef}
              r="7"
              fill="#FFFFFF"
              stroke="#850018"
              strokeWidth="2.2"
            />
          </svg>

          <div className="ce-journey-list">
            {JOURNEY_STAGES.map((stage, idx) => (
              <article
                key={stage.num}
                ref={(el) => {
                  stageRefs.current[idx] = el;
                }}
                className={`ce-journey-stage ${stage.alignClass}`}
              >
                <div className="ce-journey-media">
                  <span className="ce-journey-pin" aria-hidden="true" />
                  <div
                    className="ce-journey-frame"
                    style={{ aspectRatio: stage.aspect }}
                  >
                    <OptimizedImage
                      name={stage.image}
                      alt={stage.alt}
                      width={stage.width}
                      height={stage.height}
                      sizes="(max-width: 960px) 84vw, 40vw"
                    />
                  </div>
                </div>

                <div className="ce-journey-copy">
                  <div className="ce-journey-index">
                    <span>{stage.num}</span>
                    <span className="ce-journey-kicker">{stage.kicker}</span>
                  </div>
                  <h3 className="ce-journey-stage-title">{stage.title}</h3>
                  <p className="ce-journey-stage-desc">{stage.desc}</p>
                  {stage.isAnchor ? (
                    <a
                      href={stage.to}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('enquiry-studio')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="ce-journey-link"
                    >
                      <span>{stage.cta}</span>
                      <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                    </a>
                  ) : (
                    <Link to={stage.to} className="ce-journey-link">
                      <span>{stage.cta}</span>
                      <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
