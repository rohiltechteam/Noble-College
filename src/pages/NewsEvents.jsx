import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { NEWS_EVENTS_ITEMS } from '../data/collegeData';
import { runNewsAnimations } from '../animations/newsAnimations';
import StatusBadge from '../components/StatusBadge';
import PageTransition from '../components/PageTransition';
import OptimizedImage from '../components/OptimizedImage';
import TiltCard from '../components/TiltCard';
import AmbientParticles from '../components/AmbientParticles';
import PageHero from '../components/PageHero';
import CinematicCarousel from '../components/CinematicCarousel';
import '../styles/pages-extra.css';

const NEWS_FILTERS = [
  { key: 'all', label: 'All Notices' },
  { key: 'announcements', label: 'Announcements' },
  { key: 'workshops', label: 'Coaching & Workshops' },
  { key: 'seminars', label: 'Skill Development' },
  { key: 'cultural', label: 'Cultural & Events' },
];

export default function NewsEvents() {
  const pageRef = useRef(null);
  const [activeCat, setActiveCat] = useState('all');

  useEffect(() => {
    document.title = 'News, Announcements & Events — Noble College';
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      runNewsAnimations(pageRef.current);
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const filteredItems = NEWS_EVENTS_ITEMS.filter(
    (item) => activeCat === 'all' || item.category === activeCat
  );

  return (
    <PageTransition>
      <div ref={pageRef}>
        <PageHero
          titleId="news-page-title"
          tone="teal"
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'News & Events' },
          ]}
          morphPhrases={[
            'Campus Bulletin',
            'Verified Institutional Notices',
            'Coaching & Skill Updates',
          ]}
          headlineSegments={['News, Notices & ', { text: 'Events.', em: true }]}
          lead="Institutional announcements, competitive coaching updates, vocational workshops, and campus calendar notices—strictly verified without fabricated event dates."
          bgImage={{ name: 'student-life', width: 1200, height: 896 }}
          focalPoint="center 36%"
          insetImage={{
            name: 'hero-campus',
            alt: 'Noble College campus building in Palavanatham',
            width: 1376,
            height: 768,
            caption: 'Campus Dispatches',
          }}
          ambientNode={<AmbientParticles tone="light" density={20} />}
        />

        {/* FEATURED DISPATCHES CAROUSEL */}
        <section className="section band-surface" aria-labelledby="news-featured-title">
          <div className="container">
            <div style={{ marginBottom: '28px', maxWidth: '62ch' }}>
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>Featured Dispatches</span>
              </div>
              <h2 id="news-featured-title" className="editorial-h2" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
                Highlighted Campus <em style={{ fontStyle: 'italic', color: 'var(--teal-deep)' }}>Bulletins</em>
              </h2>
            </div>

            <CinematicCarousel
              items={NEWS_EVENTS_ITEMS.slice(0, 3)}
              desktopCols={2}
              ariaLabel="Featured institutional dispatches"
              renderItem={(item) => (
                <article className="news-card" style={{ height: '100%' }}>
                  <div className="news-card-media">
                    <OptimizedImage
                      name={item.image}
                      alt={item.title}
                      width={item.imageWidth}
                      height={item.imageHeight}
                      sizes="(max-width: 960px) 100vw, 44vw"
                    />
                  </div>
                  <div className="news-card-body">
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                        <span className="pillar-kicker" style={{ marginBottom: 0 }}>
                          {item.categoryLabel}
                        </span>
                        <StatusBadge status={item.status} />
                      </div>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.38rem', lineHeight: 1.25, marginBottom: '10px' }}>
                        {item.title}
                      </h3>
                      <p style={{ fontSize: '0.9rem', color: 'var(--neutral-muted)', lineHeight: 1.65 }}>
                        {item.excerpt}
                      </p>
                    </div>

                    <div style={{ paddingTop: '12px', borderTop: '1px solid var(--neutral-line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                      <Link to={`/news-events/${item.slug}`} className="editorial-link">
                        <span>Read Full Dispatch</span>
                        <ArrowRight size={14} strokeWidth={2} />
                      </Link>
                      <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', color: 'var(--neutral-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                        {item.dateLabel}
                      </span>
                    </div>
                  </div>
                </article>
              )}
            />
          </div>
        </section>

        <section className="section band-neutral" aria-labelledby="news-list-title">
          <div className="container">
            <div
              className="news-toolbar-row"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '16px',
                marginBottom: '36px',
              }}
            >
              <h2 id="news-list-title" className="editorial-h2" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
                Dispatches &amp; Calendar
              </h2>

              <div className="filter-tab-bar" role="tablist" aria-label="Filter news and events">
                {NEWS_FILTERS.map((tab) => {
                  const isActive = activeCat === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`morph-pill-btn${isActive ? ' is-active' : ''}`}
                      onClick={() => setActiveCat(tab.key)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="newsFilterPill"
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
            </div>

            <div className="news-grid-stage">
              <motion.div layout className="news-grid">
                <AnimatePresence mode="popLayout">
                  {filteredItems.map((item) => (
                    <motion.div
                      layout
                      key={item.slug}
                      initial={{ opacity: 0, y: 16, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <TiltCard maxTilt={3}>
                        <article className="news-card">
                          <div className="news-card-media">
                            <OptimizedImage
                              name={item.image}
                              alt={item.title}
                              width={item.imageWidth}
                              height={item.imageHeight}
                              sizes="(max-width: 960px) 100vw, 32vw"
                            />
                          </div>
                          <div className="news-card-body">
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                                <span className="pillar-kicker" style={{ marginBottom: 0 }}>
                                  {item.categoryLabel}
                                </span>
                                <StatusBadge status={item.status} />
                              </div>
                              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.38rem', lineHeight: 1.25, marginBottom: '10px' }}>
                                {item.title}
                              </h3>
                              <p style={{ fontSize: '0.9rem', color: 'var(--neutral-muted)', lineHeight: 1.65 }}>
                                {item.excerpt}
                              </p>
                            </div>

                            <div style={{ paddingTop: '12px', borderTop: '1px solid var(--neutral-line)' }}>
                              <Link to={`/news-events/${item.slug}`} className="editorial-link">
                                <span>Read Full Dispatch</span>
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
