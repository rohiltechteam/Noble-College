import { useEffect, useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { STUDENT_LIFE_TIMELINE } from '../data/collegeData';
import { runStudentLifeAnimations } from '../animations/studentLifeAnimations';
import SplitText from '../components/SplitText';
import PageTransition from '../components/PageTransition';
import OptimizedImage from '../components/OptimizedImage';
import MagneticButton from '../components/MagneticButton';
import '../styles/student-life.css';

export default function StudentLife() {
  const pageRef = useRef(null);

  useEffect(() => {
    document.title = 'Student Life — Noble College';
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      runStudentLifeAnimations(pageRef.current);
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* Page Hero (Navy Brand Band with Burgundy Diagonal) */}
        <section className="page-hero band-navy" aria-labelledby="sl-page-title">
          <div className="page-hero-geo" aria-hidden="true">
            <div
              className="geo-shape"
              style={{
                position: 'absolute',
                right: 0,
                top: 0,
                width: '45%',
                height: '100%',
                background: 'linear-gradient(155deg, rgba(112, 36, 59, 0.55), rgba(7, 91, 96, 0.35))',
                clipPath: 'polygon(18% 0, 100% 0, 100% 100%, 0 85%)',
              }}
            />
          </div>
          <div className="container">
            <div className="breadcrumb">
              <Link to="/">Home</Link> <span>/</span> <span>Student Life</span>
            </div>
            <div className="split-header" style={{ marginBottom: 0 }}>
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-bar" aria-hidden="true" />
                  <span>Co-Educational Community</span>
                </div>
                <h1 id="sl-page-title" className="hero-headline" style={{ maxWidth: '14ch' }} data-hero-split>
                  <SplitText
                    mode="chars"
                    segments={['Make Memories. Build ', { text: 'Capabilities.', em: true }]}
                  />
                </h1>
              </div>
              <p className="lead-copy hero-fade">
                Across our inclusive campus, students collaborate through academic study,
                co-curricular engagement, and personal development.
              </p>
            </div>
          </div>
        </section>

        {/* Co-Ed Student Community Feature */}
        <section className="section band-neutral" aria-labelledby="community-title">
          <div className="container student-top-grid" style={{ marginBottom: 0 }}>
            <div className="photo-frame img-mask-reveal" style={{ aspectRatio: '4 / 3' }}>
              <OptimizedImage
                name="student-life"
                alt="Male and female college students collaborating outdoors on campus over notebooks and laptops"
                className="parallax-slow"
                width={1200}
                height={896}
                sizes="(max-width: 960px) 100vw, 48vw"
                priority
              />
            </div>
            <div>
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>Campus Experience</span>
              </div>
              <h2 id="community-title" className="editorial-h2" data-scroll-split>
                <SplitText
                  mode="words"
                  segments={['Inclusive & Collaborative ', { text: 'Learning.', em: true }]}
                />
              </h2>
              <p className="lead-copy reveal-up" style={{ marginTop: '18px' }}>
                Noble College brings male and female learners together in an encouraging
                co-educational environment where peer discussion, academic events, and shared
                participation cultivate lifelong confidence.
              </p>
              <div className="pillars-2col">
                <div className="pillar-chip reveal-up">
                  <div className="pillar-kicker">Environment</div>
                  <div style={{ fontWeight: 700 }}>Co-Educational Campus</div>
                </div>
                <div className="pillar-chip reveal-up">
                  <div className="pillar-kicker">Culture</div>
                  <div style={{ fontWeight: 700 }}>Peer Collaboration</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Horizontal Scroll Timeline (Royal Burgundy Brand Band) */}
        <section className="section band-burgundy" aria-labelledby="sl-timeline-title">
          <div className="container" style={{ marginBottom: '32px' }}>
            <div className="eyebrow">
              <span className="eyebrow-bar" aria-hidden="true" />
              <span>Pillars of Campus Life</span>
            </div>
            <h2 id="sl-timeline-title" className="editorial-h2" data-scroll-split>
              <SplitText
                mode="words"
                segments={['Engagement Beyond the ', { text: 'Classroom.', em: true }]}
              />
            </h2>
          </div>

          <div className="timeline-viewport" id="timeline-pin">
            <div className="container">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '22px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-ui)',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.72)',
                  }}
                >
                  Student Experience Timeline &rarr;
                </span>
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.78rem', color: 'rgba(255,255,255,0.82)' }}>
                  Scroll to traverse
                </span>
              </div>

              <div className="timeline-track" id="timeline-track">
                {STUDENT_LIFE_TIMELINE.map((node) => (
                  <article className="timeline-node" key={node.num}>
                    <div className="timeline-num">{node.num}</div>
                    <h3 className="timeline-title">{node.title}</h3>
                    <p className="timeline-copy">{node.copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Next Section Link (Soft Neutral Surface) */}
        <section className="section band-soft" aria-label="Explore Achievements and Admissions">
          <div
            className="container"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '24px',
            }}
          >
            <div>
              <h2 className="editorial-h2" style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.8rem)' }}>
                Discover Student Achievements
              </h2>
              <p className="lead-copy" style={{ marginTop: '8px' }}>
                See how academic commitment translates into university distinction.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
              <MagneticButton>
                <Link to="/achievements" className="btn btn-primary">
                  <span>View Achievements</span>
                  <span className="btn-arrow" aria-hidden="true">
                    <ArrowRight size={17} strokeWidth={2} />
                  </span>
                </Link>
              </MagneticButton>
              <Link to="/admissions" className="btn btn-outline">
                <span>Apply / Enquire</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
