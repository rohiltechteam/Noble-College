import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  COLLEGE_INFO,
  CORE_VALUES,
  INSTITUTIONAL_STRENGTHS,
  LEADERS_DATA,
  ORGANOGRAM_NODES,
  STORY_TIMELINE,
  STRENGTH_PHOTOS,
  VERIFIED_HIGHLIGHTS,
} from '../data/collegeData';
import { CONTENT_VERIFICATION_REGISTER, VERIFICATION_STATUS } from '../data/verificationRegister';
import { runAboutAnimations } from '../animations/aboutAnimations';
import SplitText from '../components/SplitText';
import SectionHeader from '../components/SectionHeader';
import StatusBadge from '../components/StatusBadge';
import PageTransition from '../components/PageTransition';
import OptimizedImage from '../components/OptimizedImage';
import MagneticButton from '../components/MagneticButton';
import TiltCard from '../components/TiltCard';
import LiquidMorphBackdrop from '../components/LiquidMorphBackdrop';
import '../styles/about.css';

const ABOUT_CLOSING_PATHWAYS = [
  { num: '01', title: 'Academic Programmes', to: '/academics' },
  { num: '02', title: 'Departments & Skill Cells', to: '/departments' },
  { num: '03', title: 'Infrastructure & Facilities', to: '/infrastructure' },
  { num: '04', title: 'Verification Register', to: '/research-achievements#verification-register' },
];

export default function About() {
  const pageRef = useRef(null);
  const [activeStrengthIdx, setActiveStrengthIdx] = useState(0);
  const [activeLeaderIdx, setActiveLeaderIdx] = useState(0);

  useEffect(() => {
    document.title = 'About Us — Noble College of Arts and Science';
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      runAboutAnimations(pageRef.current);
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const currentStrength = INSTITUTIONAL_STRENGTHS[activeStrengthIdx];
  const currentLeader = LEADERS_DATA[activeLeaderIdx];
  const pendingItems = CONTENT_VERIFICATION_REGISTER.filter(
    (item) => item.status !== VERIFICATION_STATUS.VERIFIED
  ).slice(0, 6);

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* 1. INSTITUTIONAL OVERVIEW */}
        <section id="overview" className="about-open band-navy" aria-labelledby="about-open-title">
          <div className="about-open-backdrop" aria-hidden="true">
            <OptimizedImage
              name="about-campus"
              alt=""
              className="c-hero-bg-img parallax-slow"
              width={896}
              height={1200}
              sizes="100vw"
              priority
            />
          </div>
          <LiquidMorphBackdrop variant="hero-navy" />
          <div className="about-geo-wedge geo-shape" aria-hidden="true" />

          <div className="container">
            <div className="breadcrumb">
              <Link to="/">Home</Link> <span>/</span> <span>About Us</span>
            </div>

            <div className="about-open-top">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-bar" aria-hidden="true" />
                  <span>{COLLEGE_INFO.fullName} &bull; Co-Educational</span>
                </div>
                <h1 id="about-open-title" className="about-open-headline" data-hero-split>
                  <SplitText
                    mode="chars"
                    segments={['More Than Education. A Journey of ', { text: 'Becoming.', em: true }]}
                  />
                </h1>
              </div>

              <div className="about-open-meta hero-fade">
                <span className="est-pill">
                  Established {COLLEGE_INFO.established} &nbsp;&bull;&nbsp; Motto: {COLLEGE_INFO.motto}
                </span>
                <p
                  style={{
                    fontSize: '0.96rem',
                    color: 'rgba(255,255,255,0.88)',
                    lineHeight: 1.68,
                  }}
                >
                  Located in Palavanatham, Aruppukottai Taluk, Virudhunagar, Tamil Nadu – 626004,
                  Noble College of Arts and Science is a co-educational higher education
                  institution affiliated to Madurai Kamaraj University and ISO 9001:2015 Certified.
                </p>
                <a href="#story" className="editorial-link" style={{ color: '#FFFFFF' }}>
                  <span>Scroll to History &amp; Story</span>
                  <ArrowDown size={15} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="about-panorama-wrap" id="about-panorama">
              <OptimizedImage
                name="hero-campus"
                alt="Noble College of Arts and Science campus courtyard with male and female students"
                className="about-panorama-img parallax-slow"
                width={1376}
                height={768}
                sizes="100vw"
                priority
              />
              <div className="about-panorama-caption">
                Palavanatham, Aruppukottai Taluk &nbsp;&bull;&nbsp; {COLLEGE_INFO.affiliation}
              </div>
            </div>
          </div>
        </section>

        {/* 2. HISTORY & BACKGROUND (2018 Scrubbed Timeline) */}
        <section id="story" className="section band-neutral" aria-labelledby="story-title">
          <div className="container story-grid">
            <div>
              <div className="story-year-display reveal-up">2018</div>
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>History &amp; Background</span>
              </div>
              <h2 id="story-title" className="editorial-h2" data-scroll-split>
                <SplitText
                  mode="words"
                  segments={['Rooted in Purpose. Built for ', { text: 'Growth.', em: true }]}
                />
              </h2>
              <div
                className="photo-frame img-mask-reveal"
                style={{ aspectRatio: '4 / 3.4', marginTop: '28px' }}
              >
                <OptimizedImage
                  name="about-campus"
                  alt="Male and female students reading and studying inside Noble College academic hall"
                  className="parallax-slow"
                  width={896}
                  height={1200}
                  sizes="(max-width: 960px) 100vw, 42vw"
                />
              </div>
            </div>

            <div className="story-timeline" id="story-timeline">
              <span className="story-rail-bg" aria-hidden="true" />
              <span className="story-rail-fill" id="story-rail-fill" aria-hidden="true" />

              {STORY_TIMELINE.map((step) => (
                <article className="story-step reveal-up" key={step.tag}>
                  <div className="story-step-tag">{step.tag}</div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.65rem',
                      marginBottom: '8px',
                    }}
                  >
                    {step.title}
                  </h3>
                  <p className="lead-copy" style={{ fontSize: '0.96rem' }}>
                    {step.copy}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. MOTTO STAGE — FLY HIGH */}
        <section className="motto-stage band-teal circular-reveal" aria-labelledby="motto-title">
          <svg
            className="motto-svg-arcs"
            viewBox="0 0 1440 460"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="motto-arc-draw svg-draw"
              d="M-40 390 C 340 160, 760 40, 1480 120"
              stroke="#FFFFFF"
              strokeWidth="1.6"
            />
            <path
              className="motto-arc-draw svg-draw"
              d="M-40 430 C 420 260, 880 120, 1480 210"
              stroke="#FFFFFF"
              strokeWidth="1.1"
            />
            <path
              className="motto-arc-draw svg-draw"
              d="M120 460 C 520 310, 960 220, 1480 310"
              stroke="#F7D9DE"
              strokeWidth="2.8"
            />
          </svg>

          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div className="eyebrow" style={{ justifyContent: 'center' }}>
              <span className="eyebrow-bar" aria-hidden="true" />
              <span>Institutional Motto</span>
            </div>
            <h2 id="motto-title" className="motto-display" data-scroll-split>
              <SplitText mode="chars" segments={['FLY ', { text: 'HIGH', em: true }]} />
            </h2>
            <p className="lead-copy reveal-up" style={{ marginInline: 'auto', color: 'rgba(255,255,255,0.92)' }}>
              Our institutional motto expresses our enduring commitment to lifting rural learners’
              curiosity, employability, self-reliance, and civic confidence.
            </p>
          </div>
        </section>

        {/* 4. VISION, MISSION & CORE VALUES / OBJECTIVES */}
        <section id="vision-mission" className="section band-surface" aria-label="Vision, Mission and Core Values">
          <div className="container">
            <div className="mv-split-grid">
              <TiltCard className="mv-panel mv-panel-navy" maxTilt={4}>
                <div className="eyebrow" style={{ color: 'var(--accent-on-dark)' }}>
                  <span className="eyebrow-bar" aria-hidden="true" />
                  <span>Institutional Vision</span>
                </div>
                <h2 className="editorial-h2" style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)', marginBottom: '18px' }}>
                  Our Vision
                </h2>
                <blockquote className="mv-statement">
                  “To enlighten young minds towards employability and to achieve holistic development.”
                </blockquote>
              </TiltCard>

              <TiltCard className="mv-panel mv-panel-teal" maxTilt={4}>
                <div className="eyebrow" style={{ color: 'var(--accent-on-dark)' }}>
                  <span className="eyebrow-bar" aria-hidden="true" />
                  <span>Institutional Mission</span>
                </div>
                <h2 className="editorial-h2" style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)', marginBottom: '18px' }}>
                  Our Mission
                </h2>
                <blockquote className="mv-statement">
                  “To impart higher education to rural students with value added education and to make
                  them intellectual, self reliant and socially responsible human beings.”
                </blockquote>
              </TiltCard>
            </div>

            <div id="values" style={{ marginTop: 'clamp(44px, 5vw, 68px)' }}>
              <SectionHeader
                eyebrow="Core Values & Objectives"
                headingId="values-title"
                segments={['Guided by Four ', { text: 'Principles.', em: true }]}
                lead="Institutional objectives bridging academic excellence with social accountability and student employability."
              />

              <div className="pillars-2col stagger-cards" style={{ marginBlock: 0 }}>
                {CORE_VALUES.map((val) => (
                  <article
                    key={val.num}
                    className="pillar-chip stagger-card"
                    style={{ backgroundColor: 'var(--neutral-surface)', padding: '26px' }}
                  >
                    <div className="pillar-kicker">Value {val.num}</div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.4rem',
                        marginBottom: '8px',
                      }}
                    >
                      {val.title}
                    </h3>
                    <p style={{ fontSize: '0.93rem', color: 'var(--neutral-muted)', lineHeight: 1.65 }}>
                      {val.copy}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. TEN INSTITUTIONAL STRENGTHS */}
        <section id="strengths" className="section band-neutral" aria-labelledby="strengths-title">
          <div className="container">
            <SectionHeader
              eyebrow="Institutional Strengths"
              headingId="strengths-title"
              segments={['Ten Pillars of ', { text: 'Support.', em: true }]}
              lead="Campus infrastructure, mentorship, free competitive exam coaching, vocational skills, and collaborative initiatives recorded in our institutional profile."
            />

            <div className="strengths-layout">
              <div className="strengths-sticky">
                <div className="strengths-cinema">
                  {STRENGTH_PHOTOS.map((photo, idx) => (
                    <OptimizedImage
                      key={photo.name}
                      name={photo.name}
                      alt={photo.alt}
                      className={`strength-photo${currentStrength.photoIndex === idx ? ' is-active' : ''}`}
                      width={photo.width}
                      height={photo.height}
                      sizes="(max-width: 960px) 100vw, 40vw"
                    />
                  ))}
                </div>
                <div className="strength-caption-box">
                  <div style={{ fontWeight: 700, color: '#FFFFFF' }}>{currentStrength.caption}</div>
                </div>
              </div>

              <div className="strength-list" id="strength-list">
                {INSTITUTIONAL_STRENGTHS.map((item, idx) => {
                  const isActive = idx === activeStrengthIdx;
                  return (
                    <button
                      type="button"
                      key={item.num}
                      className={`strength-row${isActive ? ' is-active' : ''}`}
                      onMouseEnter={() => setActiveStrengthIdx(idx)}
                      onFocus={() => setActiveStrengthIdx(idx)}
                      onClick={() => setActiveStrengthIdx(idx)}
                    >
                      <span className="strength-num">{item.num}</span>
                      <span>
                        <strong
                          style={{
                            display: 'block',
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.22rem',
                          }}
                        >
                          {item.title}
                        </strong>
                        <span style={{ fontSize: '0.88rem', color: 'var(--neutral-muted)' }}>
                          {item.copy}
                        </span>
                      </span>
                      <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 6. LEADERSHIP, PRINCIPAL'S MESSAGE & MANAGEMENT GOVERNANCE */}
        <section id="leadership" className="section band-navy" aria-labelledby="leadership-title">
          <div className="container">
            <div className="leadership-intro">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-bar" aria-hidden="true" />
                  <span>Leadership, Management &amp; Principal’s Office</span>
                </div>
                <h2 id="leadership-title" className="editorial-h2" data-scroll-split>
                  <SplitText
                    mode="words"
                    segments={['Stewardship & ', { text: 'Verification.', em: true }]}
                  />
                </h2>
              </div>
              <p className="lead-copy reveal-up">
                Because legacy HTML records and React source records list conflicting officeholders,
                we display both records transparently with verification tags until confirmed by the
                College Office.
              </p>
            </div>

            <div className="leadership-split">
              <div className="leadership-nav-col" role="tablist" aria-label="Institutional Leadership">
                {LEADERS_DATA.map((leader, idx) => {
                  const isActive = idx === activeLeaderIdx;
                  return (
                    <button
                      type="button"
                      key={leader.key}
                      role="tab"
                      aria-selected={isActive}
                      className={`leader-tab-btn${isActive ? ' is-active' : ''}`}
                      onClick={() => setActiveLeaderIdx(idx)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="leaderActiveIndicator"
                          className="leader-tab-indicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="leader-tab-num">{leader.tabNum}</span>
                      <span>
                        <span className="leader-tab-name">{leader.tabName}</span>
                        <span className="leader-tab-role">{leader.tabRole}</span>
                      </span>
                      <span className="leader-tab-arrow" aria-hidden="true">
                        &rarr;
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="leadership-stage" role="tabpanel" aria-live="polite">
                <div className="leader-stage-media">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentLeader.key}
                      className="leader-portrait-fallback"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      role="img"
                      aria-label={currentLeader.alt}
                    >
                      <span className="leader-portrait-monogram">{currentLeader.monogram}</span>
                      <span
                        style={{
                          fontFamily: 'var(--font-ui)',
                          fontSize: '0.7rem',
                          letterSpacing: '0.14em',
                          textTransform: 'uppercase',
                          color: 'rgba(255,255,255,0.82)',
                        }}
                      >
                        {currentLeader.role}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                  <span className="leader-stage-index">{currentLeader.index}</span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentLeader.key}
                    className="leader-stage-info"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
                      <span className="leader-stage-role">{currentLeader.role}</span>
                      <StatusBadge status={currentLeader.status} />
                    </div>
                    <h3 className="leader-stage-name">{currentLeader.name}</h3>
                    <p className="leader-stage-quals">{currentLeader.quals}</p>
                    <p className="leader-stage-desig">{currentLeader.desig}</p>
                    {currentLeader.note && <p className="leader-stage-note">{currentLeader.note}</p>}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* 7. GOVERNANCE, RECOGNITION & MILESTONES LEDGER */}
        <section id="governance" className="section band-neutral" aria-labelledby="highlights-ledger-title">
          <div className="container">
            <SectionHeader
              eyebrow="Governance, Recognition & Milestones"
              headingId="highlights-ledger-title"
              segments={['Verified Milestones & ', { text: 'Transparency.', em: true }]}
              lead="Verified accreditation credentials alongside institutional items currently awaiting formal office release."
            />

            <div className="verified-strip">
              {VERIFIED_HIGHLIGHTS.map((item) => (
                <div className="verified-stat-item" key={item.val}>
                  <div className="verified-val">{item.val}</div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--neutral-muted)' }}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '14px' }}>
              Institutional Organogram &amp; Governance Hierarchy
            </h3>
            <div className="org-tree-shell">
              <svg
                className="org-connector-svg"
                viewBox="0 0 1000 320"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path className="svg-draw" d="M 240 60 H 760" stroke="#850018" strokeWidth="2" strokeDasharray="6 6" />
                <path className="svg-draw" d="M 500 60 V 250" stroke="#850018" strokeWidth="2" />
                <path className="svg-draw" d="M 240 250 H 760" stroke="#56000F" strokeWidth="2" strokeDasharray="6 6" />
              </svg>
              <div className="pillars-2col org-nodes-grid" style={{ marginBlock: 0 }}>
                {ORGANOGRAM_NODES.map((node) => (
                  <article
                    key={node.level}
                    className="pillar-chip org-node-card"
                    style={{ backgroundColor: 'var(--neutral-surface)', padding: '20px' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <span className="pillar-kicker" style={{ marginBottom: 0 }}>Tier {node.level}</span>
                      <StatusBadge status={node.status} />
                    </div>
                    <strong style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '1.22rem', marginBottom: '4px' }}>
                      {node.unit}
                    </strong>
                    <span style={{ fontSize: '0.88rem', color: 'var(--neutral-muted)' }}>{node.role}</span>
                  </article>
                ))}
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '14px',
                marginBottom: '12px',
              }}
            >
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem' }}>
                Governance &amp; Statistical Items Awaiting Official Confirmation
              </h3>
              <Link to="/research-achievements#verification-register" className="editorial-link">
                <span>Full 17-Point Verification Register</span>
                <ArrowRight size={14} strokeWidth={2} />
              </Link>
            </div>

            <div className="pending-metrics-grid reveal-up">
              {pendingItems.map((item) => (
                <div className="pending-metric-row" key={item.id}>
                  <span>{item.category}</span>
                  <StatusBadge status={item.status} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. CLOSING PATHWAYS */}
        <section className="section band-teal" aria-labelledby="about-closing-title">
          <div className="container closing-split">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>Next Pathways</span>
              </div>
              <h2 id="about-closing-title" className="editorial-h2" data-scroll-split>
                <SplitText
                  mode="words"
                  segments={['Continue Exploring ', { text: 'Noble College.', em: true }]}
                />
              </h2>
              <p className="lead-copy reveal-up" style={{ marginTop: '16px', marginBottom: '26px' }}>
                Explore our degree frameworks, academic departments, campus laboratories, or submit
                an admission enquiry.
              </p>
              <MagneticButton>
                <Link to="/apply" className="btn btn-light">
                  <span>Apply Now</span>
                  <span className="btn-arrow" aria-hidden="true">
                    <ArrowRight size={17} strokeWidth={2} />
                  </span>
                </Link>
              </MagneticButton>
            </div>

            <div className="closing-links">
              {ABOUT_CLOSING_PATHWAYS.map((pathway) => (
                <Link to={pathway.to} className="closing-link-row" key={pathway.to}>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.5rem',
                      opacity: 0.72,
                    }}
                  >
                    {pathway.num}
                  </span>
                  <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.42rem' }}>
                    {pathway.title}
                  </strong>
                  <span>&rarr;</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
