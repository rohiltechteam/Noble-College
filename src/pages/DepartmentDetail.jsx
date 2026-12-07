import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { DEPARTMENTS_DATA } from '../data/collegeData';
import { VERIFICATION_STATUS } from '../data/verificationRegister';
import { runDepartmentsAnimations } from '../animations/departmentsAnimations';
import SplitText from '../components/SplitText';
import StatusBadge from '../components/StatusBadge';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import OptimizedImage from '../components/OptimizedImage';
import MagneticButton from '../components/MagneticButton';
import LiquidMorphBackdrop from '../components/LiquidMorphBackdrop';
import '../styles/pages-extra.css';

export default function DepartmentDetail() {
  const { slug } = useParams();
  const pageRef = useRef(null);
  const dept = DEPARTMENTS_DATA.find((item) => item.slug === slug);
  const [openSections, setOpenSections] = useState(['facilities', 'activities']);

  useEffect(() => {
    setOpenSections(['facilities', 'activities']);
  }, [slug]);

  useEffect(() => {
    if (dept) {
      document.title = `${dept.shortName} — Departments — Noble College`;
    }
  }, [dept]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      runDepartmentsAnimations(pageRef.current);
    }, pageRef);
    return () => ctx.revert();
  }, [slug]);

  if (!dept) {
    return <Navigate to="/departments" replace />;
  }

  const toggleSection = (key) => {
    setOpenSections((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const otherDepartments = DEPARTMENTS_DATA.filter((item) => item.slug !== slug);

  return (
    <PageTransition>
      <div ref={pageRef}>
        <PageHero
          titleId="dept-detail-title"
          tone="navy"
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Departments', to: '/departments' },
            { label: dept.shortName },
          ]}
          eyebrow={`${dept.code} • ${dept.category}`}
          headlineSegments={[dept.shortName]}
          headlineMode="words"
          lead={dept.summary}
          bgImage={{ name: dept.image, width: dept.imageWidth, height: dept.imageHeight }}
          focalPoint="center 35%"
          ambientNode={<LiquidMorphBackdrop variant="hero-navy" />}
          rightMetaSlot={
            <div className="hero-fade">
              <StatusBadge status={dept.status} />
            </div>
          }
        />

        {/* Overview & Campus Media */}
        <section className="section band-neutral" aria-labelledby="dept-overview-h">
          <div className="container achievements-split">
            <div className="photo-frame img-mask-reveal" style={{ aspectRatio: '16 / 10' }}>
              <OptimizedImage
                name={dept.image}
                alt={dept.name}
                width={dept.imageWidth}
                height={dept.imageHeight}
                sizes="(max-width: 960px) 100vw, 48vw"
                priority
              />
            </div>

            <div className="dept-overview-copy">
              <h2 id="dept-overview-h" className="editorial-h2" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', marginBottom: '14px' }}>
                Department Overview &amp; Scope
              </h2>
              <p className="lead-copy" style={{ marginBottom: '18px' }}>
                {dept.statusNote}
              </p>

              <div className="dept-tag-list dept-detail-tags" style={{ marginBottom: '26px' }}>
                {dept.degrees.map((deg) => (
                  <span className="dept-tag" key={deg}>
                    {deg}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                <MagneticButton>
                  <Link to="/apply" className="btn btn-teal">
                    <span>Enquire About This Stream</span>
                    <ArrowRight size={16} strokeWidth={2} />
                  </Link>
                </MagneticButton>
                <Link to="/departments" className="btn btn-outline">
                  <ArrowLeft size={16} strokeWidth={2} />
                  <span>All Departments</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Facilities, Labs, Projects, Activities & Faculty Verification (Interactive Accordions) */}
        <section className="section band-surface" aria-labelledby="dept-details-grid">
          <div className="container">
            <h2 id="dept-details-grid" className="editorial-h2" data-scroll-split style={{ marginBottom: '32px' }}>
              <SplitText
                mode="words"
                segments={['Facilities, Activities & ', { text: 'Verification.', em: true }]}
              />
            </h2>

            <div className="dept-accordions-grid">
              {[
                {
                  key: 'facilities',
                  kicker: 'Facilities & Laboratories',
                  title: 'Campus Learning Spaces',
                  content: (
                    <ul style={{ display: 'grid', gap: '8px', color: 'var(--neutral-muted)', fontSize: '0.92rem' }}>
                      {dept.facilities.map((fac) => (
                        <li key={fac}>&bull; {fac}</li>
                      ))}
                    </ul>
                  ),
                },
                {
                  key: 'activities',
                  kicker: 'Department Activities',
                  title: 'Seminars & Co-Curricular Engagement',
                  content: (
                    <ul style={{ display: 'grid', gap: '8px', color: 'var(--neutral-muted)', fontSize: '0.92rem' }}>
                      {dept.activities.map((act) => (
                        <li key={act}>&bull; {act}</li>
                      ))}
                    </ul>
                  ),
                },
                {
                  key: 'faculty',
                  kicker: 'Faculty Profiles',
                  title: 'Department Faculty Mentors',
                  badge: <StatusBadge status={VERIFICATION_STATUS.MISSING} customLabel="Roster Pending" />,
                  content: (
                    <p style={{ color: 'var(--neutral-muted)', fontSize: '0.92rem', lineHeight: 1.65 }}>
                      {dept.facultySummary}
                    </p>
                  ),
                },
                {
                  key: 'projects',
                  kicker: 'Projects & Achievements',
                  title: 'Student Projects & Recognition',
                  badge: <StatusBadge status={dept.status} />,
                  content: (
                    <>
                      <p style={{ color: 'var(--neutral-muted)', fontSize: '0.92rem', lineHeight: 1.65, marginBottom: '6px' }}>
                        {dept.projectsSummary}
                      </p>
                      <p style={{ color: 'var(--neutral-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                        {dept.achievementsSummary}
                      </p>
                    </>
                  ),
                },
              ].map((panel) => {
                const isOpen = openSections.includes(panel.key);
                return (
                  <article className={`dept-accordion-item${isOpen ? ' is-open' : ''}`} key={panel.key}>
                    <button
                      type="button"
                      className="dept-accordion-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`dept-panel-${panel.key}`}
                      onClick={() => toggleSection(panel.key)}
                    >
                      <div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
                          <span className="pillar-kicker" style={{ marginBottom: 0 }}>{panel.kicker}</span>
                          {panel.badge}
                        </div>
                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.32rem' }}>
                          {panel.title}
                        </h3>
                      </div>
                      <span className="dept-accordion-chevron" aria-hidden="true">
                        <ChevronDown size={17} strokeWidth={2.2} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`dept-panel-${panel.key}`}
                          className="dept-accordion-panel"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className="dept-accordion-panel-inner">{panel.content}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Explore Sibling Academic Streams */}
        <section className="section band-neutral" aria-labelledby="other-depts-title">
          <div className="container">
            <h2 id="other-depts-title" className="editorial-h2" style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.15rem)', marginBottom: '22px' }}>
              Explore Other Streams &amp; Cells
            </h2>
            <div className="dept-switcher-grid">
              {otherDepartments.map((other) => (
                <Link to={`/departments/${other.slug}`} className="dept-switcher-card" key={other.slug}>
                  <div>
                    <div className="pillar-kicker">{other.code} &bull; {other.category}</div>
                    <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.22rem', display: 'block' }}>
                      {other.shortName}
                    </strong>
                  </div>
                  <span className="editorial-link" style={{ alignSelf: 'flex-start' }}>
                    <span>Open Stream</span>
                    <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
