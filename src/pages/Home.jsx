import { Fragment, useEffect, useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Phone } from 'lucide-react';
import {
  ACADEMICS_PHOTOS,
  ACHIEVEMENT_PILLARS,
  COLLEGE_INFO,
  DEGREE_PROGRAMMES,
  DEPARTMENTS_DATA,
  NEWS_EVENTS_ITEMS,
} from '../data/collegeData';
import { runHomeAnimations } from '../animations/homeAnimations';
import SplitText from '../components/SplitText';
import SectionHeader from '../components/SectionHeader';
import StatusBadge from '../components/StatusBadge';
import PageTransition from '../components/PageTransition';
import MagneticButton from '../components/MagneticButton';
import OptimizedImage from '../components/OptimizedImage';
import HeroCarousel from '../components/HeroCarousel';
import HomeActivitiesJourney from '../components/HomeActivitiesJourney';
import '../styles/home.css';

const WHY_CHOOSE_BENEFITS = [
  {
    title: 'ICT-enabled classrooms',
    detail: 'Spacious, well-lit lecture rooms equipped with interactive audio-visual presentation tools.',
  },
  {
    title: 'Laboratories',
    detail: 'Modern campus computing and science laboratories supporting hands-on experimentation.',
  },
  {
    title: 'Faculty mentorship',
    detail: 'Qualified educators committed to conceptual clarity and personal student guidance.',
  },
  {
    title: 'Competitive examination coaching',
    detail: 'Free on-campus coaching for TNPSC, RRB, Banking, UPSC, and SSC examinations.',
  },
  {
    title: 'Vocational skill training',
    detail: 'Practical self-reliance workshops in Typewriting, Tailoring, Embroidery, and Aari Work.',
  },
  {
    title: 'Scholarships',
    detail: 'Institutional and government scholarship facilitation for deserving students via the College Office.',
  },
];

/**
 * Lucide-faithful institutional highlight icons with structured sub-paths
 * for individual GSAP SVG choreography (viewport entrance & hover accent).
 */
function HighlightIcon({ id }) {
  if (id === 'est') {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="hi-svg hi-svg-cal"
        aria-hidden="true"
      >
        <rect
          className="hi-cal-date-bg"
          x="6"
          y="12.5"
          width="12"
          height="6.5"
          rx="1.5"
          fill="#F3D48A"
          fillOpacity="0.28"
          stroke="none"
        />
        <rect className="hi-cal-outline hi-draw" x="3" y="4" width="18" height="18" rx="2" />
        <path className="hi-cal-pins hi-draw" d="M8 2v4M16 2v4" />
        <path className="hi-cal-divider hi-draw" d="M3 10h18" />
        <path
          className="hi-cal-dots"
          d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"
          stroke="#F3D48A"
          strokeWidth="2.1"
        />
      </svg>
    );
  }

  if (id === 'coed') {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="hi-svg hi-svg-users"
        aria-hidden="true"
      >
        <g className="hi-user-primary">
          <path className="hi-draw" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle className="hi-draw" cx="9" cy="7" r="4" />
        </g>
        <g className="hi-user-secondary">
          <path className="hi-draw" d="M22 21v-2a4 4 0 0 0-3-3.87" stroke="#F3D48A" />
          <path className="hi-draw" d="M16 3.13a4 4 0 0 1 0 7.75" stroke="#F3D48A" />
        </g>
      </svg>
    );
  }

  if (id === 'streams') {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="hi-svg hi-svg-book"
        aria-hidden="true"
      >
        <g className="hi-book-group">
          <path className="hi-book-spine hi-draw" d="M12 7v14" />
          <path
            className="hi-book-left hi-draw"
            d="M12 7a4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3"
          />
          <path
            className="hi-book-right hi-draw"
            d="M12 7a4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3"
          />
          <path
            className="hi-book-pages"
            d="M5.5 8h3M5.5 11.5h3.5M15.5 8h3M15 11.5h3.5"
            stroke="#F3D48A"
            strokeWidth="1.5"
          />
        </g>
      </svg>
    );
  }

  if (id === 'mku') {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="hi-svg hi-svg-landmark"
        aria-hidden="true"
      >
        <line className="hi-landmark-base hi-draw" x1="3" x2="21" y1="22" y2="22" />
        <polygon className="hi-landmark-roof hi-draw" points="12 2 20 7 4 7" />
        <line className="hi-landmark-pillar hi-draw" x1="6" x2="6" y1="18" y2="11" />
        <line className="hi-landmark-pillar hi-draw" x1="10" x2="10" y1="18" y2="11" />
        <line className="hi-landmark-pillar hi-draw" x1="14" x2="14" y1="18" y2="11" />
        <line className="hi-landmark-pillar hi-draw" x1="18" x2="18" y1="18" y2="11" />
      </svg>
    );
  }

  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="hi-svg hi-svg-badge"
      aria-hidden="true"
    >
      <path
        className="hi-badge-outline hi-draw"
        d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
      />
      <path className="hi-badge-check hi-draw" d="m9 12 2 2 4-4" stroke="#F3D48A" strokeWidth="2.1" />
    </svg>
  );
}

const INSTITUTIONAL_HIGHLIGHTS = [
  {
    id: 'est',
    isYear: true,
    val: '2018',
    prefix: 'Established ',
    label: 'Palavanatham, Aruppukottai',
  },
  {
    id: 'coed',
    val: 'Co-Educational Institution',
    label: 'Inclusive Higher Education',
  },
  {
    id: 'streams',
    val: 'Arts and Science',
    label: 'UG & PG Degree Programmes',
  },
  {
    id: 'mku',
    val: 'MKU Affiliation',
    label: 'Madurai Kamaraj University',
  },
  {
    id: 'iso',
    val: 'ISO 9001:2015 Certified',
    label: 'Quality Management Standard',
  },
];

export default function Home() {
  const pageRef = useRef(null);

  useEffect(() => {
    document.title = 'Noble College | Co-Educational Arts & Science — Palavanatham, Aruppukottai';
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

  const homeNewsItems = NEWS_EVENTS_ITEMS.slice(0, 3);

  return (
    <PageTransition>
      <div ref={pageRef} className="home-page-scope">
        {/* SECTION 1 — CINEMATIC FULL-WIDTH HERO IMAGE CAROUSEL */}
        <HeroCarousel />

        {/* SECTION 2 — INSTITUTIONAL HIGHLIGHTS STRIP */}
        <section
          className="highlights-strip-section"
          aria-label="Verified Institutional Highlights"
        >
          <div className="highlights-strip-mask">
            <div className="container">
              <div className="highlights-strip-grid">
                {INSTITUTIONAL_HIGHLIGHTS.map((item, idx) => (
                  <Fragment key={item.id}>
                    <div className="highlight-strip-item" data-highlight={item.id}>
                      <div className="highlight-strip-main">
                        <span className="highlight-strip-icon" aria-hidden="true">
                          {item.id === 'coed' && <span className="hi-users-ring" />}
                          <HighlightIcon id={item.id} />
                        </span>
                        <div className="highlight-strip-copy">
                          <div className="highlight-strip-val">
                            {item.isYear ? (
                              <>
                                {item.prefix}
                                <span className="hi-year-badge">
                                  <span className="hi-year-count" data-target="2018">
                                    2018
                                  </span>
                                </span>
                              </>
                            ) : (
                              item.val
                            )}
                          </div>
                          <div className="highlight-strip-label">{item.label}</div>
                        </div>
                      </div>
                      <span className="highlight-accent-rule" aria-hidden="true" />
                    </div>
                    {idx < INSTITUTIONAL_HIGHLIGHTS.length - 1 && (
                      <span className="highlight-sep-line" aria-hidden="true" />
                    )}
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 — ACADEMIC PROGRAMMES (6 EXISTING PROGRAMMES) */}
        <section className="section band-neutral" aria-labelledby="academics-preview-title">
          <div className="container">
            <div className="section-head-centered">
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>Our Academic Programmes</span>
              </div>
              <h2 id="academics-preview-title" className="editorial-h2" data-scroll-split>
                <SplitText
                  mode="words"
                  segments={['Explore Our ', { text: 'Programmes', em: true }]}
                />
              </h2>
              <p className="lead-copy reveal-up">
                Undergraduate (B.A., B.Sc., B.Com.) and Postgraduate (M.A., M.Sc., M.Com.) degree
                frameworks affiliated to Madurai Kamaraj University across Arts, Science, and
                Commerce.
              </p>
            </div>

            <div className="home-course-grid">
              {DEGREE_PROGRAMMES.map((prog) => {
                const photo = ACADEMICS_PHOTOS[prog.photoIndex];
                return (
                  <article key={prog.id} className="home-course-card">
                    <div className="home-course-media">
                      <OptimizedImage
                        name={photo.name}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 31vw"
                      />
                    </div>
                    <div className="home-course-body">
                      <div>
                        <span className="home-course-badge">{prog.badge}</span>
                        <h3 className="home-course-title">{prog.title}</h3>
                        <p className="home-course-desc">{prog.desc}</p>
                      </div>

                      <Link
                        to={`/departments/${prog.departmentSlug}`}
                        className="editorial-link home-course-cta"
                      >
                        <span>Learn More</span>
                        <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>

            <div
              style={{
                textAlign: 'center',
                marginTop: '34px',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '12px',
              }}
            >
              <Link to="/academics" className="btn btn-primary">
                <span>View All Programmes</span>
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 4 — EXPLORE DEPARTMENTS */}
        <section className="section band-surface home-depts-section" aria-labelledby="depts-home-title">
          <div className="container">
            <SectionHeader
              eyebrow="Academic Units & Skill Cells"
              headingId="depts-home-title"
              segments={['Explore ', { text: 'Departments.', em: true }]}
              lead="Core academic streams under Madurai Kamaraj University alongside our Competitive Examination Cell and Vocational Skill Development Centre."
              rightSlot={
                <div style={{ marginTop: '16px' }}>
                  <Link to="/departments" className="btn btn-outline">
                    <span>Department Directory</span>
                    <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>
              }
            />

            <div className="home-depts-connector-wrap">
              <svg
                className="home-depts-connector-svg"
                viewBox="0 0 1200 24"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <line
                  className="home-dept-line-draw"
                  x1="40"
                  y1="12"
                  x2="1160"
                  y2="12"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeDasharray="6 6"
                />
              </svg>
            </div>

            <div className="home-depts-grid">
              {DEPARTMENTS_DATA.map((dept) => (
                <article className="home-dept-card" key={dept.slug}>
                  <div className="home-dept-media">
                    <OptimizedImage
                      name={dept.image}
                      alt={dept.name}
                      width={dept.imageWidth}
                      height={dept.imageHeight}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    />
                  </div>
                  <div className="home-dept-body">
                    <div>
                      <span className="home-dept-code">
                        {dept.code} &bull; {dept.category}
                      </span>
                      <h3 className="home-dept-title">{dept.shortName}</h3>
                      <p className="home-dept-summary">{dept.summary}</p>
                    </div>
                    <Link to={`/departments/${dept.slug}`} className="editorial-link home-dept-link">
                      <span>Explore Unit</span>
                      <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5 — WHY CHOOSE US (CINEMATIC SPLIT-SCREEN STORYTELLING) */}
        <section className="section band-neutral why-choose-section" aria-labelledby="why-choose-title">
          <div className="container why-choose-grid">
            <div className="why-choose-media-wrap">
              <div className="why-choose-media">
                <OptimizedImage
                  name="infrastructure-hall"
                  alt="ICT-enabled lecture and seminar hall at Noble College"
                  className="why-choose-img"
                  width={1376}
                  height={768}
                  sizes="(max-width: 960px) 100vw, 48vw"
                />
              </div>
            </div>

            <div className="why-choose-content">
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>Why Choose Us</span>
              </div>
              <h2 id="why-choose-title" className="editorial-h2" data-scroll-split>
                <SplitText
                  mode="words"
                  segments={["We Don't Just Educate, We ", { text: 'Build Futures.', em: true }]}
                />
              </h2>
              <p className="lead-copy why-choose-para">
                <SplitText
                  mode="lines"
                  highlightUnderline={false}
                  segments={[
                    'Established in 2018 at Palavanatham, Aruppukottai, Noble College unites Madurai Kamaraj University standards and ISO 9001:2015 certified discipline with attentive mentorship and practical career readiness.',
                  ]}
                />
              </p>

              <ul className="why-strengths-list">
                {WHY_CHOOSE_BENEFITS.map((item) => (
                  <li className="why-strength-item" key={item.title}>
                    <span className="why-check-circle" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path className="why-check-draw" d="M20 6L9 17l-5-5" />
                      </svg>
                    </span>
                    <div>
                      <strong className="why-strength-title">{item.title}:</strong>{' '}
                      <span className="why-strength-detail">{item.detail}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="why-choose-cta">
                <MagneticButton>
                  <Link to="/about" className="btn btn-primary">
                    <span>Know More About Us</span>
                    <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                  </Link>
                </MagneticButton>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6 — STUDENT ACTIVITIES & CAMPUS LIFE (ORGANIC SVG JOURNEY) */}
        <HomeActivitiesJourney />

        {/* SECTION 7 — ACHIEVEMENTS & STUDENT EXPERIENCES */}
        <section className="section band-surface home-ach-section" aria-labelledby="honours-preview-title">
          <div className="container">
            <SectionHeader
              eyebrow="Achievements & Student Experiences"
              headingId="honours-preview-title"
              segments={['Academic Distinction & ', { text: 'Campus Growth.', em: true }]}
              lead="Verified institutional benchmarks, Madurai Kamaraj University rank-holder archives, student research projects, conferences, and MoUs."
              rightSlot={
                <div style={{ marginTop: '16px' }}>
                  <Link to="/research-achievements" className="btn btn-primary">
                    <span>Research &amp; Achievements</span>
                    <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>
              }
            />

            <div className="home-ach-layout">
              <div className="home-ach-photo-col">
                <div className="home-ach-photo-frame">
                  <OptimizedImage
                    name="about-campus"
                    alt="Male and female students studying inside Noble College sunlit reading hall"
                    className="home-ach-photo-img"
                    width={896}
                    height={1200}
                    sizes="(max-width: 960px) 100vw, 42vw"
                  />
                </div>
              </div>

              <div className="ach-exp-grid">
                {ACHIEVEMENT_PILLARS.map((pillar) => (
                  <article className="ach-exp-card" key={pillar.idx}>
                    <span className="ach-exp-num">{pillar.idx}</span>
                    <div>
                      <h3 className="ach-exp-title">{pillar.title}</h3>
                      <p className="ach-exp-copy">{pillar.copy}</p>
                      <Link to="/research-achievements" className="editorial-link ach-exp-link">
                        <span>View Archive</span>
                        <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 8 — NEWS & EVENTS */}
        <section className="section band-neutral home-news-section" aria-labelledby="news-home-title">
          <div className="container">
            <SectionHeader
              eyebrow="Notices & Bulletin"
              headingId="news-home-title"
              segments={['News & ', { text: 'Events.', em: true }]}
              lead="Verified institutional announcements covering UG & PG admission enquiries, free competitive coaching, and vocational skill workshops."
              rightSlot={
                <div style={{ marginTop: '16px' }}>
                  <Link to="/news-events" className="btn btn-outline">
                    <span>All News &amp; Events</span>
                    <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>
              }
            />

            <div className="home-news-grid">
              {homeNewsItems.map((item) => (
                <Link to={`/news-events/${item.slug}`} className="home-news-card" key={item.slug}>
                  <div className="home-news-media">
                    <OptimizedImage
                      name={item.image}
                      alt={item.title}
                      width={item.imageWidth}
                      height={item.imageHeight}
                      sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 31vw"
                    />
                  </div>
                  <div className="home-news-body">
                    <div>
                      <div className="home-news-meta-top">
                        <span className="home-news-date">{item.dateLabel}</span>
                        <span className="home-news-badge">
                          <StatusBadge status={item.status} />
                        </span>
                      </div>
                      <h3 className="home-news-title">{item.title}</h3>
                      <p className="home-news-excerpt">{item.excerpt}</p>
                    </div>
                    <span className="editorial-link home-news-cta">
                      <span>Read Notice</span>
                      <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 9 — ADMISSIONS CTA */}
        <section className="section band-navy final-cta-section" aria-labelledby="cta-preview-title">
          <div className="final-cta-bg" aria-hidden="true">
            <OptimizedImage
              name="hero-campus"
              alt=""
              className="final-cta-bg-img"
              width={1376}
              height={768}
              sizes="100vw"
            />
          </div>
          <div className="final-cta-overlay-wipe" aria-hidden="true" />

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
                segments={['Begin Your Journey at ', { text: 'Noble College.', em: true }]}
              />
            </h2>
            <p className="lead-copy final-cta-desc" style={{ margin: '14px auto 28px' }}>
              Explore academic opportunities and take the next step towards your future.
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '14px',
                marginBottom: '22px',
              }}
            >
              <div className="cta-action-primary">
                <MagneticButton>
                  <Link to="/apply" className="btn btn-light">
                    <span>Apply Now</span>
                    <span className="btn-arrow" aria-hidden="true">
                      <ArrowRight size={16} strokeWidth={2} />
                    </span>
                  </Link>
                </MagneticButton>
              </div>
              <div className="cta-action-secondary">
                <MagneticButton>
                  <Link to="/contact" className="btn btn-outline-brand">
                    <span>Contact Admissions</span>
                  </Link>
                </MagneticButton>
              </div>
              <div className="cta-action-secondary">
                <a href={`tel:${COLLEGE_INFO.phones[0].tel}`} className="btn btn-outline-brand">
                  <Phone size={15} aria-hidden="true" />
                  <span>{COLLEGE_INFO.phones[0].display}</span>
                </a>
              </div>
            </div>
            <p
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '0.84rem',
                color: 'rgba(255,255,255,0.88)',
              }}
            >
              {COLLEGE_INFO.addressFull} &bull; {COLLEGE_INFO.hours}
            </p>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
