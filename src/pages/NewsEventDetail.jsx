import { useEffect, useLayoutEffect, useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { COLLEGE_INFO, NEWS_EVENTS_ITEMS } from '../data/collegeData';
import { runNewsAnimations } from '../animations/newsAnimations';
import StatusBadge from '../components/StatusBadge';
import PageTransition from '../components/PageTransition';
import OptimizedImage from '../components/OptimizedImage';
import LiquidMorphBackdrop from '../components/LiquidMorphBackdrop';
import PageHero from '../components/PageHero';
import CinematicCarousel from '../components/CinematicCarousel';
import '../styles/pages-extra.css';

export default function NewsEventDetail() {
  const { slug } = useParams();
  const pageRef = useRef(null);
  const article = NEWS_EVENTS_ITEMS.find((item) => item.slug === slug);

  useEffect(() => {
    if (article) {
      document.title = `${article.title} — Noble College`;
    }
  }, [article]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      runNewsAnimations(pageRef.current);
    }, pageRef);
    return () => ctx.revert();
  }, [slug]);

  if (!article) {
    return <Navigate to="/news-events" replace />;
  }

  const relatedArticles = NEWS_EVENTS_ITEMS.filter((item) => item.slug !== slug);

  return (
    <PageTransition>
      <div ref={pageRef}>
        <div className="reading-progress-bar" aria-hidden="true" />
        <PageHero
          titleId="news-detail-title"
          tone="navy"
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'News & Events', to: '/news-events' },
            { label: article.categoryLabel },
          ]}
          eyebrow={article.categoryLabel}
          headlineMode="words"
          headlineSegments={[article.title]}
          lead={article.excerpt}
          bgImage={{
            name: article.image,
            width: article.imageWidth,
            height: article.imageHeight,
          }}
          focalPoint="center 40%"
          ambientNode={<LiquidMorphBackdrop variant="hero-navy" />}
          rightMetaSlot={
            <div
              style={{
                padding: '18px 22px',
                borderRadius: '14px',
                background: 'rgba(7, 19, 48, 0.78)',
                border: '1px solid rgba(126, 212, 216, 0.28)',
                backdropFilter: 'blur(12px)',
                display: 'grid',
                gap: '10px',
              }}
            >
              <StatusBadge status={article.status} />
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: '0.78rem', color: '#FFFFFF', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                {article.dateLabel}
              </div>
              <div style={{ fontSize: '0.84rem', color: 'rgba(255, 255, 255, 0.78)', lineHeight: 1.5 }}>
                Official Noble College Bulletin
              </div>
            </div>
          }
        />

        <section className="section band-neutral">
          <div className="container" style={{ maxWidth: '920px' }}>
            <div className="photo-frame img-mask-reveal" style={{ aspectRatio: '16 / 9', marginBottom: '36px' }}>
              <OptimizedImage
                name={article.image}
                alt={article.title}
                width={article.imageWidth}
                height={article.imageHeight}
                sizes="(max-width: 960px) 100vw, 900px"
                priority
              />
            </div>

            <div className="news-article-body" style={{ display: 'grid', gap: '18px', fontSize: '1.05rem', lineHeight: 1.78, color: 'var(--neutral-muted)' }}>
              {article.body.map((para, idx) => (
                <p className="news-detail-para" key={idx}>{para}</p>
              ))}
            </div>

            <div
              className="news-detail-footer"
              style={{
                marginTop: '38px',
                paddingTop: '28px',
                borderTop: '1px solid var(--neutral-line)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '16px',
                alignItems: 'center',
              }}
            >
              <Link to="/news-events" className="btn btn-outline">
                <ArrowLeft size={16} strokeWidth={2} />
                <span>Back to News &amp; Events</span>
              </Link>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <Link to="/apply" className="btn btn-teal">
                  <span>Admission Enquiry</span>
                  <ArrowRight size={16} strokeWidth={2} />
                </Link>
                <a href={`tel:${COLLEGE_INFO.phones[0].tel}`} className="btn btn-primary">
                  <span>Call {COLLEGE_INFO.phones[0].display}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {relatedArticles.length > 0 && (
          <section className="section band-surface" aria-labelledby="related-news-title">
            <div className="container">
              <div style={{ marginBottom: '28px' }}>
                <div className="eyebrow">
                  <span className="eyebrow-bar" aria-hidden="true" />
                  <span>Continue Reading</span>
                </div>
                <h2 id="related-news-title" className="editorial-h2" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}>
                  More Campus <em style={{ fontStyle: 'italic', color: 'var(--teal-deep)' }}>Dispatches</em>
                </h2>
              </div>

              <CinematicCarousel
                items={relatedArticles}
                desktopCols={2}
                ariaLabel="Related campus dispatches"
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
                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', lineHeight: 1.25, marginBottom: '10px' }}>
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
                )}
              />
            </div>
          </section>
        )}
      </div>
    </PageTransition>
  );
}
