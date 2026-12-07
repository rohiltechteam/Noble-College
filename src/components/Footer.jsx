import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { COLLEGE_INFO } from '../data/collegeData';
import { FOOTER_INSTITUTIONAL_LINKS, FOOTER_LINK_COLUMNS } from '../data/navigationData';
import { runFooterAnimations } from '../animations/footerAnimations';

/**
 * Full-width two-band Scenic Campus Panorama Footer matching the reference composition:
 * - Section A (~82% height): Illustrated layered ridge & campus landmark skyline silhouette
 *   over Noble College Navy/Deep Teal palette with 1 horizontal desktop row holding 3 underlined
 *   link columns, centered circular outline quick-access icons, and right-aligned contact info.
 * - Section B (~18% height): Dedicated dark Navy bottom strip with top divider, Noble College
 *   crest & copyright on the left, and verified institutional disclosures on the right.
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
      {/* SECTION A: FULL-WIDTH SCENIC ILLUSTRATED CAMPUS PANORAMA (~82% HEIGHT) */}
      <div className="footer-scenic-band">
        {/* Multi-Layer Original Illustrated Landscape (Atmospheric Hills, Campus Pavilion & Grove) */}
        <div className="footer-scenic-backdrop" aria-hidden="true">
          <div className="footer-scenic-sky" />
          <svg
            className="footer-scenic-svg"
            viewBox="0 0 1440 460"
            preserveAspectRatio="xMidYMax slice"
            fill="none"
          >
            {/* Layer 1: Farthest Misty Horizon Ridges */}
            <g className="footer-layer-far">
              <path
                d="M0 245 L95 190 L215 212 L345 148 L470 198 L615 126 L732 68 L848 134 L985 162 L1115 112 L1245 168 L1365 135 L1440 165 L1440 460 L0 460 Z"
                className="footer-ridge-far"
              />
            </g>

            {/* Layer 2: Midground Coastal & Virudhunagar Hills */}
            <g className="footer-layer-mid">
              <path
                d="M0 275 L72 238 L165 256 L275 195 L380 232 L510 176 L640 218 L758 188 L885 224 L1035 182 L1170 216 L1305 178 L1440 220 L1440 460 L0 460 Z"
                className="footer-ridge-mid"
              />
              {/* Soaring Birds ("FLY HIGH" Institutional Motif) */}
              <path
                d="M808 138 Q814 132 820 138 Q826 132 832 138 M846 128 Q851 123 856 128 Q861 123 866 128 M878 144 Q882 140 886 144 Q890 140 894 144"
                stroke="#071330"
                strokeOpacity="0.46"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
            </g>

            {/* Layer 3: Iconic Central Campus Clock-Tower & Academic Cupola Silhouette */}
            <g className="footer-layer-landmark">
              <g className="footer-landmark-fill">
                {/* Spire Finial & Lantern Roof */}
                <path d="M720 82 L720 100" stroke="#07313D" strokeWidth="2.6" strokeLinecap="round" />
                <polygon points="720,96 672,126 768,126" />
                <rect x="686" y="126" width="68" height="22" rx="2" />
                {/* Arched Colonnade Windows in Cupola */}
                <rect x="698" y="131" width="12" height="12" rx="6" fill="rgba(126, 212, 216, 0.34)" />
                <rect x="715" y="131" width="10" height="12" rx="5" fill="rgba(126, 212, 216, 0.48)" />
                <rect x="730" y="131" width="12" height="12" rx="6" fill="rgba(126, 212, 216, 0.34)" />
                {/* Architectural Truss & Supporting Pillars */}
                <rect x="684" y="148" width="72" height="6" />
                <path
                  d="M694 154 L676 318 M746 154 L764 318 M708 154 L708 318 M732 154 L732 318 M691 190 L749 190 M686 228 L754 228 M682 268 L758 268 M694 154 L746 190 M746 154 L694 190 M690 190 L750 228 M750 190 L690 228 M685 228 L755 268 M755 228 L685 268"
                  stroke="#072D38"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                {/* Campus Gate Wire Connecting Side Grove */}
                <path
                  d="M768 142 Q845 205 942 222 M942 212 L942 325"
                  stroke="#072D38"
                  strokeWidth="2"
                  fill="none"
                />
              </g>
            </g>

            {/* Layer 4: Layered Treeline Silhouette Band */}
            <g className="footer-layer-trees">
              <path
                d="M0 320 L18 272 L32 308 L52 246 L70 302 L94 260 L114 312 L138 238 L162 302 L188 264 L212 314 L236 250 L258 296 L284 228 L308 298 L334 256 L360 308 L388 242 L416 300 L444 266 L468 310 L495 244 L522 298 L548 268 L576 306 L602 252 L628 302 L658 272 L684 312 L714 268 L742 306 L772 260 L800 308 L828 248 L856 302 L884 262 L914 308 L942 244 L970 298 L998 258 L1026 304 L1054 236 L1082 296 L1110 256 L1138 308 L1168 248 L1196 300 L1226 260 L1254 306 L1284 234 L1312 298 L1342 252 L1370 304 L1398 242 L1422 294 L1440 278 L1440 460 L0 460 Z"
                className="footer-trees-back"
              />
            </g>

            {/* Layer 5: Foreground Deep Evergreen Canopy Anchoring Text Contrast */}
            <g className="footer-layer-fore">
              <path
                d="M0 356 L22 288 L46 346 L74 268 L98 338 L130 282 L156 350 L188 294 L214 352 L248 276 L278 342 L310 292 L340 354 L374 286 L406 348 L438 298 L470 350 L504 280 L536 342 L570 304 L602 356 L638 286 L672 346 L706 296 L740 352 L776 274 L810 342 L846 298 L880 354 L916 282 L950 344 L986 294 L1022 352 L1056 278 L1092 344 L1128 300 L1164 354 L1200 286 L1236 346 L1272 296 L1308 352 L1344 276 L1378 342 L1412 290 L1440 338 L1440 460 L0 460 Z"
                fill="#071330"
              />
            </g>
          </svg>
          <div className="footer-scenic-scrim" />
        </div>

        {/* MAIN FOOTER CONTENT IN ONE HORIZONTAL DESKTOP ROW */}
        <div className="container footer-scenic-inner">
          <div className="footer-main-row">
            {/* LEFT: THREE COMPACT UNDERLINED LINK COLUMNS */}
            <nav className="footer-link-groups" aria-label="Footer navigation">
              {FOOTER_LINK_COLUMNS.map((col) => (
                <div key={col.heading} className="footer-col">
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
                </div>
              ))}
            </nav>

            {/* CENTER: CIRCULAR OUTLINE QUICK-ACCESS / CONTACT BUTTONS */}
            <div
              className="footer-circle-group"
              aria-label="Verified direct institutional communication channels"
            >
              <a
                href={`mailto:${COLLEGE_INFO.email}`}
                className="footer-circle-btn"
                aria-label="Email Noble College Admissions & Office"
                title={COLLEGE_INFO.email}
              >
                <svg className="footer-circle-svg" viewBox="0 0 46 46" aria-hidden="true">
                  <circle className="footer-circle-ring" cx="23" cy="23" r="21.5" />
                </svg>
                <Mail size={16} strokeWidth={1.85} aria-hidden="true" />
              </a>

              <a
                href={`tel:${COLLEGE_INFO.phones[0].tel}`}
                className="footer-circle-btn"
                aria-label={`Call Noble College Office ${COLLEGE_INFO.phones[0].display}`}
                title={COLLEGE_INFO.phones[0].display}
              >
                <svg className="footer-circle-svg" viewBox="0 0 46 46" aria-hidden="true">
                  <circle className="footer-circle-ring" cx="23" cy="23" r="21.5" />
                </svg>
                <Phone size={16} strokeWidth={1.85} aria-hidden="true" />
              </a>

              <a
                href={COLLEGE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-circle-btn"
                aria-label="Open Noble College Campus Location on Google Maps"
                title="Palavanatham Campus Map"
              >
                <svg className="footer-circle-svg" viewBox="0 0 46 46" aria-hidden="true">
                  <circle className="footer-circle-ring" cx="23" cy="23" r="21.5" />
                </svg>
                <MapPin size={16} strokeWidth={1.85} aria-hidden="true" />
              </a>
            </div>

            {/* RIGHT: RIGHT-ALIGNED NOBLE COLLEGE CONTACT INFORMATION */}
            <div className="footer-contact-block">
              <h3 className="footer-contact-brand">NOBLE COLLEGE</h3>
              <ul className="footer-contact-list">
                <li>
                  <span className="footer-contact-row">
                    <span>Palavanatham, Aruppukottai</span>
                    <MapPin size={13} strokeWidth={1.9} className="footer-contact-icon" aria-hidden="true" />
                  </span>
                </li>
                <li>
                  <span className="footer-contact-row">
                    <span>Virudhunagar, TN – 626004</span>
                    <span className="footer-contact-spacer" aria-hidden="true" />
                  </span>
                </li>
                <li>
                  <a href={`tel:${COLLEGE_INFO.phones[0].tel}`} className="footer-contact-row">
                    <span>tel.: {COLLEGE_INFO.phones[0].display}</span>
                    <Phone size={13} strokeWidth={1.9} className="footer-contact-icon" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${COLLEGE_INFO.email}`} className="footer-contact-row">
                    <span>email: {COLLEGE_INFO.email}</span>
                    <Mail size={13} strokeWidth={1.9} className="footer-contact-icon" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <Link to="/apply" className="footer-contact-row">
                    <span>Enquiry Portal: Apply Online</span>
                    <ArrowUpRight size={13} strokeWidth={1.9} className="footer-contact-icon" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION B: SEPARATE DARK BOTTOM INFORMATION BAR (~18% HEIGHT) */}
      <div className="footer-bottom-bar">
        <div className="container">
          <div className="footer-bottom-divider" aria-hidden="true" />
          <div className="footer-bottom-flex">
            {/* LEFT: CREST LOGO + COPYRIGHT */}
            <div className="footer-bottom-left">
              <Link to="/" className="footer-bottom-brand" aria-label="Noble College Home">
                <span className="footer-bottom-seal" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
                    <path
                      className="footer-seal-stroke"
                      d="M16 3L27 8V16C27 22.8 22.3 27.6 16 29.5C9.7 27.6 5 22.8 5 16V8L16 3Z"
                      stroke="currentColor"
                      strokeWidth="1.9"
                    />
                    <path
                      className="footer-seal-stroke"
                      d="M11 21V11L21 21V11"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="footer-bottom-name">
                  Noble<span className="footer-bottom-accent">College</span>
                </span>
              </Link>
              <span className="footer-bottom-copy">
                &copy; {currentYear} {COLLEGE_INFO.fullName}, Palavanatham. {COLLEGE_INFO.affiliationShort}.
              </span>
            </div>

            {/* RIGHT: VERIFIED INSTITUTIONAL DISCLOSURE & POLICY LINKS */}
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
