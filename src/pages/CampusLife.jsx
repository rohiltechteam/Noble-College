import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import {
  HOME_GALLERY_ITEMS,
  STUDENT_ACTIVITIES,
  STUDENT_LIFE_TIMELINE,
  STUDENT_SUPPORT_SERVICES,
} from '../data/collegeData';
import { VERIFICATION_STATUS } from '../data/verificationRegister';
import { runStudentLifeAnimations } from '../animations/studentLifeAnimations';
import SplitText from '../components/SplitText';
import SectionHeader from '../components/SectionHeader';
import StatusBadge from '../components/StatusBadge';
import PageTransition from '../components/PageTransition';
import OptimizedImage from '../components/OptimizedImage';
import MagneticButton from '../components/MagneticButton';
import Modal from '../components/Modal';
import PageHero from '../components/PageHero';
import TiltCard from '../components/TiltCard';
import CinematicCarousel from '../components/CinematicCarousel';
import AmbientParticles from '../components/AmbientParticles';
import LiquidMorphBackdrop from '../components/LiquidMorphBackdrop';
import MorphingKicker from '../components/MorphingKicker';
import OrganicInitiativesTrail from '../components/OrganicInitiativesTrail';
import '../styles/student-life.css';

export default function CampusLife() {
  const pageRef = useRef(null);
  const [actFilter, setActFilter] = useState('all');
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    document.title = 'Campus Life & Student Community — Noble College';
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      runStudentLifeAnimations(pageRef.current);
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const cocurricularCount = STUDENT_ACTIVITIES.filter((a) => a.cat === 'cocurricular').length;
  const extraCount = STUDENT_ACTIVITIES.filter((a) => a.cat === 'extracurricular').length;

  const filteredActivities = STUDENT_ACTIVITIES.filter(
    (item) => actFilter === 'all' || item.cat === actFilter
  );

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* 1. CINEMATIC CAMPUS LIFE HERO */}
        <PageHero
          titleId="sl-page-title"
          tone="navy"
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Campus Life' },
          ]}
          morphPhrases={[
            'Co-Educational Community',
            'NSS, RRC & Fine Arts Forums',
            'Free Coaching & Skill Cells',
          ]}
          headlineSegments={['Make Memories. Build ', { text: 'Capabilities.', em: true }]}
          lead="Across our inclusive campus, students collaborate through academic study, clubs and associations, cultural expression, free exam coaching, and personal growth."
          bgImage={{ name: 'student-life', width: 1200, height: 896 }}
          focalPoint="center 32%"
          insetImage={{
            name: 'hero-campus',
            alt: 'Noble College co-educational campus building',
            width: 1376,
            height: 768,
            caption: 'Palavanatham Campus',
          }}
          ambientNode={
            <>
              <LiquidMorphBackdrop variant="hero-navy" />
              <AmbientParticles tone="light" density={22} />
            </>
          }
        />

        {/* 2. CAMPUS OVERVIEW & STUDENT EXPERIENCES */}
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
                <span>Campus Overview &amp; Support</span>
              </div>
              <h2 id="community-title" className="editorial-h2" data-scroll-split>
                <SplitText
                  mode="words"
                  segments={['Inclusive & Collaborative ', { text: 'Learning.', em: true }]}
                />
              </h2>
              <p className="lead-copy reveal-up" style={{ marginTop: '18px' }}>
                Noble College brings male and female learners together in an encouraging
                co-educational environment where peer discussion, NSS outreach, Red Ribbon Club
                initiatives, Fine Arts, and faculty mentorship cultivate lifelong confidence.
              </p>
              <div className="pillars-2col">
                <div className="pillar-chip reveal-up">
                  <div className="pillar-kicker">Environment</div>
                  <div style={{ fontWeight: 700 }}>Co-Educational Community</div>
                </div>
                <div className="pillar-chip reveal-up">
                  <div className="pillar-kicker">Student Support</div>
                  <div style={{ fontWeight: 700 }}>Free Coaching &amp; Scholarships</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <Link to="/infrastructure" className="btn btn-primary">
                  <span>Tour Campus Facilities</span>
                  <ArrowRight size={16} strokeWidth={2} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 3. HORIZONTAL SCROLL TIMELINE */}
        <section className="section band-teal" aria-labelledby="sl-timeline-title">
          <div className="container" style={{ marginBottom: '32px' }}>
            <div className="eyebrow">
              <span className="eyebrow-bar" aria-hidden="true" />
              <span>Pillars of Campus Life</span>
            </div>
            <h2 id="sl-timeline-title" className="editorial-h2" data-scroll-split>
              <SplitText
                mode="words"
                segments={['Life Beyond the ', { text: 'Classroom.', em: true }]}
              />
            </h2>
          </div>

          <div className="container timeline-pin-wrap" id="timeline-pin">
            <div className="timeline-track" id="timeline-track">
              {STUDENT_LIFE_TIMELINE.map((card) => (
                <article className="timeline-card" key={card.num}>
                  <div>
                    <div className="timeline-num">{card.num}</div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.55rem',
                        marginTop: '14px',
                        marginBottom: '8px',
                      }}
                    >
                      {card.title}
                    </h3>
                    <p style={{ fontSize: '0.94rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.65 }}>
                      {card.copy}
                    </p>
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-ui)',
                      fontSize: '0.7rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.72)',
                    }}
                  >
                    Noble College Experience
                  </div>
                </article>
              ))}
            </div>
            <div className="timeline-progress-track" aria-hidden="true">
              <div className="timeline-progress-fill" />
            </div>
          </div>
        </section>

        {/* 4. CLUBS, CULTURAL LIFE & COACHING — ORGANIC SVG LINE SCROLL EXPERIENCE */}
        <OrganicInitiativesTrail
          activities={filteredActivities}
          allCount={STUDENT_ACTIVITIES.length}
          cocurricularCount={cocurricularCount}
          extraCount={extraCount}
          actFilter={actFilter}
          onFilterChange={setActFilter}
          onSelectInitiative={setSelectedPhoto}
        />

        {/* 4B. STUDENT SUPPORT, PLACEMENT & ALUMNI NETWORK */}
        <section id="student-support" className="section band-surface" aria-labelledby="student-support-title">
          <div className="container">
            <SectionHeader
              eyebrow="Student Services"
              headingId="student-support-title"
              segments={['Student Support, Placement & ', { text: 'Alumni Network.', em: true }]}
              lead="Institutional guidance and support structures accompanying academic learning."
            />
            <div className="pillars-2col sl-support-grid" style={{ marginBlock: 0 }}>
              {STUDENT_SUPPORT_SERVICES.map((srv) => (
                <article
                  key={srv.title}
                  className="pillar-chip sl-support-card"
                  style={{ backgroundColor: 'var(--neutral-surface)', padding: '22px' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span className="pillar-kicker" style={{ marginBottom: 0 }}>Student Service</span>
                    <StatusBadge status={srv.status} />
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.28rem', marginBottom: '6px' }}>
                    {srv.title}
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--neutral-muted)', lineHeight: 1.6 }}>
                    {srv.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. INTERACTIVE CAMPUS GALLERY CAROUSEL */}
        <section id="gallery" className="section band-neutral" aria-labelledby="campus-gallery-title">
          <div className="container">
            <SectionHeader
              eyebrow="Campus Gallery"
              headingId="campus-gallery-title"
              segments={['Spaces in ', { text: 'Focus.', em: true }]}
              lead="Swipe or drag through verified campus spaces and select any photograph to inspect it in full detail."
            />

            <CinematicCarousel
              items={HOME_GALLERY_ITEMS}
              desktopCols={2}
              ariaLabel="Campus Gallery Photo Carousel"
              renderItem={(item) => (
                <TiltCard maxTilt={3}>
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(item)}
                    className="photo-frame campus-gallery-card"
                    style={{
                      width: '100%',
                      aspectRatio: '16 / 10',
                      textAlign: 'left',
                      border: '1px solid var(--neutral-line)',
                    }}
                  >
                    <OptimizedImage
                      name={item.name}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      sizes="(max-width: 640px) 86vw, 48vw"
                    />
                    <span
                      style={{
                        position: 'absolute',
                        insetInline: 0,
                        bottom: 0,
                        padding: '18px 22px',
                        background: 'linear-gradient(to top, rgba(86, 0, 15, 0.92), transparent)',
                        color: '#FFFFFF',
                      }}
                    >
                      <span style={{ display: 'block', fontSize: '0.68rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent-on-dark)', fontWeight: 800 }}>
                        {item.kicker}
                      </span>
                      <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                        {item.title}
                      </strong>
                    </span>
                  </button>
                </TiltCard>
              )}
            />
          </div>
        </section>

        {/* 6. CLOSING CTA */}
        <section className="section band-navy" aria-labelledby="sl-cta-title">
          <div className="container closing-split">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <MorphingKicker
                  phrases={[
                    'Join Our Campus',
                    'NSS, RRC & Fine Arts',
                    'Free Exam Coaching & Skills',
                  ]}
                />
              </div>
              <h2 id="sl-cta-title" className="editorial-h2" data-scroll-split>
                <SplitText mode="words" segments={['Experience Noble ', { text: 'College.', em: true }]} />
              </h2>
              <p className="lead-copy reveal-up" style={{ marginTop: '16px', marginBottom: '24px' }}>
                Plan a campus visit to Palavanatham, Aruppukottai or prepare an admission enquiry.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                <MagneticButton>
                  <Link to="/apply" className="btn btn-teal">
                    <span>Apply Now</span>
                    <ArrowRight size={16} strokeWidth={2} />
                  </Link>
                </MagneticButton>
                <Link to="/contact" className="btn btn-light">
                  <span>Contact &amp; Directions</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Modal
          isOpen={Boolean(selectedPhoto)}
          onClose={() => setSelectedPhoto(null)}
          kicker={selectedPhoto?.kicker || 'Campus Gallery'}
          title={selectedPhoto?.title || ''}
        >
          {selectedPhoto && (
            <div>
              <div className="photo-frame" style={{ aspectRatio: '16 / 10', marginBottom: '16px' }}>
                <OptimizedImage
                  name={selectedPhoto.name}
                  alt={selectedPhoto.alt}
                  width={selectedPhoto.width}
                  height={selectedPhoto.height}
                  sizes="90vw"
                />
              </div>
              <p>{selectedPhoto.desc}</p>
            </div>
          )}
        </Modal>
      </div>
    </PageTransition>
  );
}
