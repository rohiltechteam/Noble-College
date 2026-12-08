import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ACADEMICS_PHOTOS, COLLEGE_INFO, DEGREE_PROGRAMMES, DEPARTMENTS_DATA } from '../data/collegeData';
import { VERIFICATION_STATUS } from '../data/verificationRegister';
import { runAcademicsAnimations } from '../animations/academicsAnimations';
import SplitText from '../components/SplitText';
import SectionHeader from '../components/SectionHeader';
import StatusBadge from '../components/StatusBadge';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import OptimizedImage from '../components/OptimizedImage';
import MagneticButton from '../components/MagneticButton';
import TiltCard from '../components/TiltCard';
import CinematicCarousel from '../components/CinematicCarousel';
import WireframeOrbit from '../components/WireframeOrbit';
import '../styles/academics.css';

const STREAM_FILTERS = [
  { key: 'all', label: 'All Streams' },
  { key: 'arts', label: 'Arts & Humanities' },
  { key: 'science', label: 'Science & Technology' },
  { key: 'commerce', label: 'Commerce & Management' },
];

const LEVEL_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'ug', label: 'UG' },
  { key: 'pg', label: 'PG' },
];

export default function Academics() {
  const pageRef = useRef(null);
  const [searchParams] = useSearchParams();
  const initialLevel = searchParams.get('level');

  const [streamFilter, setStreamFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState(
    initialLevel === 'ug' || initialLevel === 'pg' ? initialLevel : 'all'
  );
  const [activeProgId, setActiveProgId] = useState('ba');

  useEffect(() => {
    document.title = 'Academics & Programmes — Noble College';
  }, []);

  useEffect(() => {
    if (initialLevel === 'ug' || initialLevel === 'pg') {
      setLevelFilter(initialLevel);
    }
  }, [initialLevel]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      runAcademicsAnimations(pageRef.current);
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const filteredProgrammes = DEGREE_PROGRAMMES.filter((prog) => {
    const matchStream = streamFilter === 'all' || prog.stream === streamFilter;
    const matchLevel = levelFilter === 'all' || prog.level === levelFilter;
    return matchStream && matchLevel;
  });

  useEffect(() => {
    if (
      filteredProgrammes.length > 0 &&
      !filteredProgrammes.some((prog) => prog.id === activeProgId)
    ) {
      setActiveProgId(filteredProgrammes[0].id);
    }
  }, [filteredProgrammes, activeProgId]);

  const activeProg =
    DEGREE_PROGRAMMES.find((prog) => prog.id === activeProgId) ||
    filteredProgrammes[0] ||
    DEGREE_PROGRAMMES[0];

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* 1. CINEMATIC ACADEMIC HERO */}
        <PageHero
          titleId="acad-page-title"
          tone="teal"
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Academics' },
          ]}
          morphPhrases={[
            'UG & PG Pathways • MKU Affiliated',
            'B.A. • B.Sc. • B.Com. Undergraduate',
            'M.A. • M.Sc. • M.Com. Postgraduate',
          ]}
          headlineSegments={['Choose a Path. Make It ', { text: 'Yours.', em: true }]}
          lead="Structured undergraduate (B.A., B.Sc., B.Com.) and postgraduate (M.A., M.Sc., M.Com.) degree frameworks affiliated to Madurai Kamaraj University across 14 courses."
          bgImage={{ name: 'infrastructure-hall', width: 1376, height: 768 }}
          focalPoint="center 38%"
          insetImage={{
            name: 'infrastructure-lab',
            alt: 'Students inside Noble College laboratory',
            width: 1376,
            height: 768,
            caption: 'ISO 9001:2015 Academic Process',
          }}
          ambientNode={
            <WireframeOrbit size={168} className="hero-orbit-corner" accent="rgba(255, 255, 255, 0.35)" />
          }
        />

        {/* 2. INTERACTIVE PROGRAMME EXPLORER (UG & PG) */}
        <section className="section band-navy" aria-labelledby="explorer-title">
          <div className="container">
            <h2 id="explorer-title" className="sr-only">
              Degree Explorer
            </h2>

            <div className="academics-nav-bar">
              <div className="stream-tabs" role="tablist" aria-label="Filter by Stream">
                {STREAM_FILTERS.map((tab) => {
                  const isActive = streamFilter === tab.key;
                  return (
                    <button
                      type="button"
                      key={tab.key}
                      className={`stream-tab${isActive ? ' is-active' : ''}`}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setStreamFilter(tab.key)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="acadStreamPill"
                          className="stream-tab-bg"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="stream-tab-label">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="level-switches" role="group" aria-label="Filter by Level">
                {LEVEL_FILTERS.map((lvl) => {
                  const isActive = levelFilter === lvl.key;
                  return (
                    <button
                      type="button"
                      key={lvl.key}
                      aria-pressed={isActive}
                      className={`level-switch${isActive ? ' is-active' : ''}`}
                      onClick={() => setLevelFilter(lvl.key)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="acadLevelPill"
                          className="level-switch-bg"
                          transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="level-switch-label">{lvl.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="academics-showcase">
              <div className="degree-list">
                {filteredProgrammes.map((prog) => (
                  <button
                    type="button"
                    key={prog.id}
                    className={`degree-row${activeProg.id === prog.id ? ' is-active' : ''}`}
                    onMouseEnter={() => setActiveProgId(prog.id)}
                    onFocus={() => setActiveProgId(prog.id)}
                    onClick={() => setActiveProgId(prog.id)}
                  >
                    <span className="degree-row-left">
                      <span className="degree-big-code">{prog.code}</span>
                      <span>
                        <span className="degree-row-name">{prog.shortTitle}</span>
                        <span className="degree-row-meta" style={{ display: 'block', marginTop: '3px' }}>
                          {prog.shortMeta}
                        </span>
                      </span>
                    </span>
                    <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem' }}>&rarr;</span>
                  </button>
                ))}
              </div>

              <aside className="programme-stage" aria-live="polite">
                <TiltCard className="programme-visual-wrap" maxTilt={4}>
                  {ACADEMICS_PHOTOS.map((photo, idx) => (
                    <OptimizedImage
                      key={photo.name}
                      name={photo.name}
                      alt={photo.alt}
                      className={`programme-visual-img${activeProg.photoIndex === idx ? ' is-active' : ''}`}
                      width={photo.width}
                      height={photo.height}
                      sizes="(max-width: 960px) 100vw, 46vw"
                    />
                  ))}
                </TiltCard>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', marginBottom: '12px' }}>
                      <span className="programme-dossier-meta" style={{ marginBottom: 0 }}>
                        {activeProg.badge}
                      </span>
                      <StatusBadge status={activeProg.status} />
                    </div>

                    <h3 className="programme-dossier-title">{activeProg.title}</h3>
                    <p className="programme-dossier-desc">{activeProg.desc}</p>
                    <div style={{ display: 'grid', gap: '6px', marginBottom: '20px', fontSize: '0.88rem', color: 'rgba(255,255,255,0.82)' }}>
                      <div><strong>Framework:</strong> {activeProg.duration}</div>
                      <div><strong>Eligibility:</strong> {activeProg.eligibility}</div>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
                      <MagneticButton>
                        <Link to="/apply" className="btn btn-light">
                          <span>Enquire / Apply</span>
                          <span className="btn-arrow" aria-hidden="true">
                            <ArrowRight size={17} strokeWidth={2} />
                          </span>
                        </Link>
                      </MagneticButton>
                      <Link to={`/departments/${activeProg.departmentSlug}`} className="editorial-link">
                        Department Stream &rarr;
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </aside>
            </div>

            <div className="course-count-ribbon reveal-up">
              <div>
                <div className="course-count-number count-up" data-target="14">
                  14
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-ui)',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.75)',
                    marginTop: '8px',
                  }}
                >
                  Courses Across Streams
                </div>
                <div style={{ marginTop: '10px' }}>
                  <StatusBadge status={VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION} customLabel="Syllabus Breakdown via Office" />
                </div>
              </div>

              <div className="course-stream-col">
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: '6px' }}>
                  Arts &amp; Humanities
                </h4>
                <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.82)' }}>
                  B.A. and M.A. degree frameworks building critical inquiry and communication fluency.
                </p>
              </div>
              <div className="course-stream-col">
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: '6px' }}>
                  Science &amp; Technology
                </h4>
                <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.82)' }}>
                  B.Sc. and M.Sc. programmes pairing concepts with modern campus laboratories.
                </p>
              </div>
              <div className="course-stream-col">
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: '6px' }}>
                  Commerce &amp; Management
                </h4>
                <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.82)' }}>
                  B.Com. and M.Com. pathways developing financial and enterprise competence.
                </p>
              </div>
            </div>

            <div id="streams-carousel" style={{ marginTop: 'clamp(42px, 5vw, 64px)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.45rem, 2.3vw, 1.95rem)' }}>
                  Academic Units &amp; Skill Cells Showcase
                </h3>
                <Link to="/departments" className="editorial-link" style={{ color: '#FFFFFF' }}>
                  <span>All Department Units</span>
                  <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
              <CinematicCarousel
                items={DEPARTMENTS_DATA}
                desktopCols={3}
                ariaLabel="Academic Units and Skill Cells Carousel"
                renderItem={(dept) => (
                  <TiltCard maxTilt={4} glowColor="rgba(255, 255, 255, 0.14)">
                    <article
                      style={{
                        height: '100%',
                        borderRadius: 'var(--radius-lg)',
                        overflow: 'hidden',
                        backgroundColor: 'rgba(255, 255, 255, 0.07)',
                        border: '1px solid rgba(255, 255, 255, 0.28)',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      <div style={{ aspectRatio: '16 / 10', overflow: 'hidden' }}>
                        <OptimizedImage
                          name={dept.image}
                          alt={dept.name}
                          width={dept.imageWidth}
                          height={dept.imageHeight}
                          sizes="(max-width: 640px) 86vw, (max-width: 1024px) 46vw, 30vw"
                        />
                      </div>
                      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, gap: '12px' }}>
                        <div>
                          <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.66rem', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent-on-dark)', marginBottom: '6px' }}>
                            {dept.code} &bull; {dept.category}
                          </div>
                          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: '#FFFFFF', marginBottom: '6px' }}>
                            {dept.shortName}
                          </h4>
                          <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.82)', lineHeight: 1.58 }}>
                            {dept.summary}
                          </p>
                        </div>
                        <Link to={`/departments/${dept.slug}`} className="editorial-link" style={{ color: '#FFFFFF', alignSelf: 'flex-start' }}>
                          <span>Explore Unit</span>
                          <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  </TiltCard>
                )}
              />
            </div>
          </div>
        </section>

        {/* 3. CURRICULUM, TEACHING METHODOLOGY & FACULTY */}
        <section id="methodology" className="section band-neutral" aria-labelledby="pedagogy-title">
          <div className="container achievements-split">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>Curriculum, Methodology &amp; Faculty</span>
              </div>
              <h2 id="pedagogy-title" className="editorial-h2" data-scroll-split>
                <SplitText
                  mode="words"
                  segments={['Structured Pedagogy & ', { text: 'Mentorship.', em: true }]}
                />
              </h2>
              <p className="lead-copy reveal-up" style={{ marginTop: '18px' }}>
                Academic delivery integrates Madurai Kamaraj University curricula, ISO 9001:2015
                quality standards, ICT-enabled classrooms, laboratory training, and add-on
                certificate skill modules.
              </p>
            </div>

            <div id="faculty" className="honour-list">
              <div className="honour-item">
                <span className="honour-idx">01</span>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.32rem', marginBottom: '4px' }}>
                    Curriculum &amp; Certificate Add-Ons
                  </h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--neutral-muted)' }}>
                    UG &amp; PG university coursework complemented by certificate courses and vocational
                    skill development.
                  </p>
                </div>
              </div>
              <div className="honour-item">
                <span className="honour-idx">02</span>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.32rem', marginBottom: '4px' }}>
                    ICT-Enabled Teaching Methodology
                  </h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--neutral-muted)' }}>
                    Visual presentations, seminar dialogue, and supervised practical laboratory sessions.
                  </p>
                </div>
              </div>
              <div className="honour-item">
                <span className="honour-idx">03</span>
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', marginBottom: '4px' }}>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.32rem' }}>
                      Qualified Faculty Mentorship
                    </h3>
                    <StatusBadge status={VERIFICATION_STATUS.MISSING} customLabel="Faculty Roster Pending" />
                  </div>
                  <p style={{ fontSize: '0.92rem', color: 'var(--neutral-muted)' }}>
                    Dedicated educators mentor learners closely; individual faculty names and department
                    headcounts await official directory release.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. ACADEMIC CALENDAR, EXAMINATIONS & RESOURCES */}
        <section id="calendar" className="section band-surface" aria-labelledby="calendar-title">
          <div className="container">
            <SectionHeader
              eyebrow="Calendar, Examinations & Resources"
              headingId="calendar-title"
              segments={['Academic Operations & ', { text: 'Schedules.', em: true }]}
              lead="Semester examinations and academic calendars follow Madurai Kamaraj University circulars and College Office announcements."
            />

            <div className="pillars-2col acad-docs-grid" style={{ marginBlock: 0 }}>
              <article className="pillar-chip acad-doc-card" style={{ backgroundColor: 'var(--neutral-surface)', padding: '28px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <span className="pillar-kicker" style={{ marginBottom: 0 }}>Academic Calendar</span>
                  <StatusBadge status={VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', marginBottom: '8px' }}>
                  Semester Schedule &amp; Working Hours
                </h3>
                <p style={{ fontSize: '0.93rem', color: 'var(--neutral-muted)', lineHeight: 1.65 }}>
                  Campus operating hours: {COLLEGE_INFO.hours} ({COLLEGE_INFO.sundayHours}).
                  Detailed semester reopening and internal test dates are issued via campus circulars.
                </p>
              </article>

              <article className="pillar-chip acad-doc-card" style={{ backgroundColor: 'var(--neutral-surface)', padding: '28px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <span className="pillar-kicker" style={{ marginBottom: 0 }}>Examinations &amp; Resources</span>
                  <StatusBadge status={VERIFICATION_STATUS.VERIFIED} customLabel="MKU Framework" />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', marginBottom: '8px' }}>
                  Madurai Kamaraj University Exams &amp; DDE
                </h3>
                <p style={{ fontSize: '0.93rem', color: 'var(--neutral-muted)', lineHeight: 1.65, marginBottom: '16px' }}>
                  University assessments, rank-holder records, NCTC, and DDE reference disclosures are
                  catalogued in our Research &amp; Disclosures portal.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px' }}>
                  <Link to="/research-achievements#disclosures" className="editorial-link">
                    <span>Open Academic Resources</span>
                    <ArrowRight size={14} strokeWidth={2} />
                  </Link>
                  <Link to="/downloads" className="editorial-link">
                    <span>Downloads &amp; Syllabi</span>
                    <ArrowRight size={14} strokeWidth={2} />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
