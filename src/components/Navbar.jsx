import { Fragment, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { COLLEGE_INFO } from '../data/collegeData';
import { PRIMARY_NAV_ITEMS, TOP_BAR_LINKS } from '../data/navigationData';
import ThemeToggle from './ThemeToggle';
import OfficialLogo from './OfficialLogo';
import '../styles/navbar.css';

/**
 * Institutional Navigation Architecture:
 * - Section A: Slim Maroon Top Information Bar (Address, Phones, Email + Institutional Links)
 * - Section B: Clean White Main Navigation Bar (Official Logo + 7 Links + Maroon Apply Now CTA)
 * - Motion `layoutId` active underline indicator & accessible Mega Menu panels
 * - Responsive Mobile Full-Screen Drawer with expandable sub-menus
 */
export default function Navbar() {
  const { pathname, hash } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [expandedMobileId, setExpandedMobileId] = useState(null);
  const closeTimerRef = useRef(null);

  const navItems = PRIMARY_NAV_ITEMS.filter((item) => !item.isCta);
  const applyItem = PRIMARY_NAV_ITEMS.find((item) => item.isCta);
  const activeMegaItem = navItems.find((item) => item.id === openMenuId && item.megaMenu);

  const isRouteActive = (item) => {
    if (item.id === 'gallery') {
      return pathname === '/campus-life' && hash === '#gallery';
    }
    if (item.id === 'campus') {
      if (pathname === '/campus-life' && hash === '#gallery') return false;
      return item.matchPaths.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
      );
    }
    if (item.path === '/') return pathname === '/';
    if (Array.isArray(item.matchPaths)) {
      return item.matchPaths.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
      );
    }
    return pathname === item.path || pathname.startsWith(`${item.path}/`);
  };

  useEffect(() => {
    setDrawerOpen(false);
    setOpenMenuId(null);
  }, [pathname, hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('is-locked', drawerOpen);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setOpenMenuId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('is-locked');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const scheduleCloseMenu = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenuId(null);
    }, 150);
  };

  const openMenu = (id) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setOpenMenuId(id);
  };

  return (
    <>
      {/* SECTION A — SLIM MAROON TOP INFORMATION BAR */}
      <div className="top-info-bar" role="region" aria-label="College Contact Information">
        <div className="container top-info-wrap">
          <div className="top-info-left">
            <span className="top-info-item top-info-address">
              <MapPin size={13} strokeWidth={2} aria-hidden="true" />
              <span>Palavanatham, Aruppukottai, TN – 626004</span>
            </span>
            <a href={`tel:${COLLEGE_INFO.phones[0].tel}`} className="top-info-item">
              <Phone size={12} strokeWidth={2} aria-hidden="true" />
              <span>{COLLEGE_INFO.phones[0].display}</span>
            </a>
            <a href={`mailto:${COLLEGE_INFO.email}`} className="top-info-item">
              <Mail size={12} strokeWidth={2} aria-hidden="true" />
              <span>{COLLEGE_INFO.email}</span>
            </a>
          </div>

          <nav className="top-info-right" aria-label="Quick Institutional Links">
            {TOP_BAR_LINKS.map((link, idx) => (
              <Fragment key={link.to}>
                {idx > 0 && (
                  <span className="top-info-sep" aria-hidden="true">
                    |
                  </span>
                )}
                <Link to={link.to} className="top-info-link">
                  {link.label}
                </Link>
              </Fragment>
            ))}
          </nav>
        </div>
      </div>

      {/* SECTION B — CLEAN WHITE MAIN NAVIGATION BAR */}
      <header
        className={`site-header${scrolled ? ' is-scrolled' : ''}`}
        onMouseLeave={scheduleCloseMenu}
      >
        <div className="container nav-wrap">
          <Link to="/" className="brand" aria-label="Noble College Home">
            <OfficialLogo size="nav" />
          </Link>

          <nav className="nav-desktop" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const active = isRouteActive(item);
              const hasMega = Boolean(item.megaMenu);
              const isMenuOpen = openMenuId === item.id;

              return (
                <div
                  key={item.id}
                  className="nav-item-wrap"
                  onMouseEnter={() => (hasMega ? openMenu(item.id) : setOpenMenuId(null))}
                >
                  <Link
                    to={item.path}
                    className={`nav-link${active ? ' is-active' : ''}${isMenuOpen ? ' is-menu-open' : ''}`}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setOpenMenuId(null)}
                  >
                    <span>{item.label}</span>
                    {hasMega && (
                      <ChevronDown size={13} strokeWidth={2.2} className="nav-chevron" aria-hidden="true" />
                    )}
                    {active && (
                      <motion.span
                        layoutId="navActivePill"
                        className="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                  {hasMega && (
                    <button
                      type="button"
                      className="nav-mega-sr-btn"
                      aria-expanded={isMenuOpen}
                      aria-label={`Toggle ${item.label} submenu`}
                      onClick={() => setOpenMenuId((prev) => (prev === item.id ? null : item.id))}
                    >
                      <ChevronDown size={12} strokeWidth={2.4} aria-hidden="true" />
                    </button>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="nav-tools">
            <ThemeToggle />

            {applyItem && (
              <Link
                to={applyItem.path}
                className="btn btn-primary nav-cta"
                aria-current={pathname === applyItem.path ? 'page' : undefined}
              >
                <span>{applyItem.label}</span>
                <span className="btn-arrow" aria-hidden="true">
                  <ArrowRight size={14} strokeWidth={2.2} />
                </span>
              </Link>
            )}

            <button
              type="button"
              className="mobile-toggle"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              <span className="mobile-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Desktop Mega Menu Panel */}
      <AnimatePresence>
        {activeMegaItem && (
          <motion.div
            key={activeMegaItem.id}
            className="megamenu-panel"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => openMenu(activeMegaItem.id)}
            onMouseLeave={scheduleCloseMenu}
            role="region"
            aria-label={`${activeMegaItem.label} menu`}
          >
            <div className="container megamenu-grid">
              <div className="megamenu-featured">
                <span className="megamenu-eyebrow">{activeMegaItem.megaMenu.eyebrow}</span>
                <h2 className="megamenu-featured-title">{activeMegaItem.megaMenu.featured.title}</h2>
                <p className="megamenu-featured-desc">
                  {activeMegaItem.megaMenu.featured.summary}
                </p>
                <div>
                  <Link
                    to={activeMegaItem.megaMenu.featured.to}
                    className="btn btn-light"
                    style={{ padding: '9px 16px', fontSize: '0.8rem' }}
                    onClick={() => setOpenMenuId(null)}
                  >
                    <span>{activeMegaItem.megaMenu.featured.cta}</span>
                    <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {activeMegaItem.megaMenu.columns.map((col, colIdx) => (
                <motion.div
                  key={col.heading}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: 0.04 + colIdx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="megamenu-col-head">{col.heading}</div>
                  <div className="megamenu-links">
                    {col.links.map((sub, linkIdx) => (
                      <motion.div
                        key={sub.to}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: 0.05 + colIdx * 0.04 + linkIdx * 0.03 }}
                      >
                        <Link
                          to={sub.to}
                          className="megamenu-link"
                          onClick={() => setOpenMenuId(null)}
                        >
                          <span>
                            <span className="megamenu-link-title">{sub.label}</span>
                            <span className="megamenu-link-desc">{sub.desc}</span>
                          </span>
                          <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Full-Screen Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="mobile-drawer"
            className="mobile-drawer"
            initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.92 }}
            animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
            exit={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.92 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav aria-label="Mobile Navigation">
              <ul className="mobile-drawer-list">
                {PRIMARY_NAV_ITEMS.map((item, idx) => {
                  const active = isRouteActive(item);
                  const hasSub = Boolean(item.megaMenu);
                  const subExpanded = expandedMobileId === item.id;
                  const subLinks = hasSub
                    ? item.megaMenu.columns.flatMap((col) => col.links)
                    : [];

                  return (
                    <motion.li
                      key={item.id}
                      className="mobile-link-row"
                      initial={{ y: 14, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        delay: 0.04 + idx * 0.025,
                        duration: 0.3,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <div className="mobile-link-header">
                        <Link
                          to={item.path}
                          className={`mobile-link${active ? ' is-active' : ''}`}
                          onClick={() => setDrawerOpen(false)}
                        >
                          <span>{item.label}</span>
                          <span className="mobile-link-num">{item.num}</span>
                        </Link>
                        {hasSub && (
                          <button
                            type="button"
                            className="mobile-sub-toggle"
                            aria-expanded={subExpanded}
                            aria-label={`Expand ${item.label} links`}
                            onClick={() =>
                              setExpandedMobileId((prev) => (prev === item.id ? null : item.id))
                            }
                          >
                            <ChevronDown
                              size={16}
                              style={{
                                transform: subExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                                transition: 'transform 0.25s ease',
                              }}
                            />
                          </button>
                        )}
                      </div>

                      <AnimatePresence initial={false}>
                        {hasSub && subExpanded && (
                          <motion.div
                            className="mobile-sub-links"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                            style={{ overflow: 'hidden' }}
                          >
                            {subLinks.map((sub) => (
                              <Link
                                key={sub.to}
                                to={sub.to}
                                className="mobile-sub-link"
                                onClick={() => setDrawerOpen(false)}
                              >
                                {sub.label} &rarr;
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="mobile-drawer-footer">
              <div>{COLLEGE_INFO.addressFull}</div>
              <div>
                <a href={`tel:${COLLEGE_INFO.phones[0].tel}`}>{COLLEGE_INFO.phones[0].display}</a>
                {' / '}
                <a href={`tel:${COLLEGE_INFO.phones[1].tel}`}>{COLLEGE_INFO.phones[1].display}</a>
              </div>
              <Link
                to="/apply"
                className="btn btn-light"
                onClick={() => setDrawerOpen(false)}
              >
                <span>Apply Now (Admission Enquiry)</span>
                <ArrowRight size={15} strokeWidth={2} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
