import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import { COLLEGE_INFO, DOWNLOAD_DOCUMENTS } from '../data/collegeData';
import { runDownloadsAnimations } from '../animations/downloadsAnimations';
import StatusBadge from '../components/StatusBadge';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import Modal from '../components/Modal';
import LiquidMorphBackdrop from '../components/LiquidMorphBackdrop';
import '../styles/pages-extra.css';

const DOC_FILTERS = [
  { key: 'all', label: 'All Documents' },
  { key: 'admissions', label: 'Admissions' },
  { key: 'academics', label: 'Academics & Syllabi' },
  { key: 'policies', label: 'Policies & Conduct' },
  { key: 'disclosures', label: 'Disclosures & ISO' },
];

export default function Downloads() {
  const pageRef = useRef(null);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [selectedDoc, setSelectedDoc] = useState(null);

  useEffect(() => {
    document.title = 'Downloads, Policies & Circulars — Noble College';
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      runDownloadsAnimations(pageRef.current);
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const filteredDocs = DOWNLOAD_DOCUMENTS.filter((doc) => {
    const matchCat = category === 'all' || doc.category === category;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      doc.title.toLowerCase().includes(q) ||
      doc.desc.toLowerCase().includes(q) ||
      doc.categoryLabel.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  return (
    <PageTransition>
      <div ref={pageRef}>
        <PageHero
          titleId="downloads-page-title"
          tone="navy"
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Downloads & Policies' },
          ]}
          morphPhrases={[
            'Document Repository',
            'Admissions, Syllabi & Policies',
            'Disclosures & ISO Records',
          ]}
          headlineSegments={['Prospectus, Policies & ', { text: 'Records.', em: true }]}
          lead="Centralized directory for institutional prospectuses, academic calendars, policies, and statutory disclosures. Unuploaded PDFs display office request status instead of broken links."
          bgImage={{ name: 'about-campus', width: 896, height: 1200 }}
          focalPoint="center 28%"
          ambientNode={<LiquidMorphBackdrop variant="hero-navy" />}
        />

        <section className="section band-neutral" aria-labelledby="doc-repo-title">
          <div className="container">
            <h2 id="doc-repo-title" className="sr-only">
              Institutional Documents Repository
            </h2>

            <div className="downloads-toolbar">
              <div className="filter-tab-bar" role="tablist" aria-label="Filter documents by category">
                {DOC_FILTERS.map((tab) => {
                  const isActive = category === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`morph-pill-btn${isActive ? ' is-active' : ''}`}
                      onClick={() => setCategory(tab.key)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="docCategoryPill"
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

              <label className="sr-only" htmlFor="doc-search">
                Search documents
              </label>
              <input
                id="doc-search"
                type="search"
                className="downloads-search"
                placeholder="Search prospectus, policy, calendar..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="downloads-repo-stage">
              <div className="resource-list" style={{ marginTop: '12px' }}>
                <AnimatePresence mode="popLayout">
                  {filteredDocs.length === 0 ? (
                    <motion.div
                      key="downloads-empty"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24 }}
                      className="downloads-empty-box"
                      style={{ marginTop: '24px' }}
                    >
                      <p style={{ color: 'var(--neutral-muted)', fontWeight: 600 }}>
                        No matching documents found. Clear your search filter to view all records.
                      </p>
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => {
                          setCategory('all');
                          setQuery('');
                        }}
                      >
                        <span>Reset Filters</span>
                      </button>
                    </motion.div>
                  ) : (
                    filteredDocs.map((doc) => (
                      <motion.article
                        layout
                        key={doc.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="resource-band"
                      >
                        <div
                          className="doc-category-tag"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            fontFamily: 'var(--font-ui)',
                            fontSize: '0.76rem',
                            fontWeight: 800,
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                          }}
                        >
                          <FileText size={16} aria-hidden="true" />
                          <span>{doc.categoryLabel}</span>
                        </div>

                        <div>
                          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '4px' }}>
                            {doc.title}
                          </h3>
                          <p style={{ fontSize: '0.9rem', color: 'var(--neutral-muted)' }}>{doc.desc}</p>
                        </div>

                        <StatusBadge status={doc.status} />

                        <button
                          type="button"
                          className="editorial-link"
                          onClick={() => setSelectedDoc(doc)}
                        >
                          <span>Availability Info</span>
                          <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                        </button>
                      </motion.article>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        <Modal
          isOpen={Boolean(selectedDoc)}
          onClose={() => setSelectedDoc(null)}
          kicker={selectedDoc?.categoryLabel || 'Institutional Record'}
          title={selectedDoc?.title || ''}
          footer={
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <Link to="/contact" className="btn btn-primary" onClick={() => setSelectedDoc(null)}>
                <span>Request from Office</span>
                <ArrowRight size={16} strokeWidth={2} />
              </Link>
              <button type="button" className="btn btn-outline" onClick={() => setSelectedDoc(null)}>
                <span>Close</span>
              </button>
            </div>
          }
        >
          <p>{selectedDoc?.desc}</p>
          <p style={{ marginTop: '12px', fontWeight: 600 }}>
            Office Status: {selectedDoc?.officeNote}
          </p>
          <p style={{ marginTop: '10px', fontSize: '0.9rem' }}>
            Reach us on {COLLEGE_INFO.phones[0].display} or{' '}
            <a href={`mailto:${COLLEGE_INFO.email}`} style={{ textDecoration: 'underline' }}>
              {COLLEGE_INFO.email}
            </a>{' '}
            ({COLLEGE_INFO.hours}).
          </p>
        </Modal>
      </div>
    </PageTransition>
  );
}
