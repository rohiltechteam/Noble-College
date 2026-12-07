import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import OptimizedImage from './OptimizedImage';
import SplitText from './SplitText';
import { prefersReducedMotion, registerGSAP } from '../animations/sharedAnimations';

/**
 * Curated asymmetric layout & verified/representative visual map keyed by
 * each initiative's exact title from STUDENT_ACTIVITIES (preserving titles & copy verbatim).
 */
export const INITIATIVE_VISUAL_MAP = {
  'National Service Scheme (NSS)': {
    num: '01',
    image: 'student-life',
    width: 1200,
    height: 896,
    aspect: '4 / 5',
    focal: 'center 25%',
    authentic: true,
    sourceLabel: 'Verified Campus Photo',
    alt: 'Noble College students collaborating outdoors on campus courtyard',
    caption:
      'Authentic Noble College campus photograph. Civic outreach and National Service Scheme (NSS) programmes foster community engagement across Virudhunagar district.',
    slot: {
      leftPct: 3,
      widthPct: 40,
      layout: 'split-right',
      layer: 'under',
      curveBias: -1,
    },
  },
  'Red Ribbon Club (RRC)': {
    num: '02',
    image: 'editorial-rrc',
    width: 896,
    height: 1200,
    aspect: '3 / 4',
    focal: 'center center',
    authentic: false,
    sourceLabel: 'Representative Visual',
    alt: 'Representative editorial visual: deep red awareness ribbon beside an ivory journal on oak desk',
    caption:
      'Representative editorial still-life illustrating Red Ribbon Club peer awareness and social wellbeing initiatives.',
    slot: {
      leftPct: 36,
      widthPct: 50,
      layout: 'below',
      layer: 'over',
      curveBias: 1,
    },
  },
  'Fine Arts Club': {
    num: '03',
    image: 'infrastructure-hall',
    width: 1376,
    height: 768,
    aspect: '16 / 10',
    focal: 'center center',
    authentic: true,
    sourceLabel: 'Verified Campus Photo',
    alt: 'Noble College ICT-enabled seminar and cultural hall',
    caption:
      'Authentic Noble College campus photograph showcasing the multi-purpose seminar and collegiate arts venue.',
    slot: {
      leftPct: 44,
      widthPct: 51,
      layout: 'split-left',
      layer: 'over',
      curveBias: 1,
    },
  },
  Typewriting: {
    num: '04',
    image: 'editorial-typewriting',
    width: 1200,
    height: 896,
    aspect: '4 / 3',
    focal: 'center center',
    authentic: false,
    sourceLabel: 'Representative Visual',
    alt: 'Representative editorial visual: tactile monochrome keys and ivory bond paper on timber desk',
    caption:
      'Representative editorial visual illustrating vocational typewriting and formal documentation practice.',
    slot: {
      leftPct: 2,
      widthPct: 45,
      layout: 'below',
      layer: 'over',
      curveBias: -1,
    },
  },
  Tailoring: {
    num: '05',
    image: 'editorial-tailoring',
    width: 896,
    height: 1200,
    aspect: '3 / 4',
    focal: 'center center',
    authentic: false,
    sourceLabel: 'Representative Visual',
    alt: 'Representative editorial visual: stacked indigo and natural cotton fabrics with metal tailor shears and chalk',
    caption:
      'Representative editorial still-life illustrating practical garment tailoring and vocational self-reliance training.',
    slot: {
      leftPct: 26,
      widthPct: 37,
      layout: 'split-right',
      layer: 'under',
      curveBias: -1,
    },
  },
  'Aari Work': {
    num: '06',
    image: 'editorial-aari',
    width: 896,
    height: 1200,
    aspect: '3 / 4',
    focal: 'center center',
    authentic: false,
    sourceLabel: 'Representative Visual',
    alt: 'Representative editorial visual: wooden embroidery frame holding deep teal silk with gold needlework',
    caption:
      'Representative editorial still-life illustrating traditional Aari embroidery needlecraft and design skill.',
    slot: {
      leftPct: 54,
      widthPct: 39,
      layout: 'split-left',
      layer: 'over',
      curveBias: 1,
    },
  },
  'TNPSC Coaching': {
    num: '07',
    image: 'about-campus',
    width: 1408,
    height: 768,
    aspect: '16 / 10',
    focal: 'center 35%',
    authentic: true,
    sourceLabel: 'Verified Campus Photo',
    alt: 'Noble College sunlit reading and study hall with students focused on coursework',
    caption:
      'Authentic Noble College campus photograph of students studying inside the quiet academic hall supporting competitive exam cells.',
    slot: {
      leftPct: 8,
      widthPct: 54,
      layout: 'below',
      layer: 'under',
      curveBias: -1,
    },
  },
  'RRB Preparation': {
    num: '08',
    image: 'editorial-rrb',
    width: 896,
    height: 1200,
    aspect: '3 / 4',
    focal: 'center center',
    authentic: false,
    sourceLabel: 'Representative Visual',
    alt: 'Representative editorial visual: brass dividers, acrylic set-square, and graph pad on dark slate table',
    caption:
      'Representative editorial still-life illustrating quantitative, reasoning, and technical preparation for RRB examinations.',
    slot: {
      leftPct: 53,
      widthPct: 39,
      layout: 'split-left',
      layer: 'over',
      curveBias: 1,
    },
  },
  'Banking Examination Preparation': {
    num: '09',
    image: 'infrastructure-lab',
    width: 1376,
    height: 768,
    aspect: '16 / 10',
    focal: 'center center',
    authentic: true,
    sourceLabel: 'Verified Campus Photo',
    alt: 'Noble College laboratory and structured workstation environment',
    caption:
      'Authentic Noble College campus workstation environment supporting quantitative and online test readiness.',
    slot: {
      leftPct: 4,
      widthPct: 49,
      layout: 'below',
      layer: 'over',
      curveBias: -1,
    },
  },
  'UPSC Preparation': {
    num: '10',
    image: 'hero-campus',
    width: 1376,
    height: 768,
    aspect: '4 / 5',
    focal: '48% 42%',
    authentic: true,
    sourceLabel: 'Verified Campus Photo',
    alt: 'Noble College main academic campus exterior at Palavanatham',
    caption:
      'Authentic Noble College campus photograph representing foundational Civil Services (UPSC) preparation hosted on campus.',
    slot: {
      leftPct: 43,
      widthPct: 43,
      layout: 'split-left',
      layer: 'under',
      curveBias: 1,
    },
  },
  'SSC Preparation': {
    num: '11',
    image: 'editorial-ssc',
    width: 1200,
    height: 896,
    aspect: '4 / 3',
    focal: 'center center',
    authentic: false,
    sourceLabel: 'Representative Visual',
    alt: 'Representative editorial visual: silver stopwatch, lined study notebook, and fountain pen on slate desk',
    caption:
      'Representative editorial still-life illustrating timed quantitative and verbal practice for SSC tests.',
    slot: {
      leftPct: 16,
      widthPct: 50,
      layout: 'split-right',
      layer: 'over',
      curveBias: 0,
    },
  },
};

/**
 * Generates an organic multi-bend SVG cubic Bezier path string weaving
 * naturally around each initiative's anchor point without uniform geometry.
 */
function buildOrganicCurveData(anchors, width, height, isMobile) {
  if (!anchors.length || width <= 0 || height <= 0) {
    return { d: '', points: [] };
  }

  const pts = [];

  if (isMobile) {
    // Organic serpentine ribbon traveling down a compact left gutter margin
    const laneCenter = width < 480 ? 28 : 40;
    const swing = width < 480 ? 15 : 22;

    const startX = laneCenter + 14;
    const startY = 8;
    const first = anchors[0];
    let d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${(startX + 12).toFixed(1)} ${(startY + Math.max(24, (first.y - startY) * 0.4)).toFixed(1)}, ${(laneCenter - swing).toFixed(1)} ${(first.y - 42).toFixed(1)}, ${first.x.toFixed(1)} ${first.y.toFixed(1)}`;
    pts.push({ x: first.x, y: first.y });

    for (let i = 0; i < anchors.length - 1; i += 1) {
      const a = anchors[i];
      const b = anchors[i + 1];
      const span = b.y - a.y;
      const dir = i % 2 === 0 ? 1 : -1;
      const midY = a.y + span * 0.5;
      const midX = Math.max(10, Math.min(laneCenter + swing + 8, laneCenter + dir * swing));

      const c1x = a.x - dir * 10;
      const c1y = a.y + span * 0.24;
      const c2x = midX + dir * 8;
      const c2y = midY - span * 0.14;

      const c3x = midX - dir * 10;
      const c3y = midY + span * 0.18;
      const c4x = b.x + dir * 12;
      const c4y = b.y - span * 0.24;

      d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${midX.toFixed(1)} ${midY.toFixed(1)}`;
      d += ` C ${c3x.toFixed(1)} ${c3y.toFixed(1)}, ${c4x.toFixed(1)} ${c4y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      pts.push({ x: b.x, y: b.y });
    }

    const last = anchors[anchors.length - 1];
    const tailY = Math.min(height - 16, last.y + 90);
    d += ` C ${(last.x - 14).toFixed(1)} ${(last.y + 38).toFixed(1)}, ${(laneCenter + 16).toFixed(1)} ${(tailY - 24).toFixed(1)}, ${laneCenter.toFixed(1)} ${tailY.toFixed(1)}`;

    return { d, points: pts };
  }

  // Desktop sweeping Webflow-style irregular organic curve across expansive right canvas
  const first = anchors[0];
  const entryX = Math.min(width - 28, Math.max(width * 0.78, first.x + width * 0.34));
  const entryY = 6;
  const topLoopX = Math.max(24, first.x - width * 0.12);
  const topLoopY = Math.max(36, first.y - 54);

  let d = `M ${entryX.toFixed(1)} ${entryY.toFixed(1)}`;
  d += ` C ${(entryX - width * 0.22).toFixed(1)} ${(entryY + 52).toFixed(1)}, ${(topLoopX - width * 0.08).toFixed(1)} ${(topLoopY - 40).toFixed(1)}, ${topLoopX.toFixed(1)} ${topLoopY.toFixed(1)}`;
  d += ` C ${(topLoopX + width * 0.04).toFixed(1)} ${(topLoopY + 38).toFixed(1)}, ${(first.x - 28).toFixed(1)} ${(first.y - 12).toFixed(1)}, ${first.x.toFixed(1)} ${first.y.toFixed(1)}`;
  pts.push({ x: first.x, y: first.y });

  const organicProfiles = [
    { amp: 0.22, skew: 0.38, hook: 0.14 },
    { amp: -0.26, skew: 0.52, hook: -0.18 },
    { amp: 0.19, skew: 0.44, hook: 0.21 },
    { amp: -0.21, skew: 0.58, hook: -0.12 },
    { amp: 0.25, skew: 0.46, hook: 0.16 },
  ];

  for (let i = 0; i < anchors.length - 1; i += 1) {
    const a = anchors[i];
    const b = anchors[i + 1];
    const spanY = Math.max(120, b.y - a.y);
    const prof = organicProfiles[i % organicProfiles.length];

    // Push intermediate waypoint organically toward open side around the neighboring frame
    const rawMidX = (a.x + b.x) * 0.5 + width * prof.amp;
    const midX = Math.max(32, Math.min(width - 32, rawMidX));
    const midY = a.y + spanY * prof.skew;

    const c1x = Math.max(20, Math.min(width - 20, a.x + width * prof.hook));
    const c1y = a.y + spanY * 0.18;
    const c2x = Math.max(20, Math.min(width - 20, midX + width * (prof.amp * 0.45)));
    const c2y = midY - spanY * 0.16;

    const c3x = Math.max(20, Math.min(width - 20, midX - width * (prof.hook * 0.7)));
    const c3y = midY + spanY * 0.17;
    const c4x = Math.max(20, Math.min(width - 20, b.x - width * (prof.amp * 0.38)));
    const c4y = b.y - spanY * 0.2;

    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${midX.toFixed(1)} ${midY.toFixed(1)}`;
    d += ` C ${c3x.toFixed(1)} ${c3y.toFixed(1)}, ${c4x.toFixed(1)} ${c4y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    pts.push({ x: b.x, y: b.y });
  }

  const last = anchors[anchors.length - 1];
  const endX = Math.max(80, Math.min(width - 80, last.x + width * 0.12));
  const endY = Math.min(height - 22, last.y + 115);
  d += ` C ${(last.x + width * 0.14).toFixed(1)} ${(last.y + 42).toFixed(1)}, ${(endX - width * 0.1).toFixed(1)} ${(endY - 46).toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;

  return { d, points: pts };
}

export default function OrganicInitiativesTrail({
  activities,
  allCount,
  cocurricularCount,
  extraCount,
  actFilter,
  onFilterChange,
  onSelectInitiative,
}) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const svgRef = useRef(null);
  const glowPathRef = useRef(null);
  const mainPathRef = useRef(null);
  const travelerRef = useRef(null);
  const activeCounterRef = useRef(null);
  const nodeRefs = useRef([]);
  const dotRefs = useRef([]);

  const itemsWithVisuals = useMemo(
    () =>
      activities.map((item, idx) => ({
        ...item,
        idxLabel: String(idx + 1).padStart(2, '0'),
        visual: INITIATIVE_VISUAL_MAP[item.title] || INITIATIVE_VISUAL_MAP['National Service Scheme (NSS)'],
      })),
    [activities]
  );

  // Sync ref arrays cleanly when filter list changes
  nodeRefs.current = nodeRefs.current.slice(0, itemsWithVisuals.length);
  dotRefs.current = dotRefs.current.slice(0, itemsWithVisuals.length);

  // Refresh ScrollTrigger measurements when container resizes
  useEffect(() => {
    const canvasEl = canvasRef.current;
    if (!canvasEl || typeof ResizeObserver === 'undefined') return undefined;

    let rafId = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    });
    ro.observe(canvasEl);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  useLayoutEffect(() => {
    registerGSAP();
    const sectionEl = sectionRef.current;
    const canvasEl = canvasRef.current;
    const svgEl = svgRef.current;
    const mainPath = mainPathRef.current;
    const glowPath = glowPathRef.current;
    const traveler = travelerRef.current;

    if (!sectionEl || !canvasEl || !svgEl || !mainPath || !glowPath) return undefined;

    const reduced = prefersReducedMotion();

    const setupTrailAndTimeline = () => {
      const canvasRect = canvasEl.getBoundingClientRect();
      const width = Math.max(280, Math.round(canvasEl.clientWidth));
      const height = Math.max(400, Math.round(canvasEl.scrollHeight));
      const isMobile = window.innerWidth <= 960;

      const anchors = nodeRefs.current
        .filter(Boolean)
        .map((nodeEl) => {
          const anchorEl = nodeEl.querySelector('.organic-path-anchor') || nodeEl;
          const aRect = anchorEl.getBoundingClientRect();
          return {
            x: aRect.left - canvasRect.left + aRect.width * 0.5,
            y: aRect.top - canvasRect.top + aRect.height * 0.5,
          };
        });

      if (!anchors.length) return undefined;

      const { d, points } = buildOrganicCurveData(anchors, width, height, isMobile);

      svgEl.setAttribute('viewBox', `0 0 ${width} ${height}`);
      svgEl.setAttribute('width', String(width));
      svgEl.setAttribute('height', String(height));
      mainPath.setAttribute('d', d);
      glowPath.setAttribute('d', d);

      // Position junction rings directly onto curve waypoints
      dotRefs.current.forEach((dotEl, i) => {
        const pt = points[i];
        if (!dotEl || !pt) return;
        dotEl.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
      });

      const totalLength = mainPath.getTotalLength();
      if (!totalLength || Number.isNaN(totalLength)) return undefined;

      // Sample curve to map each anchor waypoint to its exact arc-length progress [0..1]
      const SAMPLES = 280;
      const sampled = [];
      for (let s = 0; s <= SAMPLES; s += 1) {
        const len = (s / SAMPLES) * totalLength;
        const p = mainPath.getPointAtLength(len);
        sampled.push({ progress: s / SAMPLES, x: p.x, y: p.y });
      }

      const nodeProgress = points.map((pt, idx) => {
        let bestProg = (idx + 0.5) / (points.length + 0.5);
        let bestDist = Infinity;
        for (let s = 0; s < sampled.length; s += 1) {
          const dx = sampled[s].x - pt.x;
          const dy = sampled[s].y - pt.y;
          const dist = dx * dx + dy * dy;
          if (dist < bestDist) {
            bestDist = dist;
            bestProg = sampled[s].progress;
          }
        }
        return bestProg;
      });

      // Guarantee strictly monotonic progression
      for (let i = 1; i < nodeProgress.length; i += 1) {
        if (nodeProgress[i] <= nodeProgress[i - 1] + 0.025) {
          nodeProgress[i] = Math.min(0.95, nodeProgress[i - 1] + 0.025);
        }
      }

      if (reduced) {
        gsap.set([mainPath, glowPath], {
          strokeDasharray: totalLength,
          strokeDashoffset: 0,
        });
        if (traveler) gsap.set(traveler, { opacity: 0 });
        nodeRefs.current.forEach((nodeEl) => {
          if (!nodeEl) return;
          nodeEl.classList.add('is-reached');
          const shutter = nodeEl.querySelector('.organic-shutter');
          const img = nodeEl.querySelector('img');
          const meta = nodeEl.querySelector('.organic-meta');
          if (shutter) gsap.set(shutter, { clearProps: 'all' });
          if (img) gsap.set(img, { scale: 1, clearProps: 'transform' });
          if (meta) gsap.set(meta, { opacity: 1, y: 0 });
        });
        dotRefs.current.forEach((dotEl) => {
          if (dotEl) gsap.set(dotEl, { opacity: 1, scale: 1 });
        });
        if (activeCounterRef.current) {
          activeCounterRef.current.textContent = `${String(points.length).padStart(2, '0')} / ${String(points.length).padStart(2, '0')}`;
        }
        return undefined;
      }

      // Initialize hidden strokes & pre-reveal frame transforms
      gsap.set([mainPath, glowPath], {
        strokeDasharray: totalLength,
        strokeDashoffset: totalLength,
      });

      const startPt = mainPath.getPointAtLength(0);
      if (traveler) {
        gsap.set(traveler, {
          attr: { cx: startPt.x, cy: startPt.y },
          opacity: 0.95,
        });
      }

      const clipStarts = [
        'inset(0% 0% 100% 0%)',
        'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
        'inset(100% 0% 0% 0%)',
        'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)',
      ];
      const clipEndRect = 'inset(0% 0% 0% 0%)';
      const clipEndPoly = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';

      const ctx = gsap.context(() => {
        // Word-by-word entrance for left editorial heading
        const titleUnits = sectionEl.querySelectorAll('.organic-rail .split-unit');
        if (titleUnits.length) {
          gsap.from(titleUnits, {
            yPercent: 112,
            opacity: 0,
            duration: 0.72,
            stagger: 0.045,
            ease: 'power4.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sectionEl.querySelector('.organic-rail'),
              start: 'top 84%',
              once: true,
            },
          });
        }

        // Master ScrollTrigger scrubbed timeline synchronizing SVG path + all floating reveals
        const master = gsap.timeline({
          scrollTrigger: {
            trigger: canvasEl,
            start: isMobile ? 'top 80%' : 'top 74%',
            end: isMobile ? 'bottom 72%' : 'bottom 76%',
            scrub: 0.7,
            refreshPriority: 0,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              // Keep traveler aligned cleanly after any resize or pin-spacing refresh
              const ratio = self ? self.progress : 0;
              const curPt = mainPath.getPointAtLength(ratio * totalLength);
              if (traveler) {
                traveler.setAttribute('cx', curPt.x.toFixed(1));
                traveler.setAttribute('cy', curPt.y.toFixed(1));
              }
            },
            onUpdate: (self) => {
              const p = self.progress;
              const drawPt = mainPath.getPointAtLength(p * totalLength);
              if (traveler) {
                traveler.setAttribute('cx', drawPt.x.toFixed(1));
                traveler.setAttribute('cy', drawPt.y.toFixed(1));
              }

              let activeCount = 0;
              nodeRefs.current.forEach((nodeEl, i) => {
                if (!nodeEl) return;
                const threshold = (nodeProgress[i] ?? 1) - 0.02;
                const reached = p >= threshold;
                nodeEl.classList.toggle('is-reached', reached);
                if (reached) activeCount = i + 1;
              });

              if (activeCounterRef.current) {
                activeCounterRef.current.textContent = `${String(activeCount).padStart(2, '0')} / ${String(points.length).padStart(2, '0')}`;
              }
            },
          },
        });

        // Normalize master timeline length to 1.0
        master.to(
          [mainPath, glowPath],
          {
            strokeDashoffset: 0,
            duration: 1,
            ease: 'none',
          },
          0
        );

        nodeRefs.current.forEach((nodeEl, i) => {
          if (!nodeEl) return;
          const shutter = nodeEl.querySelector('.organic-shutter');
          const img = nodeEl.querySelector('img');
          const meta = nodeEl.querySelector('.organic-meta');
          const dotEl = dotRefs.current[i];

          const p = nodeProgress[i] ?? (i + 1) / (nodeRefs.current.length + 1);
          const revealStart = Math.max(0, p - 0.068);
          const revealDur = Math.min(0.11, 1 - revealStart);
          const clipIdx = i % clipStarts.length;
          const isPolygonClip = clipIdx === 1 || clipIdx === 3;

          if (shutter) {
            master.fromTo(
              shutter,
              {
                clipPath: clipStarts[clipIdx],
                y: isMobile ? 16 : 26,
                opacity: 0.14,
              },
              {
                clipPath: isPolygonClip ? clipEndPoly : clipEndRect,
                y: 0,
                opacity: 1,
                duration: revealDur,
                ease: 'power3.out',
              },
              revealStart
            );
          }

          if (img) {
            master.fromTo(
              img,
              { scale: 1.13 },
              {
                scale: 1,
                duration: Math.min(0.14, revealDur * 1.25),
                ease: 'power2.out',
              },
              revealStart
            );
          }

          if (meta) {
            master.fromTo(
              meta,
              { opacity: 0.2, y: 14 },
              {
                opacity: 1,
                y: 0,
                duration: revealDur * 0.88,
                ease: 'power2.out',
              },
              Math.min(0.95, revealStart + revealDur * 0.22)
            );
          }

          if (dotEl) {
            master.fromTo(
              dotEl,
              { opacity: 0, scale: 0.2, transformOrigin: 'center center' },
              {
                opacity: 1,
                scale: 1,
                duration: Math.min(0.045, 1 - Math.max(0, p - 0.018)),
                ease: 'back.out(2)',
              },
              Math.max(0, p - 0.018)
            );
          }
        });
      }, sectionEl);

      return ctx;
    };

    let ctx = setupTrailAndTimeline();
    const initRaf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const onResize = () => {
      if (ctx) ctx.revert();
      ctx = setupTrailAndTimeline();
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(initRaf);
      window.removeEventListener('resize', onResize);
      if (ctx) ctx.revert();
    };
  }, [itemsWithVisuals]);

  return (
    <section
      ref={sectionRef}
      id="clubs"
      className="organic-section band-navy"
      aria-labelledby="clubs-title"
    >
      {/* Subtle architectural dark Navy/Teal background atmosphere */}
      <div className="organic-backdrop" aria-hidden="true" />

      <div className="organic-shell">
        {/* LEFT STICKY EDITORIAL PANEL (inspired by reference split composition) */}
        <aside className="organic-rail" aria-label="Clubs, Cultural Life and Coaching overview">
          <div className="organic-rail-sticky">
            <div className="organic-kicker">
              <span className="organic-kicker-dot" aria-hidden="true" />
              <span>STUDENT LIFE • CAMPUS INITIATIVES</span>
            </div>

            <h2 id="clubs-title" className="organic-title">
              <SplitText
                mode="words"
                highlightUnderline={false}
                segments={['Beyond the ', { text: 'Classroom', em: true }]}
              />
            </h2>

            <p className="organic-subtitle">Clubs, Cultural Life &amp; Coaching</p>

            <p className="organic-intro">
              Explore the clubs, vocational skills and competitive examination coaching initiatives
              available to students.
            </p>

            {/* Preserved Filter Tabs + Live Trail Progress Indicator */}
            <div
              className="organic-filters"
              role="tablist"
              aria-label="Filter student clubs and activities"
            >
              {[
                { key: 'all', label: `All Initiatives (${allCount})` },
                { key: 'cocurricular', label: `Clubs & Cultural (${cocurricularCount})` },
                { key: 'extracurricular', label: `Coaching & Vocational (${extraCount})` },
              ].map((tab) => {
                const isActive = actFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`organic-pill-btn${isActive ? ' is-active' : ''}`}
                    onClick={() => onFilterChange(tab.key)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="clubsFilterPill"
                        className="organic-pill-bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="organic-pill-label">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="organic-rail-footer">
              <div className="organic-progress-readout">
                <span className="organic-progress-label">Trail Sequence</span>
                <strong ref={activeCounterRef} className="organic-progress-val">
                  00 / {String(itemsWithVisuals.length).padStart(2, '0')}
                </strong>
              </div>
              <p className="organic-auth-note">
                Campus scenes use verified Noble College photography; workshop and study cells feature
                representative editorial visuals.
              </p>
            </div>
          </div>
        </aside>

        {/* RIGHT EXPANSIVE CANVAS: WINDING ORGANIC SVG PATH + FLOATING COMPOSITIONS */}
        <div ref={canvasRef} className="organic-canvas">
          <svg
            ref={svgRef}
            className="organic-svg-layer"
            aria-hidden="true"
            fill="none"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="organicStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                <stop offset="48%" stopColor="#7ED4D8" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.94" />
              </linearGradient>
              <filter id="organicGlowFilter" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4.5" result="blur" />
              </filter>
            </defs>

            {/* Soft Teal Glow Halo Behind Main Curve */}
            <path
              ref={glowPathRef}
              stroke="#7ED4D8"
              strokeOpacity="0.34"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#organicGlowFilter)"
            />

            {/* Crisp Primary Organic White-to-Teal Winding Line */}
            <path
              ref={mainPathRef}
              stroke="url(#organicStrokeGrad)"
              strokeWidth="4.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Illuminated Node Connection Rings at Path Anchors */}
            {itemsWithVisuals.map((item, idx) => (
              <g
                key={item.title}
                ref={(el) => {
                  dotRefs.current[idx] = el;
                }}
                className="organic-svg-node"
              >
                <circle r="11" fill="rgba(126, 212, 216, 0.22)" />
                <circle r="5" fill="#FFFFFF" stroke="#075B60" strokeWidth="2.5" />
              </g>
            ))}

            {/* Live Traveling Sparkle Tip */}
            <circle
              ref={travelerRef}
              r="7.5"
              fill="#7ED4D8"
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
          </svg>

          {/* 11 Floating Asymmetric Photograph & Content Nodes */}
          <div className="organic-nodes-list">
            {itemsWithVisuals.map((item, idx) => {
              const { visual } = item;
              return (
                <article
                  key={item.title}
                  ref={(el) => {
                    nodeRefs.current[idx] = el;
                  }}
                  className={`organic-node organic-node--${visual.slot.layout} organic-layer--${visual.slot.layer}`}
                  style={{
                    '--slot-left': `${visual.slot.leftPct}%`,
                    '--slot-width': `${visual.slot.widthPct}%`,
                  }}
                >
                  <div className="organic-node-frame-wrap">
                    {/* Curve junction probe point anchored cleanly alongside frame perimeter */}
                    <span className="organic-path-anchor" aria-hidden="true" />

                    <button
                      type="button"
                      className="organic-shutter"
                      style={{ aspectRatio: visual.aspect }}
                      onClick={() =>
                        onSelectInitiative({
                          name: visual.image,
                          width: visual.width,
                          height: visual.height,
                          alt: visual.alt,
                          kicker: `${item.idxLabel} • ${item.badge}`,
                          title: item.title,
                          desc: `${item.copy} (${visual.caption})`,
                        })
                      }
                      aria-label={`Inspect ${item.title} — ${visual.sourceLabel}`}
                    >
                      <div
                        className="organic-img-inner"
                        style={{ '--focal': visual.focal }}
                      >
                        <OptimizedImage
                          name={visual.image}
                          alt={visual.alt}
                          width={visual.width}
                          height={visual.height}
                          sizes="(max-width: 960px) 84vw, 38vw"
                        />
                      </div>
                      <span className="organic-photo-scrim" aria-hidden="true" />
                      <span
                        className={`organic-auth-pill${visual.authentic ? ' is-authentic' : ''}`}
                      >
                        {visual.sourceLabel}
                      </span>
                      <span className="organic-inspect-icon" aria-hidden="true">
                        <ArrowUpRight size={15} strokeWidth={2} />
                      </span>
                    </button>
                  </div>

                  <div className="organic-meta">
                    <div className="organic-meta-kicker">
                      <span className="organic-meta-num">{item.idxLabel}</span>
                      <span>{item.badge}</span>
                    </div>
                    <h3 className="organic-meta-title">{item.title}</h3>
                    <p className="organic-meta-copy">{item.copy}</p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Strong Visual Trail Conclusion Marker */}
          <div className="organic-conclusion">
            <span className="organic-conclusion-badge">
              End of Pathway • {itemsWithVisuals.length} Student Initiatives Connected
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
