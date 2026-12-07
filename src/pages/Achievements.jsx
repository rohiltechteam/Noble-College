import { useEffect, useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ACHIEVEMENT_PILLARS, ACHIEVEMENT_RECORDS } from '../data/collegeData';
import { initSharedScrollAnimations } from '../animations/sharedAnimations';
import SplitText from '../components/SplitText';
import PageTransition from '../components/PageTransition';
import TiltCard from '../components/TiltCard';
import '../styles/achievements.css';

export default function Achievements() {
  const pageRef = useRef(null);

  useEffect(() => {
    document.title = 'Achievements & Rank Holders — Noble College';
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      initSharedScrollAnimations(pageRef.current);
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* Page Hero (Navy Brand Band with Burgundy Diagonal Polygon) */}
        <section className="page-hero band-navy" aria-labelledby="ach-page-title">
          <div className="page-hero-geo" aria-hidden="true">
            <div
              className="geo-shape"
              style={{
                position: 'absolute',
                right: 0,
                top: 0,
                width: '42%',
                height: '100%',
                background: 'linear-gradient(145deg, rgba(112, 36, 59, 0.56), rgba(7, 91, 96, 0.25))',
                clipPath: 'polygon(24% 0, 100% 0, 100% 100%, 0 100%)',
              }}
            />
          </div>
          <div className="container">
            <div className="breadcrumb">
              <Link to="/">Home</Link> <span>/</span> <span>Achievements</span>
            </div>
            <div className="split-header" style={{ marginBottom: 0 }}>
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-bar" aria-hidden="true" />
                  <span>Academic Distinction</span>
                </div>
                <h1 id="ach-page-title" className="hero-headline" style={{ maxWidth: '14ch' }} data-hero-split>
                  <SplitText
                    mode="chars"
                    segments={['Every Achievement Has a ', { text: 'Story.', em: true }]}
                  />
                </h1>
              </div>
              <p className="lead-copy hero-fade">
                Academic distinction reflects consistent dedication from our students and steady
                guidance from faculty across Madurai Kamaraj University examinations and campus
                initiatives.
              </p>
            </div>
          </div>
        </section>

        {/* Achievement Pillars (Selective Neutral Band + Live SVG Draw + Orbit) */}
        <section className="section band-neutral" aria-labelledby="pillars-ach-title">
          <div className="container achievements-split">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>Scholastic Culture</span>
              </div>
              <h2 id="pillars-ach-title" className="editorial-h2" data-scroll-split>
                <SplitText
                  mode="words"
                  segments={['Recognition & ', { text: 'Excellence.', em: true }]}
                />
              </h2>
              <p className="lead-copy reveal-up" style={{ marginTop: '18px' }}>
                Noble College encourages disciplined study, conceptual mastery, and active
                participation across both university examinations and co-curricular forums.
              </p>

              <svg
                className="scroll-rotate achievements-orbit-svg"
                width="128"
                height="128"
                viewBox="0 0 120 120"
                fill="none"
                aria-hidden="true"
              >
                <circle className="svg-draw" cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 6" />
                <circle className="svg-draw" cx="60" cy="60" r="36" stroke="currentColor" strokeWidth="1.2" />
                <path className="svg-draw" d="M60 4V20M60 100V116M4 60H20M100 60H116" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </div>

            <div className="honour-list">
              {ACHIEVEMENT_PILLARS.map((pillar) => (
                <TiltCard key={pillar.idx} maxTilt={3} glowColor="rgba(11, 29, 70, 0.08)">
                  <div className="honour-item reveal-up">
                    <span className="honour-idx">{pillar.idx}</span>
                    <div>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', marginBottom: '6px' }}>
                        {pillar.title}
                      </h3>
                      <p style={{ fontSize: '0.94rem', color: 'var(--neutral-muted)' }}>
                        {pillar.copy}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* Verified Rank-Holder Archive Placeholders (Royal Burgundy Band) */}
        <section className="section band-burgundy" aria-labelledby="archive-title">
          <div className="container">
            <div className="split-header">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-bar" aria-hidden="true" />
                  <span>Official Ledger</span>
                </div>
                <h2 id="archive-title" className="editorial-h2" data-scroll-split>
                  <SplitText
                    mode="words"
                    segments={['University Rank Holders ', { text: 'Archive.', em: true }]}
                  />
                </h2>
              </div>
              <p className="lead-copy reveal-up">
                Only officially verified student names, ranks, and academic years are published here.
                Placeholder entries below await official records from the Examination Office.
              </p>
            </div>

            <div className="resource-list">
              {ACHIEVEMENT_RECORDS.map((record) => (
                <div className="resource-band reveal-up" key={record.code}>
                  <div className="resource-code" style={{ fontSize: '1.5rem' }}>
                    {record.code}
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.85)' }}>{record.desc}</div>
                  <span className="resource-tag">{record.tag}</span>
                  <Link to={record.to} className="editorial-link">
                    {record.linkLabel}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
