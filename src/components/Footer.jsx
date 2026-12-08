import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, ArrowUp, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { COLLEGE_INFO } from '../data/collegeData';
import { FOOTER_INSTITUTIONAL_LINKS, FOOTER_LINK_COLUMNS } from '../data/navigationData';
import { runFooterAnimations } from '../animations/footerAnimations';
import OfficialLogo from './OfficialLogo';

/**
 * SECTION L — Structured Deep Maroon (#56000F) Institutional Footer:
 * - Official unmodified Noble College logo + introduction + verified credentials
 * - Balanced columns: Quick Links, Academics, Admissions, and Contact Information
 * - Clean bottom copyright & statutory disclosure bar with Back to Top button
 */
export default function Footer() {
  const footerRef = useRef(null);
  const currentYear = new Date().getFullYear();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      runFooterAnimations(footerRef.current);
    }, footerRef);
    return () => ctx.revert();
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer ref={footerRef} className="site-footer">
      <div className="footer-main-band">
        <div className="container">
          <div className="footer-grid footer-main-row">
            {/* Column 1: Official Logo + Introduction */}
            <div className="footer-brand-col">
              <Link to="/" aria-label="Noble College Home">
                <OfficialLogo onDark size="footer" />
              </Link>

              <p className="footer-intro-copy">
                Noble College of Arts and Science is a co-educational higher education institution
                in Palavanatham, Aruppukottai, dedicated to rural empowerment, employability, and
                academic discipline since 2018.
              </p>

              <div className="footer-badges-row">
                <span className="footer-cred-pill">MKU Affiliated</span>
                <span className="footer-cred-pill">ISO 9001:2015</span>
                <span className="footer-cred-pill">Est. 2018</span>
              </div>
            </div>

            {/* Columns 2, 3, 4: Quick Links, Academics, Admissions */}
            {FOOTER_LINK_COLUMNS.map((col) => (
              <nav key={col.heading} className="footer-col" aria-label={col.heading}>
                <h3 className="footer-col-title">{col.heading}</h3>
                <span className="footer-col-line" aria-hidden="true" />
                <ul className="footer-links">
                  {col.links.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to} className="footer-link-item">
                        <span>{item.label}</span>
                        <ArrowRight size={12} className="footer-link-arrow" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            {/* Column 5: Verified Contact Information */}
            <div className="footer-col footer-contact-col">
              <h3 className="footer-col-title">Contact Us</h3>
              <span className="footer-col-line" aria-hidden="true" />
              <ul className="footer-contact-list">
                <li>
                  <span className="footer-contact-row">
                    <MapPin size={15} strokeWidth={1.9} className="footer-contact-icon" aria-hidden="true" />
                    <span>{COLLEGE_INFO.addressFull}</span>
                  </span>
                </li>
                <li>
                  <a href={`tel:${COLLEGE_INFO.phones[0].tel}`} className="footer-contact-row">
                    <Phone size={14} strokeWidth={1.9} className="footer-contact-icon" aria-hidden="true" />
                    <span>{COLLEGE_INFO.phones[0].display}</span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${COLLEGE_INFO.phones[1].tel}`} className="footer-contact-row">
                    <Phone size={14} strokeWidth={1.9} className="footer-contact-icon" aria-hidden="true" />
                    <span>{COLLEGE_INFO.phones[1].display}</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${COLLEGE_INFO.email}`} className="footer-contact-row">
                    <Mail size={14} strokeWidth={1.9} className="footer-contact-icon" aria-hidden="true" />
                    <span>{COLLEGE_INFO.email}</span>
                  </a>
                </li>
                <li>
                  <span className="footer-contact-row">
                    <Clock size={14} strokeWidth={1.9} className="footer-contact-icon" aria-hidden="true" />
                    <span>{COLLEGE_INFO.hours}</span>
                  </span>
                </li>
              </ul>

              <div className="footer-channel-pills" aria-label="Direct Communication Channels">
                <a
                  href={`mailto:${COLLEGE_INFO.email}`}
                  className="footer-circle-btn"
                  aria-label="Email Noble College Office"
                  title={COLLEGE_INFO.email}
                >
                  <Mail size={15} strokeWidth={1.9} aria-hidden="true" />
                </a>
                <a
                  href={`tel:${COLLEGE_INFO.phones[0].tel}`}
                  className="footer-circle-btn"
                  aria-label={`Call ${COLLEGE_INFO.phones[0].display}`}
                  title={COLLEGE_INFO.phones[0].display}
                >
                  <Phone size={15} strokeWidth={1.9} aria-hidden="true" />
                </a>
                <a
                  href={COLLEGE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-circle-btn"
                  aria-label="Open Campus Location on Google Maps"
                  title="Campus Map"
                >
                  <MapPin size={15} strokeWidth={1.9} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Institutional & Copyright Bar */}
      <div className="footer-bottom-bar">
        <div className="container">
          <div className="footer-bottom-flex">
            <span className="footer-bottom-copy">
              &copy; {currentYear} {COLLEGE_INFO.fullName}, Palavanatham, Aruppukottai. All rights
              reserved. &bull; {COLLEGE_INFO.affiliation}
            </span>

            <div className="footer-bottom-right">
              <nav className="footer-legal-nav" aria-label="Institutional disclosures and policies">
                {FOOTER_INSTITUTIONAL_LINKS.map((item) => (
                  <Link key={item.to} to={item.to} className="footer-legal-link">
                    {item.label}
                  </Link>
                ))}
              </nav>
              <button
                type="button"
                onClick={handleBackToTop}
                className="footer-back-top"
                aria-label="Scroll back to top of page"
              >
                <span>Top</span>
                <ArrowUp size={13} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
