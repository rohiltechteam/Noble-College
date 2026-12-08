import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import {
  ADDITIONAL_FACILITIES,
  INFRASTRUCTURE_CHAPTERS,
  INFRASTRUCTURE_PHOTOS,
  LIBRARY_DETAILS,
} from '../data/collegeData';
import { runInfrastructureAnimations } from '../animations/infrastructureAnimations';
import SplitText from '../components/SplitText';
import SectionHeader from '../components/SectionHeader';
import StatusBadge from '../components/StatusBadge';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import OptimizedImage from '../components/OptimizedImage';
import MagneticButton from '../components/MagneticButton';
import TiltCard from '../components/TiltCard';
import CinematicCarousel from '../components/CinematicCarousel';
import LiquidMorphBackdrop from '../components/LiquidMorphBackdrop';
import WireframeOrbit from '../components/WireframeOrbit';
import '../styles/infrastructure.css';

export default function Infrastructure() {
  const pageRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    document.title = 'Infrastructure & Facilities — Noble College';
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      runInfrastructureAnimations(pageRef.current, (idx) => {
        setActiveIdx(idx);
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const activeChapter = INFRASTRUCTURE_CHAPTERS[activeIdx];

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* 1. CINEMATIC LAYERED FACILITY HERO */}
        <PageHero
          titleId="infra-page-title"
          tone="teal"
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Infrastructure & Facilities' },
          ]}
          morphPhrases={[
            'Campus Architecture & Learning Spaces',
            'ICT Classrooms & Modern Laboratories',
            'Seminar Hall & Library Reading Rooms',
          ]}
          headlineSegments={['Space to Explore. Room to ', { text: 'Excel.', em: true }]}
          lead="Purposefully organized classrooms, modern laboratories, seminar venues, quiet library rooms, and ICT-enabled teaching environments supporting attentive scholarship."
          bgImage={{ name: 'infrastructure-lab', width: 1376, height: 768 }}
          focalPoint="center 35%"
          insetImage={{
            name: 'infrastructure-hall',
            alt: 'Spacious ICT-enabled lecture and seminar hall at Noble College',
            width: 1376,
            height: 768,
            caption: 'ICT Lecture & Seminar Hall',
          }}
          ambientNode={
            <>
              <LiquidMorphBackdrop variant="cta-teal" />
              <WireframeOrbit size={160} className="hero-orbit-corner" accent="rgba(255, 255, 255, 0.35)" />
            </>
          }
        />

        {/* 2. SCROLL-LINKED INTERACTIVE FACILITIES STORYTELLING */}
        <section id="facilities-grid" className="section band-neutral" aria-labelledby="infra-story-title">
          <div className="container">
            <h2 id="infra-story-title" className="sr-only">
              Campus Facilities Showcase
            </h2>

            <div className="infra-layout">
              <div className="infra-chapters-wrap">
                <div className="infra-rail-track" aria-hidden="true">
                  <div className="infra-rail-fill" />
                </div>
                <div className="infra-chapters" id="infra-chapters">
                  {INFRASTRUCTURE_CHAPTERS.map((chapter, idx) => (
                    <button
                      type="button"
                      key={chapter.caption}
                      className={`infra-chapter${activeIdx === idx ? ' is-active' : ''}`}
                      onClick={() => setActiveIdx(idx)}
                    >
                      <div className="eyebrow" style={{ marginBottom: '8px' }}>
                        {chapter.kicker}
                      </div>
                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: 'clamp(1.42rem, 2.2vw, 1.9rem)',
                          marginBottom: '8px',
                        }}
                      >
                        {chapter.title}
                      </h3>
                      <p className="lead-copy" style={{ fontSize: '0.94rem' }}>
                        {chapter.copy}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="infra-stage">
                <TiltCard className="infra-cinema" maxTilt={4}>
                  {INFRASTRUCTURE_PHOTOS.map((photo, idx) => (
                    <OptimizedImage
                      key={photo.name}
                      name={photo.name}
                      alt={photo.alt}
                      className={`infra-photo${activeChapter.photoIndex === idx ? ' is-active' : ''}`}
                      width={photo.width}
                      height={photo.height}
                      sizes="(max-width: 960px) 100vw, 48vw"
                    />
                  ))}
                </TiltCard>
                <div className="infra-caption-bar">
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.84rem', fontWeight: 700 }}>
                    {activeChapter.caption}
                  </span>
                  <div className="infra-dots" aria-hidden="true">
                    {INFRASTRUCTURE_CHAPTERS.map((chap, idx) => (
                      <span
                        key={chap.caption}
                        className={`infra-dot${activeIdx === idx ? ' is-active' : ''}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SUPPORT FACILITIES CAROUSEL & LIBRARY LEDGER */}
        <section id="support-facilities" className="section band-surface" aria-labelledby="add-fac-title">
          <div className="container">
            <SectionHeader
              eyebrow="Support & Auxiliary Facilities"
              headingId="add-fac-title"
              segments={['Digital, Sports & ', { text: 'Campus Support.', em: true }]}
              lead="Verified campus infrastructure alongside auxiliary amenities marked transparently when details are confirmed via the College Office."
            />

            <div className="infra-fac-carousel-stage">
              <CinematicCarousel
                items={ADDITIONAL_FACILITIES}
                desktopCols={2}
                ariaLabel="Campus Facilities & Support Carousel"
                renderItem={(item) => (
                  <TiltCard maxTilt={3} className="infra-carousel-card">
                    <article
                      className="pillar-chip"
                      style={{ backgroundColor: 'var(--neutral-surface)', padding: '26px', height: '100%' }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                        <span className="pillar-kicker" style={{ marginBottom: 0 }}>Facility Record</span>
                        <StatusBadge status={item.status} />
                      </div>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.42rem', marginBottom: '8px' }}>
                        {item.title}
                      </h3>
                      <p style={{ fontSize: '0.92rem', color: 'var(--neutral-muted)', lineHeight: 1.65 }}>
                        {item.desc}
                      </p>
                    </article>
                  </TiltCard>
                )}
              />
            </div>

            <div id="library" style={{ marginTop: 'clamp(44px, 5.5vw, 68px)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', marginBottom: '16px' }}>
                Library &amp; Digital Learning Resources
              </h3>
              <div className="pillars-2col infra-lib-grid" style={{ marginBlock: 0 }}>
                {LIBRARY_DETAILS.map((lib) => (
                  <article
                    key={lib.label}
                    className="pillar-chip infra-lib-card"
                    style={{ backgroundColor: 'var(--neutral-surface)', padding: '22px' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <span className="pillar-kicker" style={{ marginBottom: 0 }}>{lib.label}</span>
                      <StatusBadge status={lib.status} />
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600 }}>
                      {lib.value}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. CAMPUS VISIT CTA (FULL-WIDTH CIRCULAR PARALLAX CAMPUS BACKDROP) */}
        <section className="section band-navy infra-cta-banner" aria-labelledby="infra-cta-title">
          <div className="infra-cta-backdrop circular-reveal" aria-hidden="true">
            <OptimizedImage
              name="hero-campus"
              alt=""
              width={1376}
              height={768}
              sizes="100vw"
            />
          </div>
          <div className="container closing-split">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>Visit Our Campus</span>
              </div>
              <h2 id="infra-cta-title" className="editorial-h2" data-scroll-split>
                <SplitText
                  mode="words"
                  segments={['Tour Palavanatham ', { text: 'In Person.', em: true }]}
                />
              </h2>
              <p className="lead-copy reveal-up" style={{ marginTop: '16px', marginBottom: '24px' }}>
                Prospective students and parents are welcome Monday to Saturday (9:30 AM – 3:30 PM)
                to inspect classrooms, laboratories, and library spaces.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                <MagneticButton>
                  <Link to="/contact" className="btn btn-teal">
                    <span>Directions &amp; Office Hours</span>
                    <ArrowRight size={16} strokeWidth={2} />
                  </Link>
                </MagneticButton>
                <Link to="/campus-life" className="btn btn-light">
                  <span>Explore Campus Life</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
