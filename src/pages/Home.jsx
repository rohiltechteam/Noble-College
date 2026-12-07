import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Compass, GraduationCap, Users } from 'lucide-react';
import {
  ACADEMICS_PHOTOS,
  COLLEGE_INFO,
  DEGREE_PROGRAMMES,
  HOME_DASHBOARD_METRICS,
  HOME_FEATURES,
  HOME_GALLERY_ITEMS,
  INSTITUTIONAL_STRENGTHS,
  NEWS_EVENTS_ITEMS,
} from '../data/collegeData';
import { VERIFICATION_STATUS } from '../data/verificationRegister';
import { runHomeAnimations } from '../animations/homeAnimations';
import SplitText from '../components/SplitText';
import SectionHeader from '../components/SectionHeader';
import StatusBadge from '../components/StatusBadge';
import PageTransition from '../components/PageTransition';
import TiltCard from '../components/TiltCard';
import MagneticButton from '../components/MagneticButton';
import OptimizedImage from '../components/OptimizedImage';
import ScrollFanShowcase from '../components/ScrollFanShowcase';
import AmbientParticles from '../components/AmbientParticles';
import LiquidMorphBackdrop from '../components/LiquidMorphBackdrop';
import MorphingKicker from '../components/MorphingKicker';
import CinematicCarousel from '../components/CinematicCarousel';
import '../styles/home.css';

const CREDENTIAL_MARQUEE_ITEMS = [
  'MKU Affiliated Institution',
  'ISO 9001:2015 Certified Quality System',
  'Co-Educational Arts & Science',
  'Established 2018',
  'Palavanatham, Aruppukottai',
  'Motto: FLY HIGH',
];

const STREAM_TABS = [
  { key: 'all', label: 'All Programmes' },
  { key: 'arts', label: 'Arts & Humanities' },
  { key: 'science', label: 'Science & Technology' },
  { key: 'commerce', label: 'Commerce & Management' },
];

function FeatureIcon({ type }) {
  if (type === 'graduation') return <GraduationCap size={24} strokeWidth={1.8} aria-hidden="true" />;
  if (type === 'users') return <Users size={24} strokeWidth={1.8} aria-hidden="true" />;
  return <Compass size={24} strokeWidth={1.8} aria-hidden="true" />;
}

export default function Home() {
  const pageRef = useRef(null);
  const [selectedStream, setSelectedStream] = useState('all');

  useEffect(() => {
    document.title = 'Noble College | Co-Educational Higher Education — Palavanatham, Aruppukottai';
  }, []);

  useLayoutEffect(() => {
    let cleanHome;
    const ctx = gsap.context(() => {
      cleanHome = runHomeAnimations(pageRef.current);
    }, pageRef);
    return () => {
      if (typeof cleanHome === 'function') cleanHome();
      ctx.revert();
    };
  }, []);

  const visibleProgrammes = DEGREE_PROGRAMMES.filter(
    (prog) => selectedStream === 'all' || prog.stream === selectedStream
  );

  const keyStrengths = INSTITUTIONAL_STRENGTHS.slice(0, 5);

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* 1. FULL-BLEED LAYERED CINEMATIC HERO */}
        <section className="hero-split band-navy" aria-labelledby="hero-title">
          <div className="hero-cinema-backdrop" aria-hidden="true">
            <OptimizedImage
              name="hero-campus"
              alt=""
              className="hero-cinema-img parallax-slow"
              width={1376}
              height={768}
              sizes="100vw"
              priority
            />
            <div className="hero-cinema-scrim" />
          </div>
          <div className="hero-bg-accent" aria-hidden="true" />
          <AmbientParticles tone="light" density={24} />

          <div className="container hero-grid">
            <div>
              <div className="hero-kicker-tag hero-fade">
                <span className="hero-kicker-pill">{COLLEGE_INFO.affiliation}</span>
                <span>&bull;</span>
                <MorphingKicker
                  phrases={[
                    `${COLLEGE_INFO.certificationShort} Certified`,
                    'Co-Educational Campus',
                    `Motto: ${COLLEGE_INFO.motto}`,
                  ]}
                />
              </div>

              <h1 id="hero-title" className="hero-main-headline" data-hero-split>
                <SplitText
                  mode="chars"
                  segments={['Your ', { text: 'Future', em: true }, ' Starts Here.']}
                />
              </h1>

              <p className="hero-support-copy hero-fade">
                A co-educational Arts and Science institution in Palavanatham, Aruppukottai
                committed to rural empowerment, employability, and academic discipline since 2018.
              </p>

              <div className="hero-actions hero-fade">
                <MagneticButton>
                  <Link to="/academics" className="btn btn-teal">
                    <span>Explore Programs</span>
                    <span className="btn-arrow" aria-hidden="true">
                      <ArrowRight size={17} strokeWidth={2} />
                    </span>
                  </Link>
                </MagneticButton>

                <MagneticButton>
                  <Link to="/apply" className="btn btn-light">
                    <span>Apply Now</span>
                    <span className="btn-arrow" aria-hidden="true">
                      <ArrowUpRight size={17} strokeWidth={2} />
                    </span>
                  </Link>
                </MagneticButton>
              </div>

              <div className="hero-facts-strip hero-fade">
                <div>
                  <div className="hero-fact-label">Campus</div>
                  <div className="hero-fact-val">{COLLEGE_INFO.addressShort}</div>
                </div>
                <div>
                  <div className="hero-fact-label">Identity</div>
                  <div className="hero-fact-val">Co-Educational College</div>
                </div>
                <div>
                  <div className="hero-fact-label">Motto &amp; Est.</div>
                  <div className="hero-fact-val">
                    {COLLEGE_INFO.motto} &bull; {COLLEGE_INFO.established}
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-stage">
              <div className="hero-geo-primary geo-shape geo-parallax" aria-hidden="true" />
              <div className="hero-geo-secondary geo-shape" aria-hidden="true" />
              <div className="hero-geo-pill geo-shape geo-float-loop" aria-hidden="true" />

              <div className="hero-main-frame" id="hero-main-frame">
                <span className="hero-float-pill">Co-Educational Campus</span>
                <OptimizedImage
                  name="hero-campus"
                  alt="Noble College co-educational campus building and landscaped courtyard"
                  className="hero-main-img parallax-slow"
                  width={1376}
                  height={768}
                  sizes="(max-width: 960px) 100vw, 48vw"
                  priority
                />
              </div>

              <div className="hero-sub-frame parallax-fast" id="hero-sub-frame">
                <OptimizedImage
                  name="student-life"
                  alt="Male and female students collaborating outdoors on campus"
                  width={1200}
                  height={896}
                  sizes="(max-width: 640px) 100vw, 24vw"
                  priority
                />
              </div>

              <div className="hero-orbital-seal geo-float-loop" aria-hidden="true">
                <svg
                  className="scroll-rotate"
                  viewBox="0 0 100 100"
                  fill="none"
                  style={{ position: 'absolute', inset: '5px', width: 'calc(100% - 10px)', height: 'calc(100% - 10px)', opacity: 0.55 }}
                >
                  <circle cx="50" cy="50" r="46" stroke="#7ED4D8" strokeWidth="1" strokeDasharray="3 4" />
                </svg>
                <span>
                  FLY HIGH
                  <br />
                  EST. 2018
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* VERIFIED INSTITUTIONAL CREDENTIAL RIBBON */}
        <div className="hero-credential-ribbon" aria-label="Verified Institutional Credentials">
          <div className="editorial-marquee">
            <div className="editorial-marquee-track">
              {CREDENTIAL_MARQUEE_ITEMS.map((item) => (
                <span className="editorial-marquee-item" key={item}>
                  <span className="hero-credential-dot" aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
              {CREDENTIAL_MARQUEE_ITEMS.map((item) => (
                <span
                  className="editorial-marquee-item is-marquee-dup"
                  key={`dup-${item}`}
                  aria-hidden="true"
                >
                  <span className="hero-credential-dot" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 2. INSTITUTIONAL SNAPSHOT & THREE CORE PILLARS */}
        <section className="section band-navy" aria-labelledby="highlights-title">
          <div className="container">
            <SectionHeader
              eyebrow="Institutional Snapshot"
              headingId="highlights-title"
              segments={['Standards Built on ', { text: 'Purpose.', em: true }]}
              lead="Verified institutional foundations combining Madurai Kamaraj University affiliation with ISO 9001:2015 quality discipline."
            />

            <div className="navy-dashboard" aria-label="Verified Institutional Overview">
              <div className="navy-dashboard-grid">
                {HOME_DASHBOARD_METRICS.map((item) => (
                  <div className="navy-dash-cell" key={item.id}>
                    <div className="navy-dash-val">
                      {item.countTarget ? (
                        <span className="count-up" data-target={item.countTarget}>
                          {item.displayValue}
                        </span>
                      ) : (
                        item.displayValue
                      )}
                    </div>
                    <span className="navy-dash-rule" aria-hidden="true" />
                    <div className="navy-dash-label">{item.label}</div>
                    <div className="navy-dash-sub">{item.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="feature-grid-3 home-pillars-grid">
              {HOME_FEATURES.map((feat) => (
                <div className="home-pillar-item" key={feat.id}>
                  <TiltCard className="feature-card" glowColor="rgba(255, 255, 255, 0.14)">
                    <div>
                      <div className="feature-card-head">
                        <span className="feature-icon-box">
                          <FeatureIcon type={feat.icon} />
                        </span>
                        <span className="feature-card-num">{feat.num}</span>
                      </div>
                      <h3 className="feature-card-title">{feat.title}</h3>
                      <p className="lead-copy" style={{ fontSize: '0.93rem' }}>
                        {feat.copy}
                      </p>
                    </div>

                    <Link to={feat.to} className="editorial-link" style={{ color: '#FFFFFF' }}>
                      <span>{feat.cta}</span>
                      <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                    </Link>
                  </TiltCard>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. ACADEMIC PROGRAMMES INTERACTIVE FILTER */}
        <section className="section band-surface" aria-labelledby="academics-preview-title">
          <div className="container">
            <SectionHeader
              eyebrow="Academic Programmes"
              headingId="academics-preview-title"
              segments={['UG & PG ', { text: 'Pathways.', em: true }]}
              lead="B.A., B.Sc., B.Com., M.A., M.Sc., and M.Com. degree frameworks across 14 courses (subject breakdown confirmed by College Office)."
              rightSlot={
                <div style={{ marginTop: '18px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  <Link to="/academics" className="btn btn-primary">
                    <span>Full Programme Explorer</span>
                    <ArrowRight size={16} strokeWidth={2} />
                  </Link>
                  <Link to="/departments" className="btn btn-outline">
                    <span>Departments</span>
                  </Link>
                </div>
              }
            />

            <div className="home-prog-toolbar">
              <div className="home-prog-pills" role="tablist" aria-label="Filter academic streams">
                {STREAM_TABS.map((tab) => {
                  const isActive = selectedStream === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`home-prog-pill${isActive ? ' is-active' : ''}`}
                      onClick={() => setSelectedStream(tab.key)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="homeStreamActivePill"
                          className="home-prog-pill-bg"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="home-prog-pill-label">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.78rem', color: 'var(--neutral-muted)' }}>
                Showing {visibleProgrammes.length} degree frameworks
              </span>
            </div>

            <div className="home-prog-stage">
              <CinematicCarousel
                key={selectedStream}
                items={visibleProgrammes}
                desktopCols={visibleProgrammes.length <= 2 ? 2 : 3}
                ariaLabel="Academic Degree Frameworks Carousel"
                renderItem={(prog) => {
                  const photo = ACADEMICS_PHOTOS[prog.photoIndex];
                  return (
                    <TiltCard className="home-course-card" maxTilt={4}>
                      <div className="home-course-media">
                        <OptimizedImage
                          name={photo.name}
                          alt={photo.alt}
                          width={photo.width}
                          height={photo.height}
                          sizes="(max-width: 640px) 86vw, (max-width: 1024px) 46vw, 30vw"
                        />
                      </div>
                      <div className="home-course-body">
                        <div>
                          <span className="home-course-badge">{prog.badge}</span>
                          <h3
                            style={{
                              fontFamily: 'var(--font-display)',
                              fontSize: '1.42rem',
                              marginTop: '10px',
                              marginBottom: '6px',
                            }}
                          >
                            {prog.title}
                          </h3>
                          <p style={{ fontSize: '0.9rem', color: 'var(--neutral-muted)', lineHeight: 1.62 }}>
                            {prog.desc}
                          </p>
                          <div className="home-course-meta-line">{prog.duration}</div>
                        </div>

                        <Link to={`/departments/${prog.departmentSlug}`} className="editorial-link">
                          <span>Department Stream</span>
                          <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                        </Link>
                      </div>
                    </TiltCard>
                  );
                }}
              />
            </div>
          </div>
        </section>

        {/* 4. ABOUT & MISSION SPREAD */}
        <section className="section band-neutral" aria-labelledby="intro-title">
          <div className="container about-spread-grid">
            <div className="about-media-col">
              <svg
                className="about-svg-accent"
                viewBox="0 0 120 120"
                fill="none"
                aria-hidden="true"
              >
                <path
                  className="svg-draw"
                  d="M 108 14 C 52 14, 14 52, 14 108"
                  stroke="#075B60"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              <div className="photo-frame img-mask-reveal" style={{ aspectRatio: '5 / 4.5' }}>
                <OptimizedImage
                  name="about-campus"
                  alt="Male and female students reading inside Noble College academic hall"
                  className="parallax-slow"
                  width={896}
                  height={1200}
                  sizes="(max-width: 960px) 100vw, 45vw"
                />
              </div>
              <blockquote className="about-quote-overlap parallax-fast circular-reveal">
                <p>
                  “To impart higher education to rural students with value added education and to
                  make them intellectual, self reliant and socially responsible human beings.”
                </p>
              </blockquote>
            </div>

            <div className="about-narrative-col">
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>Our Mission &amp; Rural Empowerment</span>
              </div>
              <h2 id="intro-title" className="editorial-h2" data-scroll-split>
                <SplitText
                  mode="words"
                  segments={['A Place to Learn. A Place to ', { text: 'Become.', em: true }]}
                />
              </h2>
              <p className="lead-copy reveal-up" style={{ marginTop: '18px' }}>
                Guided by our Vision—“To enlighten young minds towards employability and to achieve
                holistic development”—we pair university education with free coaching and vocational
                self-reliance.
              </p>

              <div className="pillars-2col about-pillars-wrap">
                <div className="pillar-chip about-pillar-chip">
                  <div className="pillar-kicker">Free Career Coaching</div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                    TNPSC, RRB, Banking, UPSC &amp; SSC
                  </div>
                </div>
                <div className="pillar-chip about-pillar-chip">
                  <div className="pillar-kicker">Vocational Skills</div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                    Typewriting, Tailoring &amp; Aari Work
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <MagneticButton>
                  <Link to="/about" className="btn btn-primary">
                    <span>About Us &amp; Governance</span>
                    <ArrowRight size={16} strokeWidth={2} />
                  </Link>
                </MagneticButton>
                <Link to="/downloads" className="btn btn-outline">
                  <span>Downloads &amp; Policies</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 5. CAMPUS EXPERIENCE — 3-STAGE SCROLLFANSHOWCASE */}
        <ScrollFanShowcase
          cards={HOME_GALLERY_ITEMS}
          eyebrow="Campus & Infrastructure"
          stage1Segments={['Spaces Built for ', { text: 'Discovery.', em: true }]}
          storyTitle="Built for Focused Learning"
          storyCopy="From ICT-enabled classrooms, science laboratories, and quiet reading rooms to collaborative co-educational peer spaces."
          orbitalTitle="FLY HIGH Since 2018"
          orbitalSubtitle="Palavanatham • MKU Affiliated • ISO 9001:2015 Certified"
          surfaceClass="band-teal"
          actions={[
            { label: 'Facilities & Library', to: '/infrastructure', variant: 'light' },
            { label: 'Campus Life', to: '/campus-life', variant: 'outline-brand' },
          ]}
        />

        {/* 6. WHY CHOOSE NOBLE COLLEGE */}
        <section className="section band-neutral" aria-labelledby="why-title">
          <div className="container why-split">
            <div className="why-sticky">
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>Institutional Strengths</span>
              </div>
              <h2 id="why-title" className="editorial-h2" data-scroll-split>
                <SplitText
                  mode="words"
                  segments={['Education Designed for ', { text: 'Self-Reliance.', em: true }]}
                />
              </h2>
              <p className="lead-copy reveal-up" style={{ marginTop: '16px', marginBottom: '24px' }}>
                Core facilities, qualified educators, competitive exam readiness, and scholarship
                support integrated into student life.
              </p>

              <MagneticButton>
                <Link to="/about#strengths" className="btn btn-primary">
                  <span>All 10 Strengths</span>
                  <ArrowRight size={16} strokeWidth={2} />
                </Link>
              </MagneticButton>
            </div>

            <div className="why-ledger-wrap">
              <div className="why-progress-track" aria-hidden="true">
                <div className="why-progress-fill" />
              </div>
              <div className="stagger-list">
                {keyStrengths.map((item) => (
                  <div className="why-row stagger-row" key={item.num}>
                    <span className="why-num">{item.num}</span>
                    <div>
                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.3rem',
                          marginBottom: '4px',
                        }}
                      >
                        {item.title}
                      </h3>
                      <p style={{ fontSize: '0.92rem', color: 'var(--neutral-muted)', lineHeight: 1.62 }}>
                        {item.copy}
                      </p>
                    </div>
                    <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" style={{ opacity: 0.55 }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. TRANSPARENCY & STATUTORY PORTALS */}
        <section className="section band-surface" aria-labelledby="stewardship-title">
          <div className="container">
            <div className="stewardship-card">
              <div className="stewardship-left">
                <div className="eyebrow">
                  <span className="eyebrow-bar" aria-hidden="true" />
                  <span>Governance &amp; Disclosures</span>
                </div>
                <h2 id="stewardship-title" className="editorial-h2" data-scroll-split>
                  <SplitText
                    mode="words"
                    segments={['Verified Facts & ', { text: 'Transparency.', em: true }]}
                  />
                </h2>
                <p className="lead-copy" style={{ marginTop: '14px' }}>
                  We publish verified facts openly and flag leadership conflicts, pending course
                  lists, statutory committees, and NIRF/NCTC/DDE portals until confirmed by office.
                </p>
              </div>

              <div className="stewardship-right" style={{ display: 'grid', gap: '16px' }}>
                <div className="stewardship-badges-row">
                  <StatusBadge status={VERIFICATION_STATUS.VERIFIED} customLabel="MKU & ISO 9001:2015" />
                  <StatusBadge status={VERIFICATION_STATUS.NEEDS_CONFIRMATION} />
                </div>
                <p style={{ color: 'var(--neutral-muted)', lineHeight: 1.68, fontSize: '0.94rem' }}>
                  Inspect our leadership verification records, Statutory &amp; Welfare Committees
                  directory, and the complete 17-point institutional audit ledger.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  <Link to="/research-achievements#committees" className="btn btn-primary">
                    <span>Disclosures &amp; Committees</span>
                    <ArrowRight size={16} strokeWidth={2} />
                  </Link>
                  <Link to="/research-achievements#verification-register" className="btn btn-outline">
                    <span>Verification Register</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. LATEST NOTICES & EVENTS */}
        <section className="section band-neutral" aria-labelledby="news-home-title">
          <div className="container">
            <SectionHeader
              eyebrow="Notices & Bulletin"
              headingId="news-home-title"
              segments={['Campus ', { text: 'Announcements.', em: true }]}
              lead="Verified institutional dispatches and calendar status updates."
              rightSlot={
                <div style={{ marginTop: '18px' }}>
                  <Link to="/news-events" className="btn btn-primary">
                    <span>All News &amp; Events</span>
                    <ArrowRight size={16} strokeWidth={2} />
                  </Link>
                </div>
              }
            />

            <div className="home-news-grid">
              {NEWS_EVENTS_ITEMS.slice(0, 3).map((item) => (
                <Link to={`/news-events/${item.slug}`} className="home-news-card" key={item.slug}>
                  <div className="home-news-media">
                    <span className="home-news-category-pill">{item.categoryLabel}</span>
                    <OptimizedImage
                      name={item.image}
                      alt={item.title}
                      width={item.imageWidth}
                      height={item.imageHeight}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 32vw"
                    />
                  </div>

                  <div className="home-news-body">
                    <div>
                      <div className="home-news-meta-top">
                        <span className="home-news-date">{item.dateLabel}</span>
                        <StatusBadge status={item.status} />
                      </div>
                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: 'clamp(1.18rem, 1.55vw, 1.38rem)',
                          lineHeight: 1.25,
                          marginTop: '12px',
                          marginBottom: '8px',
                        }}
                      >
                        {item.title}
                      </h3>
                      <p style={{ fontSize: '0.89rem', color: 'var(--neutral-muted)', lineHeight: 1.6 }}>
                        {item.excerpt}
                      </p>
                    </div>

                    <span className="editorial-link" style={{ alignSelf: 'flex-start' }}>
                      <span>Read Notice</span>
                      <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 9. ADMISSION CTA */}
        <section className="section band-navy final-cta-section" aria-labelledby="cta-preview-title">
          <LiquidMorphBackdrop variant="hero-navy" />
          <div className="final-cta-glow" aria-hidden="true" />
          <div className="final-cta-geo-left" aria-hidden="true" />
          <div className="final-cta-geo-right" aria-hidden="true" />

          <div
            className="container"
            style={{ textAlign: 'center', maxWidth: '820px', position: 'relative', zIndex: 2 }}
          >
            <div className="eyebrow" style={{ justifyContent: 'center' }}>
              <span className="eyebrow-bar" aria-hidden="true" />
              <span>Admissions &amp; Campus Guidance</span>
            </div>
            <h2 id="cta-preview-title" className="editorial-h2" data-scroll-split>
              <SplitText
                mode="words"
                segments={['Ready to Begin Your Noble ', { text: 'Journey?', em: true }]}
              />
            </h2>
            <p className="lead-copy reveal-up" style={{ margin: '16px auto 28px' }}>
              Prepare your admission enquiry online or visit our Palavanatham campus office Monday
              to Saturday (9:30 AM – 3:30 PM).
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '14px',
                marginBottom: '24px',
              }}
            >
              <div className="cta-action-item">
                <MagneticButton>
                  <Link to="/apply" className="btn btn-teal">
                    <span>Apply Now</span>
                    <span className="btn-arrow" aria-hidden="true">
                      <ArrowRight size={17} strokeWidth={2} />
                    </span>
                  </Link>
                </MagneticButton>
              </div>
              <div className="cta-action-item">
                <MagneticButton>
                  <Link to="/admissions" className="btn btn-light">
                    <span>Admissions &amp; Scholarships</span>
                  </Link>
                </MagneticButton>
              </div>
              <div className="cta-action-item">
                <a href={`tel:${COLLEGE_INFO.phones[0].tel}`} className="btn btn-outline-brand">
                  <span>Call {COLLEGE_INFO.phones[0].display}</span>
                </a>
              </div>
            </div>
            <p
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '0.84rem',
                color: 'rgba(255,255,255,0.85)',
              }}
            >
              {COLLEGE_INFO.addressShort} &bull;{' '}
              <a href={`mailto:${COLLEGE_INFO.email}`} style={{ textDecoration: 'underline' }}>
                {COLLEGE_INFO.email}
              </a>
            </p>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
