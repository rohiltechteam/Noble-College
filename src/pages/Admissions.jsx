import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  ADMISSIONS_FAQS,
  ADMISSIONS_STEPS,
  COLLEGE_INFO,
  DEGREE_PROGRAMMES,
  SCHOLARSHIP_PATHWAYS,
} from '../data/collegeData';
import { VERIFICATION_STATUS } from '../data/verificationRegister';
import { runAdmissionsAnimations } from '../animations/admissionsAnimations';
import SplitText from '../components/SplitText';
import SectionHeader from '../components/SectionHeader';
import StatusBadge from '../components/StatusBadge';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import MagneticButton from '../components/MagneticButton';
import TiltCard from '../components/TiltCard';
import LiquidMorphBackdrop from '../components/LiquidMorphBackdrop';
import '../styles/admissions.css';

const REQUIRED_DOCUMENTS = [
  'Qualifying Mark Statements (+2 / Higher Secondary for UG; Degree Marksheets for PG)',
  'Transfer Certificate (TC) from previous institution',
  'Conduct & Community / Nativity Certificates (as applicable)',
  'Aadhaar / Identity proof & Passport-size photographs',
  'Exact checklist & original verification norms issued by College Admission Office',
];

export default function Admissions() {
  const pageRef = useRef(null);
  const [openIdx, setOpenIdx] = useState(0);

  useEffect(() => {
    document.title = 'Admissions & FAQs — Noble College';
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      runAdmissionsAnimations(pageRef.current);
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* 1. CINEMATIC ADMISSIONS WELCOME HERO */}
        <PageHero
          titleId="adm-page-title"
          tone="teal"
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Admissions' },
          ]}
          morphPhrases={[
            'Admissions Guidance',
            'UG: B.A. • B.Sc. • B.Com.',
            'PG: M.A. • M.Sc. • M.Com.',
          ]}
          headlineSegments={['Take Your First Step ', { text: 'Forward.', em: true }]}
          lead="Undergraduate (B.A., B.Sc., B.Com.) and Postgraduate (M.A., M.Sc., M.Com.) admission guidance for our Madurai Kamaraj University affiliated co-educational campus."
          bgImage={{ name: 'hero-campus', width: 1376, height: 768 }}
          focalPoint="center 40%"
          insetImage={{
            name: 'about-campus',
            alt: 'Students inside Noble College study hall',
            width: 896,
            height: 1200,
            caption: 'Guided Entry & Free Coaching',
          }}
          ambientNode={<LiquidMorphBackdrop variant="cta-teal" />}
        />

        {/* 2. AVAILABLE PROGRAMS & ELIGIBILITY */}
        <section className="section band-surface" aria-labelledby="pathway-title">
          <div className="container achievements-split">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>Available Programs &amp; Eligibility</span>
              </div>
              <h2 id="pathway-title" className="editorial-h2" data-scroll-split>
                <SplitText mode="words" segments={['UG & PG ', { text: 'Admissions.', em: true }]} />
              </h2>
              <p className="lead-copy reveal-up" style={{ marginTop: '18px' }}>
                Noble College offers 14 courses spanning Arts, Science, and Commerce under Madurai
                Kamaraj University norms.
              </p>
              <TiltCard maxTilt={3}>
                <div className="honour-notice reveal-up">
                  <strong>Admission Guidelines Notice:</strong> Specific course specializations,
                  subject prerequisites, fee structures, and seat availability are issued directly
                  by the College Admission Office.
                </div>
              </TiltCard>
            </div>

            <div className="honour-list adm-elig-list">
              {DEGREE_PROGRAMMES.map((prog, idx) => (
                <div className="honour-item adm-elig-item" key={prog.id}>
                  <span className="honour-idx">0{idx + 1}</span>
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '4px' }}>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
                        {prog.title}
                      </h3>
                      <StatusBadge status={prog.status} customLabel="Specs via Office" />
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--neutral-muted)' }}>
                      {prog.eligibility}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. ANIMATED ADMISSION PROCESS TIMELINE */}
        <section className="section band-navy" aria-labelledby="process-title">
          <div className="container">
            <SectionHeader
              eyebrow="Step-by-Step Pathway"
              headingId="process-title"
              segments={['Admission ', { text: 'Process.', em: true }]}
              lead="From programme selection to formal office counselling at our Palavanatham campus."
            />

            <div className="adm-process-wrap">
              <span className="adm-process-rail-bg" aria-hidden="true" />
              <span className="adm-process-rail-fill" aria-hidden="true" />
              {ADMISSIONS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="adm-step-row"
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2.1rem',
                      fontWeight: 700,
                      color: 'var(--accent-on-dark)',
                      lineHeight: 1,
                    }}
                  >
                    {item.step}
                  </span>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', marginBottom: '6px' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '0.94rem', color: 'rgba(255,255,255,0.84)', lineHeight: 1.65 }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. REQUIRED DOCUMENTS, FEES, SCHOLARSHIPS & IMPORTANT DATES */}
        <section className="section band-neutral" aria-labelledby="docs-fees-title">
          <div className="container">
            <SectionHeader
              eyebrow="Documents, Fees & Scholarships"
              headingId="docs-fees-title"
              segments={['Essential Admission ', { text: 'Information.', em: true }]}
              lead="Transparent documentation checklist alongside verified office-confirmation notices for fees, scholarships, and annual dates."
            />

            <div className="pillars-2col adm-info-grid" style={{ marginBlock: 0 }}>
              <article className="pillar-chip adm-info-card" style={{ backgroundColor: 'var(--neutral-surface)', padding: '26px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <span className="pillar-kicker" style={{ marginBottom: 0 }}>Required Documents</span>
                  <StatusBadge status={VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: '10px' }}>
                  Document Checklist
                </h3>
                <ul style={{ display: 'grid', gap: '8px', color: 'var(--neutral-muted)', fontSize: '0.92rem' }}>
                  {REQUIRED_DOCUMENTS.map((doc) => (
                    <li key={doc}>&bull; {doc}</li>
                  ))}
                </ul>
              </article>

              <article className="pillar-chip adm-info-card" style={{ backgroundColor: 'var(--neutral-surface)', padding: '26px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <span className="pillar-kicker" style={{ marginBottom: 0 }}>Fee Structure</span>
                  <StatusBadge status={VERIFICATION_STATUS.MISSING} customLabel="Via College Office" />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: '10px' }}>
                  Academic Fee Schedule
                </h3>
                <p style={{ color: 'var(--neutral-muted)', fontSize: '0.93rem', lineHeight: 1.68 }}>
                  Official tuition and laboratory fee schedules are not published online to prevent
                  outdated figures. Please contact the Admissions Desk on{' '}
                  <a href={`tel:${COLLEGE_INFO.phones[0].tel}`} style={{ fontWeight: 700, textDecoration: 'underline' }}>
                    {COLLEGE_INFO.phones[0].display}
                  </a>{' '}
                  for current programme fees.
                </p>
              </article>

              <article className="pillar-chip adm-info-card" style={{ backgroundColor: 'var(--neutral-surface)', padding: '26px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <span className="pillar-kicker" style={{ marginBottom: 0 }}>Scholarships</span>
                  <StatusBadge status={VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: '10px' }}>
                  Scholarships for Deserving Students
                </h3>
                <div style={{ display: 'grid', gap: '10px' }}>
                  {SCHOLARSHIP_PATHWAYS.map((sch) => (
                    <div key={sch.title} style={{ fontSize: '0.9rem', color: 'var(--neutral-muted)', lineHeight: 1.6 }}>
                      <strong style={{ color: 'var(--neutral-text)' }}>{sch.title}:</strong> {sch.desc}
                    </div>
                  ))}
                </div>
              </article>

              <article className="pillar-chip adm-info-card" style={{ backgroundColor: 'var(--neutral-surface)', padding: '26px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <span className="pillar-kicker" style={{ marginBottom: 0 }}>Important Dates</span>
                  <StatusBadge status={VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: '10px' }}>
                  Office Counselling &amp; Hours
                </h3>
                <p style={{ color: 'var(--neutral-muted)', fontSize: '0.93rem', lineHeight: 1.68 }}>
                  Admissions enquiries are received year-round ahead of Madurai Kamaraj University
                  counselling windows during working hours: {COLLEGE_INFO.hours} (
                  {COLLEGE_INFO.sundayHours}).
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 5. INTERACTIVE FAQ ACCORDION */}
        <section className="section band-surface" aria-labelledby="faq-title">
          <div className="container faq-grid">
            <div className="faq-sticky">
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>Common Questions</span>
              </div>
              <h2 id="faq-title" className="editorial-h2" data-scroll-split>
                <SplitText mode="words" segments={['Frequently ', { text: 'Asked.', em: true }]} />
              </h2>
              <p className="lead-copy reveal-up" style={{ marginTop: '14px' }}>
                Essential answers regarding UG &amp; PG programmes, fees, scholarships, campus
                facilities, and how to connect directly.
              </p>
              <div className="faq-counter" aria-hidden="true">
                {String(openIdx + 1).padStart(2, '0')} / {String(ADMISSIONS_FAQS.length).padStart(2, '0')}
              </div>
            </div>

            <div className="faq-list">
              {ADMISSIONS_FAQS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.q}>
                    <button
                      type="button"
                      className="faq-btn"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="faq-plus" aria-hidden="true" />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${idx}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div className="faq-answer">{item.a}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. ADMISSION ENQUIRY CTA */}
        <section className="section band-teal adm-cta-banner" aria-labelledby="adm-cta-title">
          <div className="adm-cta-halo" aria-hidden="true" />
          <div className="container closing-split">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>Direct Enquiry</span>
              </div>
              <h2 id="adm-cta-title" className="editorial-h2" data-scroll-split>
                <SplitText mode="words" segments={['Prepare Your ', { text: 'Application.', em: true }]} />
              </h2>
              <p className="lead-copy reveal-up" style={{ marginTop: '16px', marginBottom: '26px' }}>
                Start a structured Admission Enquiry via our Apply Now builder or reach our
                Palavanatham Admissions Office directly.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                <MagneticButton>
                  <Link to="/apply" className="btn btn-primary">
                    <span>Open Apply Now Builder</span>
                    <ArrowRight size={17} strokeWidth={2} />
                  </Link>
                </MagneticButton>
                <Link to="/downloads" className="btn btn-light">
                  <span>Prospectus &amp; Downloads</span>
                </Link>
                <Link to="/contact" className="btn btn-outline-brand">
                  <span>Contact Office &amp; Map</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
