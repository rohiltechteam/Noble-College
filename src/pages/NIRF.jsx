import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { COLLEGE_INFO, NIRF_RESOURCES } from '../data/collegeData';
import { initSharedScrollAnimations } from '../animations/sharedAnimations';
import Modal from '../components/Modal';
import SplitText from '../components/SplitText';
import PageTransition from '../components/PageTransition';
import MagneticButton from '../components/MagneticButton';
import TiltCard from '../components/TiltCard';
import '../styles/nirf.css';

export default function NIRF() {
  const pageRef = useRef(null);
  const [selectedResource, setSelectedResource] = useState(null);

  useEffect(() => {
    document.title = 'NIRF & Resources — Noble College';
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      initSharedScrollAnimations(pageRef.current);
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <PageTransition>
      <div ref={pageRef}>
        {/* Page Hero (Royal Burgundy with Teal Geometry) */}
        <section className="page-hero band-burgundy" aria-labelledby="nirf-page-title">
          <div className="page-hero-geo" aria-hidden="true">
            <div
              className="geo-shape"
              style={{
                position: 'absolute',
                right: 0,
                top: 0,
                width: '40%',
                height: '100%',
                background: 'linear-gradient(145deg, rgba(7, 91, 96, 0.56), rgba(11, 29, 70, 0.36))',
                clipPath: 'polygon(22% 0, 100% 0, 100% 100%, 0 100%)',
              }}
            />
          </div>
          <div className="container">
            <div className="breadcrumb">
              <Link to="/">Home</Link> <span>/</span> <span>NIRF &amp; Resources</span>
            </div>
            <div className="split-header" style={{ marginBottom: 0 }}>
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-bar" aria-hidden="true" />
                  <span>Institutional Disclosures</span>
                </div>
                <h1 id="nirf-page-title" className="hero-headline" style={{ maxWidth: '14ch' }} data-hero-split>
                  <SplitText
                    mode="chars"
                    segments={['NIRF & College ', { text: 'Resources.', em: true }]}
                  />
                </h1>
              </div>
              <p className="lead-copy hero-fade">
                Dedicated institutional directory for NIRF, Rank Holders, NCTC, DDE, and official
                college documents. Unverified external links are clearly marked for confirmation.
              </p>
            </div>
          </div>
        </section>

        {/* Dedicated Resource Directory (Navy Brand Canvas) */}
        <section className="section band-navy" aria-labelledby="dir-title">
          <div className="container">
            <h2 id="dir-title" className="editorial-h2" data-scroll-split>
              <SplitText mode="words" segments={['Official Resource ', { text: 'Portals.', em: true }]} />
            </h2>

            <div className="resource-list">
              {NIRF_RESOURCES.map((item) => (
                <article className="resource-band reveal-up" key={item.key}>
                  <div className="resource-code">{item.code}</div>
                  <div style={{ color: 'rgba(255,255,255,0.88)' }}>{item.desc}</div>
                  <span className="resource-tag">{item.tag}</span>
                  {item.type === 'link' ? (
                    <Link to={item.to} className="editorial-link">
                      <span>{item.linkLabel}</span>
                      <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className="editorial-link"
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

        {/* Official Reports & Verification Policy (Neutral Band) */}
        <section className="section band-neutral" aria-labelledby="reports-title">
          <div className="container achievements-split">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>Official Documentation</span>
              </div>
              <h2 id="reports-title" className="editorial-h2" data-scroll-split>
                <SplitText mode="words" segments={['Reports & ', { text: 'Verification.', em: true }]} />
              </h2>
              <p className="lead-copy reveal-up" style={{ marginTop: '18px' }}>
                To maintain strict accuracy, Noble College publishes official PDFs, external portal
                URLs, and ranking filings only once formally released by the administration.
              </p>
            </div>
            <TiltCard maxTilt={3}>
              <div className="honour-notice" style={{ marginTop: 0 }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '10px' }}>
                  Need Official Documents Now?
                </h3>
                <p style={{ marginBottom: '18px', color: 'rgba(255,255,255,0.88)' }}>
                  Students, parents, and regulatory enquiries seeking official reports, ISO 9001:2015
                  documentation, or MKU affiliation references can request them directly from the
                  College Office during working hours (Monday–Saturday, 9:30 AM – 3:30 PM).
                </p>
                <MagneticButton>
                  <Link to="/contact" className="btn btn-light">
                    <span>Contact College Office</span>
                    <span className="btn-arrow" aria-hidden="true">
                      <ArrowRight size={17} strokeWidth={2} />
                    </span>
                  </Link>
                </MagneticButton>
              </div>
            </TiltCard>
          </div>
        </section>

        {/* Status Disclosure Modal */}
        <Modal
          isOpen={Boolean(selectedResource)}
          onClose={() => setSelectedResource(null)}
          kicker={selectedResource ? `${selectedResource.key} Status` : 'Noble College'}
          title={selectedResource ? selectedResource.fullName : 'Resource Status'}
          footer={
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link
                to="/contact"
                className="btn btn-primary"
                onClick={() => setSelectedResource(null)}
              >
                Contact Office
              </Link>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setSelectedResource(null)}
              >
                Close
              </button>
            </div>
          }
        >
          <p>
            Official document links and portal references for{' '}
            <strong>{selectedResource?.fullName}</strong> are awaiting direct confirmation from the
            Noble College administration before public publication.
          </p>
          <div className="nirf-modal-contact" style={{ marginTop: '18px', marginBottom: 0 }}>
            <strong>College Office Contact</strong>
            <span>
              Phone:{' '}
              <a href={`tel:${COLLEGE_INFO.phones[0].tel}`}>{COLLEGE_INFO.phones[0].display}</a>
              {' / '}
              <a href={`tel:${COLLEGE_INFO.phones[1].tel}`}>{COLLEGE_INFO.phones[1].display}</a>
            </span>
            <span>
              Email: <a href={`mailto:${COLLEGE_INFO.email}`}>{COLLEGE_INFO.email}</a>
            </span>
            <span>Hours: Monday to Saturday, 9:30 AM – 3:30 PM (Sunday Closed)</span>
          </div>
        </Modal>
      </div>
    </PageTransition>
  );
}
