import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ACHIEVEMENT_PILLARS,
  ACHIEVEMENT_RECORDS,
  COLLEGE_INFO,
  NIRF_RESOURCES,
  STATUTORY_COMMITTEES,
} from '../data/collegeData';
import {
  CONTENT_VERIFICATION_REGISTER,
  VERIFICATION_STATUS,
} from '../data/verificationRegister';
import { runResearchAnimations } from '../animations/researchAnimations';
import SplitText from '../components/SplitText';
import SectionHeader from '../components/SectionHeader';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import MagneticButton from '../components/MagneticButton';
import TiltCard from '../components/TiltCard';
import AmbientParticles from '../components/AmbientParticles';
import WireframeOrbit from '../components/WireframeOrbit';
import '../styles/pages-extra.css';

const REGISTER_FILTERS = [
  { key: 'all', label: 'All Entries (17)' },
  { key: VERIFICATION_STATUS.VERIFIED, label: 'Verified' },
  { key: VERIFICATION_STATUS.NEEDS_CONFIRMATION, label: 'Needs Confirmation' },
  { key: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION, label: 'Pending Details' },
  { key: VERIFICATION_STATUS.MISSING, label: 'Awaiting Data' },
];

export default function ResearchAchievements() {
  const pageRef = useRef(null);
  const [selectedResource, setSelectedResource] = useState(null);
  const [regFilter, setRegFilter] = useState('all');

  useEffect(() => {
    document.title = 'Research, Achievements & NIRF Disclosures — Noble College';
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      runResearchAnimations(pageRef.current);
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const filteredRegister = CONTENT_VERIFICATION_REGISTER.filter(
    (row) => regFilter === 'all' || row.status === regFilter
  );

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* 1. CINEMATIC ACADEMIC ACHIEVEMENTS HERO */}
        <PageHero
          titleId="res-page-title"
          tone="navy"
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Research & Achievements' },
          ]}
          morphPhrases={[
            'Academic Distinction & Quality',
            'MKU Ranks & ISO 9001:2015 Standards',
            'NIRF, NCTC & Statutory Disclosures',
          ]}
          headlineSegments={['Research, Ranks & ', { text: 'Integrity.', em: true }]}
          lead="Celebrating Madurai Kamaraj University rank-holder pursuits, student projects, ISO 9001:2015 standards, NIRF/NCTC/DDE portal statuses, and our complete Verification Register."
          bgImage={{ name: 'infrastructure-lab', width: 1376, height: 768 }}
          focalPoint="center 35%"
          ambientNode={
            <>
              <AmbientParticles tone="light" density={24} />
              <WireframeOrbit size={160} className="hero-orbit-corner" accent="rgba(255, 255, 255, 0.35)" />
            </>
          }
        />

        {/* 2. RESEARCH OVERVIEW, PUBLICATIONS, PROJECTS, CONFERENCES & AWARDS */}
        <section className="section band-neutral" aria-labelledby="pillars-ach-title">
          <div className="container achievements-split">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>Research &amp; Academic Pillars</span>
              </div>
              <h2 id="pillars-ach-title" className="editorial-h2" data-scroll-split>
                <SplitText
                  mode="words"
                  segments={['Recognition & ', { text: 'Excellence.', em: true }]}
                />
              </h2>
              <p className="lead-copy reveal-up" style={{ marginTop: '18px' }}>
                Noble College nurtures disciplined scholarship across coursework, laboratory inquiry,
                seminars, and university examinations while publishing only verified citations.
              </p>

              <WireframeOrbit size={156} className="res-orbit-accent" accent="currentColor" />
            </div>

            <div className="honour-list res-pillars-list">
              {ACHIEVEMENT_PILLARS.map((pillar) => (
                <TiltCard key={pillar.idx} maxTilt={3} glowColor="rgba(133, 0, 24, 0.08)">
                  <div className="honour-item res-pillar-item">
                    <span className="honour-idx">{pillar.idx}</span>
                    <div>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.42rem', marginBottom: '6px' }}>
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

        {/* 3. UNIVERSITY RANK HOLDERS, PUBLICATIONS & AWARDS ARCHIVE */}
        <section id="rank-holders" className="section band-teal" aria-labelledby="archive-title">
          <div className="container">
            <SectionHeader
              eyebrow="Rank Holders, Publications & Conferences"
              headingId="archive-title"
              segments={['Official Records ', { text: 'Archive.', em: true }]}
              lead="To protect academic credibility, rank holder rolls, faculty publications, and award citations appear only once issued by the Examination & Academic Office."
            />

            <div className="resource-list">
              {ACHIEVEMENT_RECORDS.map((rec) => (
                <article className="resource-band" key={rec.code}>
                  <div className="resource-code">{rec.code}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '4px' }}>
                      {rec.title}
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.84)', fontSize: '0.92rem' }}>
                      {rec.desc}
                    </div>
                  </div>
                  <StatusBadge status={rec.status} />
                  <Link to={rec.to} className="editorial-link" style={{ color: '#FFFFFF' }}>
                    <span>{rec.linkLabel}</span>
                    <ArrowRight size={14} strokeWidth={2} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. ACCREDITATION, NIRF, NCTC, DDE & OFFICIAL REPORTS */}
        <section id="disclosures" className="section band-navy" aria-labelledby="dir-title">
          <div className="container">
            <SectionHeader
              eyebrow="Accreditations & Official Portals"
              headingId="dir-title"
              segments={['NIRF, NCTC, DDE & ', { text: 'Reports.', em: true }]}
              lead={`${COLLEGE_INFO.affiliation} and ${COLLEGE_INFO.certification}. Unverified external portal URLs are safely held for confirmation.`}
            />

            <div className="resource-list">
              {NIRF_RESOURCES.map((item) => (
                <article className="resource-band" key={item.key}>
                  <div className="resource-code">{item.code}</div>
                  <div style={{ color: 'rgba(255,255,255,0.88)' }}>{item.desc}</div>
                  <span className="resource-tag">{item.tag}</span>
                  {item.type === 'anchor' ? (
                    <a href={item.href} className="editorial-link" style={{ color: '#FFFFFF' }}>
                      <span>{item.linkLabel}</span>
                      <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="editorial-link"
                      style={{ color: '#FFFFFF' }}
                      onClick={() => setSelectedResource(item)}
                    >
                      <span>View Status</span>
                      <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                    </button>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. STATUTORY COMMITTEES & MANDATORY DISCLOSURES */}
        <section id="committees" className="section band-neutral" aria-labelledby="committees-title">
          <div className="container">
            <SectionHeader
              eyebrow="Governance & Welfare"
              headingId="committees-title"
              segments={['Statutory & Welfare ', { text: 'Committees.', em: true }]}
              lead="Mandatory institutional cells and quality assurance oversight—committee rosters and helpline numbers marked transparently until released by the Principal Office."
            />

            <div className="pillars-2col res-committees-grid" style={{ marginBlock: 0 }}>
              {STATUTORY_COMMITTEES.map((com) => (
                <article
                  key={com.code}
                  className="pillar-chip res-committee-card"
                  style={{ backgroundColor: 'var(--neutral-surface)', padding: '24px' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                    <span className="pillar-kicker" style={{ marginBottom: 0 }}>Cell {com.code}</span>
                    <StatusBadge status={com.status} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: '6px' }}>
                    {com.name}
                  </h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--neutral-muted)', lineHeight: 1.6, marginBottom: '8px' }}>
                    {com.scope}
                  </p>
                  <p className="res-teal-note" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                    {com.note}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. COMPLETE 17-POINT CONTENT VERIFICATION REGISTER */}
        <section id="verification-register" className="section band-surface" aria-labelledby="register-title">
          <div className="container">
            <SectionHeader
              eyebrow="Institutional Transparency"
              headingId="register-title"
              segments={['Content Verification ', { text: 'Register.', em: true }]}
              lead="Complete 17-category audit of verified institutional facts, conflicting leadership records, and items pending official administrative release."
            />

            <div
              className="filter-tab-bar"
              role="tablist"
              aria-label="Filter verification register"
            >
              {REGISTER_FILTERS.map((tab) => {
                const isActive = regFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`morph-pill-btn${isActive ? ' is-active' : ''}`}
                    onClick={() => setRegFilter(tab.key)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="registerFilterPill"
                        className="morph-pill-bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="morph-pill-label">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="res-register-stage">
              <motion.div layout className="register-grid">
                <AnimatePresence mode="popLayout">
                  {filteredRegister.map((entry) => (
                    <motion.article
                      layout
                      key={entry.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="register-row"
                    >
                      <div>
                        <div
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.22rem',
                            fontWeight: 600,
                          }}
                        >
                          {entry.category}
                        </div>
                      </div>
                      <div>
                        <StatusBadge status={entry.status} />
                      </div>
                      <div style={{ display: 'grid', gap: '6px' }}>
                        <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{entry.currentValue}</div>
                        <p style={{ fontSize: '0.88rem', color: 'var(--neutral-muted)', lineHeight: 1.6 }}>
                          {entry.notes}
                        </p>
                        <div className="res-teal-note" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                          Action: {entry.actionRequired}
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </section>

        <Modal
          isOpen={Boolean(selectedResource)}
          onClose={() => setSelectedResource(null)}
          kicker="Institutional Resource"
          title={selectedResource?.fullName || ''}
          footer={
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <MagneticButton>
                <Link to="/contact" className="btn btn-primary" onClick={() => setSelectedResource(null)}>
                  <span>Request Official Document</span>
                  <ArrowRight size={16} strokeWidth={2} />
                </Link>
              </MagneticButton>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setSelectedResource(null)}
              >
                <span>Close</span>
              </button>
            </div>
          }
        >
          <p>
            The official external portal link or PDF repository for{' '}
            <strong>{selectedResource?.fullName}</strong> is currently marked as{' '}
            <strong>URL Pending Confirmation</strong> to avoid publishing unverified links.
          </p>
          <p style={{ marginTop: '12px' }}>
            Please reach our office on {COLLEGE_INFO.phones[0].display} or{' '}
            <a href={`mailto:${COLLEGE_INFO.email}`} style={{ textDecoration: 'underline' }}>
              {COLLEGE_INFO.email}
            </a>{' '}
            for verified disclosures.
          </p>
        </Modal>
      </div>
    </PageTransition>
  );
}
