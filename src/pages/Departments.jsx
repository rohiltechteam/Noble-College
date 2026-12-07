import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { DEPARTMENTS_DATA } from '../data/collegeData';
import { runDepartmentsAnimations } from '../animations/departmentsAnimations';
import StatusBadge from '../components/StatusBadge';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import OptimizedImage from '../components/OptimizedImage';
import TiltCard from '../components/TiltCard';
import WireframeOrbit from '../components/WireframeOrbit';
import '../styles/pages-extra.css';

const DEPT_FILTERS = [
  { key: 'all', label: 'All Units (5)' },
  { key: 'Academic Stream', label: 'Academic Streams' },
  { key: 'support', label: 'Career & Skill Cells' },
];

export default function Departments() {
  const pageRef = useRef(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    document.title = 'Departments & Skill Centres — Noble College';
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      runDepartmentsAnimations(pageRef.current);
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const filtered = DEPARTMENTS_DATA.filter((d) => {
    if (filter === 'all') return true;
    if (filter === 'Academic Stream') return d.category === 'Academic Stream';
    return d.category !== 'Academic Stream';
  });

  return (
    <PageTransition>
      <div ref={pageRef}>
        <PageHero
          titleId="depts-page-title"
          tone="teal"
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Departments' },
          ]}
          morphPhrases={[
            'Academic Directory',
            'Arts, Science & Commerce',
            'Coaching & Skill Cells',
          ]}
          headlineSegments={['Academic Streams & ', { text: 'Centres.', em: true }]}
          lead="Explore Noble College’s core academic streams under Madurai Kamaraj University alongside our Competitive Exam Coaching Cell and Vocational Skill Development Centre."
          bgImage={{ name: 'infrastructure-lab', width: 1376, height: 768 }}
          focalPoint="center 40%"
          insetImage={{
            name: 'about-campus',
            alt: 'Students studying in Noble College reading hall',
            width: 896,
            height: 1200,
            caption: '3 Streams • 2 Skill Cells',
          }}
          ambientNode={
            <WireframeOrbit size={168} className="hero-orbit-corner" accent="rgba(126, 212, 216, 0.65)" />
          }
        />

        <section className="section band-neutral" aria-labelledby="dept-dir-title">
          <div className="container">
            <div
              className="dept-toolbar-row"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '16px',
                marginBottom: '36px',
              }}
            >
              <h2 id="dept-dir-title" className="editorial-h2" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
                Department Directory
              </h2>

              <div className="filter-tab-bar" role="tablist" aria-label="Filter departments">
                {DEPT_FILTERS.map((tab) => {
                  const isActive = filter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`dept-filter-pill${isActive ? ' is-active' : ''}`}
                      onClick={() => setFilter(tab.key)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="deptFilterPill"
                          className="dept-filter-pill-bg"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="dept-filter-pill-label">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="dept-directory-stage">
              <motion.div layout className="dept-directory-grid">
                <AnimatePresence mode="popLayout">
                  {filtered.map((dept) => (
                    <motion.div
                      layout
                      key={dept.slug}
                      initial={{ opacity: 0, y: 18, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <TiltCard maxTilt={3}>
                        <article className="dept-card" style={{ height: '100%' }}>
                          <div className="dept-card-media">
                            <OptimizedImage
                              name={dept.image}
                              alt={dept.name}
                              width={dept.imageWidth}
                              height={dept.imageHeight}
                              sizes="(max-width: 960px) 100vw, 48vw"
                            />
                          </div>
                          <div className="dept-card-body">
                            <div>
                              <div
                                style={{
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  alignItems: 'center',
                                  gap: '10px',
                                  marginBottom: '10px',
                                }}
                              >
                                <span className="pillar-kicker" style={{ marginBottom: 0 }}>
                                  {dept.code} &bull; {dept.category}
                                </span>
                                <StatusBadge status={dept.status} />
                              </div>

                              <h3
                                style={{
                                  fontFamily: 'var(--font-display)',
                                  fontSize: 'clamp(1.45rem, 2.2vw, 1.85rem)',
                                  marginBottom: '10px',
                                }}
                              >
                                {dept.shortName}
                              </h3>

                              <p style={{ color: 'var(--neutral-muted)', fontSize: '0.94rem', lineHeight: 1.68, marginBottom: '16px' }}>
                                {dept.summary}
                              </p>

                              <div className="dept-tag-list">
                                {dept.degrees.map((deg) => (
                                  <span className="dept-tag" key={deg}>
                                    {deg}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div style={{ paddingTop: '12px', borderTop: '1px solid var(--neutral-line)' }}>
                              <Link to={`/departments/${dept.slug}`} className="editorial-link">
                                <span>Open Department Profile</span>
                                <ArrowRight size={14} strokeWidth={2} />
                              </Link>
                            </div>
                          </div>
                        </article>
                      </TiltCard>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
