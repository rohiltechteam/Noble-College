import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { COLLEGE_INFO } from '../data/collegeData';
import { runFormsAnimations } from '../animations/formsAnimations';
import { useToast } from '../components/Toast';
import SplitText from '../components/SplitText';
import PageTransition from '../components/PageTransition';
import OptimizedImage from '../components/OptimizedImage';
import MagneticButton from '../components/MagneticButton';
import ContactJourneyTrail from '../components/ContactJourneyTrail';
import '../styles/contact.css';

const ENQUIRY_CATEGORIES = [
  'Admissions',
  'Academics',
  'General Enquiry',
  'Other',
];

const CONTACT_FAQS = [
  {
    q: 'Where is Noble College located?',
    a: 'Noble College of Arts and Science is situated at Palavanatham, Aruppukottai Taluk, Virudhunagar District, Tamil Nadu – 626004.',
  },
  {
    q: 'How can I enquire about admissions?',
    a: 'Prospective students and parents may use the Enquiry Studio on this page, complete the guided Apply Now enquiry builder (/apply), call our College Office (+91 76049 41838 or +91 63833 34110), or write to noblecoasw2018@gmail.com.',
  },
  {
    q: 'How can I find information about academic programmes?',
    a: 'All 14 Undergraduate (B.A., B.Sc., B.Com.) and Postgraduate (M.A., M.Sc., M.Com.) frameworks affiliated to Madurai Kamaraj University are listed on the Academics page (/academics).',
  },
  {
    q: 'Where can I find department details?',
    a: 'Visit the Departments directory (/departments) to review Arts & Humanities, Science & Technology, Commerce & Management, and Competitive Coaching & Vocational units.',
  },
  {
    q: 'How can I access institutional downloads and disclosures?',
    a: 'Calendars, brochures, syllabi, and forms are organized under Downloads (/downloads), while statutory committees, NIRF / RTI references, and verification entries are published on Disclosures (/research-achievements#disclosures).',
  },
  {
    q: 'How can I contact the college for general enquiries?',
    a: 'Select "General Enquiry" in the Enquiry Studio above to prepare a validated message for our College Office, or call our official desk lines Monday to Saturday, 9:30 AM – 3:30 PM (Sunday Closed).',
  },
];

/**
 * Validates Indian mobile numbers (10 digits starting 6-9 with optional +91/91/0)
 * as well as valid STD landlines (leading 0 + 9-10 digits).
 */
function isValidIndianPhone(raw) {
  const cleaned = raw.replace(/[\s\-().]/g, '');
  return /^(?:(?:\+91|91|0)?[6-9]\d{9}|0[1-9]\d{8,9})$/.test(cleaned);
}

export default function Contact() {
  const pageRef = useRef(null);
  const { showToast } = useToast();

  const [openFaq, setOpenFaq] = useState(0);
  const [preparedDraft, setPreparedDraft] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    category: 'Admissions',
    subject: '',
    message: '',
  });

  useEffect(() => {
    document.title = 'Contact Noble College — Institutional Dialogue, Directions & Enquiries';
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      runFormsAnimations(pageRef.current);
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const handleCopy = async (text, label = text) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied to clipboard: ${label}`);
    } catch {
      showToast('Clipboard permission unavailable in this browser.');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    const { fullName, email, phone, category, subject, message } = formData;

    if (!fullName.trim() || fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!phone.trim() || !isValidIndianPhone(phone)) {
      errors.phone = 'Enter a valid 10-digit Indian mobile number (e.g., +91 76049 41838).';
    }
    if (!subject.trim()) {
      errors.subject = 'Please specify a short subject for your enquiry.';
    }
    if (!message.trim() || message.trim().length < 10) {
      errors.message = 'Please enter your message (at least 10 characters).';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      showToast('Please review the highlighted form fields before continuing.');
      return;
    }

    const mailSubject = `Noble College [${category}] — ${subject.trim()}`;
    const bodyLines = [
      `Enquiry Category: ${category}`,
      `Full Name: ${fullName.trim()}`,
      `Email Address: ${email.trim()}`,
      `Phone Number: ${phone.trim()}`,
      `Subject: ${subject.trim()}`,
      '',
      'Message:',
      message.trim(),
    ];
    const bodyText = bodyLines.join('\n');
    const mailtoHref = `mailto:${COLLEGE_INFO.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(bodyText)}`;

    setFieldErrors({});
    setPreparedDraft({
      name: fullName.trim(),
      category,
      mailtoHref,
      plainText: `${mailSubject}\n\n${bodyText}`,
    });
    showToast('Enquiry validated and ready to send via your email client or clipboard.');
  };

  return (
    <PageTransition>
      <div ref={pageRef} className="ce-page-root">
        {/* 1. CINEMATIC FULL-BLEED CONTACT HERO */}
        <section className="ce-hero" aria-labelledby="contact-hero-title">
          <div className="ce-hero-frame">
            <div className="ce-hero-bg-wrap" aria-hidden="true">
              <OptimizedImage
                name="hero-campus"
                alt=""
                className="ce-hero-bg-img"
                width={1376}
                height={768}
                sizes="100vw"
                priority
              />
              <div className="ce-hero-scrim" />
            </div>

            <div className="container ce-hero-grid">
              <div className="ce-hero-copy">
                <nav className="ce-hero-breadcrumb" aria-label="Breadcrumb">
                  <Link to="/">Home</Link>
                  <span>/</span>
                  <span aria-current="page">Contact</span>
                </nav>

                <h1 id="contact-hero-title" className="ce-hero-title">
                  <SplitText
                    mode="words"
                    highlightUnderline={false}
                    segments={["Let's ", { text: 'Connect.', em: true }]}
                  />
                </h1>

                <p className="ce-hero-sub">
                  Your Journey at Noble Begins Here.
                </p>

                <svg
                  className="ce-hero-svg-rule"
                  viewBox="0 0 280 8"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    className="ce-hero-svg-path"
                    d="M2 4 C 72 1, 185 7, 278 4"
                    stroke="#F7D9DE"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>

                <p className="ce-hero-lead">
                  Prospective students, parents, and campus visitors are welcome to reach our
                  Palavanatham office for admissions, academic enquiries, and campus directions.
                </p>
              </div>

              <div className="ce-hero-inset-stage" aria-hidden="true">
                <div className="ce-hero-inset-frame">
                  <OptimizedImage
                    name="about-campus"
                    alt=""
                    width={1408}
                    height={768}
                    sizes="(max-width: 960px) 60vw, 26vw"
                    priority
                  />
                </div>
                <span className="ce-hero-inset-tag">Palavanatham • Est. 2018</span>
              </div>
            </div>

            <button
              type="button"
              className="ce-scroll-cue"
              aria-label="Scroll to introduction section"
              onClick={() =>
                document.getElementById('contact-intro')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              <span className="ce-scroll-cue-label">Scroll</span>
              <span className="ce-scroll-cue-line" aria-hidden="true" />
              <ArrowDown size={13} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* 2. ASYMMETRIC INSTITUTIONAL INTRODUCTION */}
        <section
          id="contact-intro"
          className="ce-intro-band band-neutral"
          aria-labelledby="intro-section-title"
        >
          <div className="container ce-intro-grid">
            <div className="ce-intro-copy">
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>WE ARE HERE TO HELP</span>
              </div>

              <h2 id="intro-section-title" className="ce-intro-title">
                <SplitText
                  mode="words"
                  highlightUnderline={false}
                  segments={['Every Great Journey Starts With a ', { text: 'Conversation.', em: true }]}
                />
              </h2>

              <p className="ce-intro-p ce-stagger-txt">
                Noble College welcomes direct enquiries from prospective applicants, parents, current
                students, and institutional visitors seeking clarity before their next academic step.
              </p>

              <p className="ce-intro-p ce-intro-p--secondary ce-stagger-txt">
                Our Palavanatham campus office facilitates clear academic and admission-related
                guidance across our Madurai Kamaraj University degree frameworks.
              </p>
            </div>

            <div className="ce-intro-visual">
              <svg
                className="ce-intro-svg-connector"
                viewBox="0 0 220 120"
                fill="none"
                aria-hidden="true"
              >
                <path
                  className="ce-intro-svg-path"
                  d="M6 16 C 95 16, 120 104, 212 104"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>

              <div className="ce-intro-main-frame">
                <OptimizedImage
                  name="student-life"
                  alt="Students engaged in outdoor discussion across the Noble College campus"
                  className="ce-intro-main-img"
                  width={1200}
                  height={896}
                  sizes="(max-width: 960px) 92vw, 38vw"
                />
              </div>

              <div className="ce-intro-overlap-frame">
                <OptimizedImage
                  name="infrastructure-hall"
                  alt="ICT-enabled lecture hall inside Noble College"
                  width={1376}
                  height={768}
                  sizes="(max-width: 960px) 60vw, 24vw"
                />
              </div>

              <span className="ce-intro-verified-label">
                {COLLEGE_INFO.affiliationShort} • {COLLEGE_INFO.certificationShort}
              </span>
            </div>
          </div>
        </section>

        {/* 3. ASYMMETRIC HORIZONTAL EDITORIAL CONTACT DIRECTORY */}
        <section className="ce-channels-band band-surface" aria-labelledby="channels-title">
          <div className="container">
            <h2 id="channels-title" className="sr-only">
              Official Contact Channels
            </h2>

            <div className="ce-channels-grid">
              {/* 01 / Visit the Campus */}
              <article className="ce-channel-item ce-channel-item--tall">
                <div className="ce-channel-top">
                  <span className="ce-channel-num">01</span>
                  <MapPin size={19} strokeWidth={1.75} className="ce-channel-icon" aria-hidden="true" />
                </div>
                <svg className="ce-channel-line" viewBox="0 0 260 6" fill="none" aria-hidden="true">
                  <line x1="0" y1="3" x2="260" y2="3" stroke="currentColor" strokeWidth="1.5" />
                </svg>
                <h3 className="ce-channel-title">Visit the Campus</h3>
                <p className="ce-channel-val">{COLLEGE_INFO.addressFull}</p>
                <div className="ce-channel-actions">
                  <a
                    href={COLLEGE_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ce-channel-cta"
                  >
                    <span>Get Directions</span>
                    <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="ce-copy-link"
                    onClick={() => handleCopy(COLLEGE_INFO.addressCopy, 'Campus Address')}
                  >
                    Copy Address
                  </button>
                </div>
              </article>

              {/* 02 / Speak With Us */}
              <article className="ce-channel-item ce-channel-item--offset">
                <div className="ce-channel-top">
                  <span className="ce-channel-num">02</span>
                  <Phone size={19} strokeWidth={1.75} className="ce-channel-icon" aria-hidden="true" />
                </div>
                <svg className="ce-channel-line" viewBox="0 0 260 6" fill="none" aria-hidden="true">
                  <line x1="0" y1="3" x2="260" y2="3" stroke="currentColor" strokeWidth="1.5" />
                </svg>
                <h3 className="ce-channel-title">Speak With Us</h3>
                <div className="ce-channel-val ce-channel-phones">
                  {COLLEGE_INFO.phones.map((phone) => (
                    <a key={phone.tel} href={`tel:${phone.tel}`} className="ce-phone-anchor">
                      <span>{phone.display}</span>
                      <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                    </a>
                  ))}
                </div>
                <p className="ce-channel-hours">
                  <Clock size={13} strokeWidth={1.8} aria-hidden="true" />
                  <span>
                    {COLLEGE_INFO.hours} &bull; {COLLEGE_INFO.sundayHours}
                  </span>
                </p>
              </article>

              {/* 03 / Write to Us */}
              <article className="ce-channel-item">
                <div className="ce-channel-top">
                  <span className="ce-channel-num">03</span>
                  <Mail size={19} strokeWidth={1.75} className="ce-channel-icon" aria-hidden="true" />
                </div>
                <svg className="ce-channel-line" viewBox="0 0 260 6" fill="none" aria-hidden="true">
                  <line x1="0" y1="3" x2="260" y2="3" stroke="currentColor" strokeWidth="1.5" />
                </svg>
                <h3 className="ce-channel-title">Write to Us</h3>
                <p className="ce-channel-val">
                  <a href={`mailto:${COLLEGE_INFO.email}`} className="ce-mail-anchor">
                    {COLLEGE_INFO.email}
                  </a>
                </p>
                <div className="ce-channel-actions">
                  <a href={`mailto:${COLLEGE_INFO.email}`} className="ce-channel-cta">
                    <span>Open Mail</span>
                    <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="ce-copy-link"
                    onClick={() => handleCopy(COLLEGE_INFO.email, 'Official Email')}
                  >
                    <Copy size={12} aria-hidden="true" />
                    <span>Copy Email</span>
                  </button>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 4. CINEMATIC SCROLL-DRIVEN CONTACT JOURNEY (SVG PATH) */}
        <ContactJourneyTrail />

        {/* 5. CONTACT ENQUIRY STUDIO */}
        <section
          id="enquiry-studio"
          className="ce-studio-band band-neutral"
          aria-labelledby="studio-title"
        >
          <div className="container ce-studio-grid">
            {/* Left Guidance Column */}
            <div className="ce-studio-left">
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>Direct Enquiry Studio</span>
              </div>
              <h2 id="studio-title" className="ce-studio-title">
                <SplitText
                  mode="words"
                  highlightUnderline={false}
                  segments={['Tell Us How We Can ', { text: 'Help.', em: true }]}
                />
              </h2>
              <p className="ce-studio-desc">
                Validate your message below to generate a ready-to-dispatch enquiry directly for{' '}
                <a href={`mailto:${COLLEGE_INFO.email}`} className="ce-inline-link">
                  {COLLEGE_INFO.email}
                </a>
                . No automated server transmission happens behind the scenes.
              </p>

              <div className="ce-studio-photo">
                <OptimizedImage
                  name="infrastructure-hall"
                  alt="Noble College seminar hall supporting student consultations and events"
                  width={1376}
                  height={768}
                  sizes="(max-width: 960px) 92vw, 38vw"
                />
              </div>

              <ul className="ce-studio-guidance" aria-label="Enquiry guidance desks">
                <li>
                  <strong>Admissions Enquiries</strong>
                  <span>UG (B.A., B.Sc., B.Com.) &amp; PG (M.A., M.Sc., M.Com.) guidance</span>
                </li>
                <li>
                  <strong>Academic Enquiries</strong>
                  <span>Department stream queries, library facilities, and syllabus details</span>
                </li>
                <li>
                  <strong>General Institutional Enquiries</strong>
                  <span>Campus visits, club initiatives, and administrative coordination</span>
                </li>
              </ul>
            </div>

            {/* Right Framed Studio Form with Animated SVG Border Draw */}
            <div className="ce-studio-form-wrap">
              <svg
                className="ce-form-border-svg"
                viewBox="0 0 600 700"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <rect
                  className="ce-form-border-rect"
                  x="1"
                  y="1"
                  width="598"
                  height="698"
                  rx="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              <form className="ce-studio-form" onSubmit={handleSubmit} noValidate>
                <div className="form-grid-2">
                  <div className="form-field">
                    <label htmlFor="ce-full-name">Full Name *</label>
                    <input
                      id="ce-full-name"
                      type="text"
                      name="fullName"
                      required
                      placeholder="Your full name"
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      aria-describedby={fieldErrors.fullName ? 'err-fullName' : undefined}
                      value={formData.fullName}
                      onChange={handleChange}
                    />
                    {fieldErrors.fullName && (
                      <span id="err-fullName" className="ce-field-error" role="alert">
                        {fieldErrors.fullName}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="ce-email">Email Address *</label>
                    <input
                      id="ce-email"
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'err-email' : undefined}
                      value={formData.email}
                      onChange={handleChange}
                    />
                    {fieldErrors.email && (
                      <span id="err-email" className="ce-field-error" role="alert">
                        {fieldErrors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-field">
                    <label htmlFor="ce-phone">Phone Number *</label>
                    <input
                      id="ce-phone"
                      type="tel"
                      name="phone"
                      required
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={fieldErrors.phone ? 'err-phone' : undefined}
                      value={formData.phone}
                      onChange={handleChange}
                    />
                    {fieldErrors.phone && (
                      <span id="err-phone" className="ce-field-error" role="alert">
                        {fieldErrors.phone}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="ce-category">Enquiry Category *</label>
                    <select
                      id="ce-category"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                    >
                      {ENQUIRY_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="ce-subject">Subject *</label>
                  <input
                    id="ce-subject"
                    type="text"
                    name="subject"
                    required
                    placeholder="Concise summary of your enquiry"
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={fieldErrors.subject ? 'err-subject' : undefined}
                    value={formData.subject}
                    onChange={handleChange}
                  />
                  {fieldErrors.subject && (
                    <span id="err-subject" className="ce-field-error" role="alert">
                      {fieldErrors.subject}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="ce-message">Message *</label>
                  <textarea
                    id="ce-message"
                    name="message"
                    required
                    placeholder="Share your questions regarding admissions, courses, or campus visits..."
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'err-message' : undefined}
                    value={formData.message}
                    onChange={handleChange}
                  />
                  {fieldErrors.message && (
                    <span id="err-message" className="ce-field-error" role="alert">
                      {fieldErrors.message}
                    </span>
                  )}
                </div>

                <div className="ce-studio-submit-row">
                  <MagneticButton>
                    <button type="submit" className="btn btn-teal">
                      <span>Prepare Enquiry Message</span>
                      <span className="btn-arrow" aria-hidden="true">
                        <ArrowRight size={16} strokeWidth={2} />
                      </span>
                    </button>
                  </MagneticButton>
                  <span className="ce-studio-disclaimer">
                    Validates fields locally &bull; Ready to send via {COLLEGE_INFO.email}
                  </span>
                </div>

                <AnimatePresence>
                  {preparedDraft && (
                    <motion.div
                      role="status"
                      aria-live="polite"
                      className="ce-draft-box"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="ce-draft-top">
                        <CheckCircle2 size={18} aria-hidden="true" />
                        <span>
                          Enquiry Ready to Send ({preparedDraft.category}) — {preparedDraft.name}
                        </span>
                      </div>
                      <p className="ce-draft-copy">
                        Because this static application has no mail server, launch your email client
                        below or copy the formatted message to dispatch through our official channel.
                      </p>
                      <div className="ce-draft-actions">
                        <a href={preparedDraft.mailtoHref} className="btn btn-light ce-draft-btn">
                          <Mail size={14} aria-hidden="true" />
                          <span>Send via Email App</span>
                        </a>
                        <button
                          type="button"
                          className="btn btn-outline-brand ce-draft-btn"
                          onClick={() => handleCopy(preparedDraft.plainText, 'Enquiry Draft')}
                        >
                          <Copy size={14} aria-hidden="true" />
                          <span>Copy Enquiry</span>
                        </button>
                        <a
                          href={`tel:${COLLEGE_INFO.phones[0].tel}`}
                          className="btn btn-outline-brand ce-draft-btn"
                        >
                          <Phone size={14} aria-hidden="true" />
                          <span>Call Office</span>
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </div>
        </section>

        {/* 6. CAMPUS LOCATION EXPERIENCE */}
        <section className="ce-location-band band-surface" aria-labelledby="location-title">
          <div className="container">
            <div className="ce-location-head">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-bar" aria-hidden="true" />
                  <span>Campus Location</span>
                </div>
                <h2 id="location-title" className="ce-location-title">
                  <SplitText
                    mode="words"
                    highlightUnderline={false}
                    segments={['Find Your Way to ', { text: 'Noble.', em: true }]}
                  />
                </h2>
              </div>

              <svg className="ce-route-svg" viewBox="0 0 320 28" fill="none" aria-hidden="true">
                <circle cx="8" cy="14" r="5" stroke="currentColor" strokeWidth="2" />
                <path
                  className="ce-route-path"
                  d="M16 14 C 95 2, 225 26, 304 14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="310" cy="14" r="6" fill="currentColor" />
              </svg>
            </div>

            <div className="ce-location-stage">
              <div className="ce-location-map-wrap">
                <iframe
                  title="Google Map of Noble College at Palavanatham, Aruppukottai Taluk, Virudhunagar 626004"
                  className="map-iframe"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={COLLEGE_INFO.mapsEmbedUrl}
                />
              </div>

              <aside className="ce-location-card">
                <div className="ce-location-thumb">
                  <OptimizedImage
                    name="campus-entrance-gate"
                    alt="Main entrance gate and tree-lined campus approach at Noble College, Palavanatham, Aruppukottai"
                    width={1408}
                    height={1056}
                    sizes="(max-width: 960px) 84vw, 28vw"
                  />
                </div>
                <div className="ce-location-card-body">
                  <div className="ce-location-marker-tag">
                    <MapPin size={14} aria-hidden="true" />
                    <span>Palavanatham, Virudhunagar</span>
                  </div>
                  <p className="ce-location-address">{COLLEGE_INFO.addressFull}</p>
                  <p className="ce-location-hours">
                    {COLLEGE_INFO.hours} &bull; {COLLEGE_INFO.sundayHours}
                  </p>
                  <a
                    href={COLLEGE_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-teal ce-directions-btn"
                  >
                    <Navigation size={15} strokeWidth={2} aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 7. EDITORIAL FAQ SECTION */}
        <section className="ce-faq-band band-neutral" aria-labelledby="faq-title">
          <div className="container ce-faq-grid">
            <div className="ce-faq-left">
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>Information Index</span>
              </div>
              <h2 id="faq-title" className="ce-faq-title">
                <SplitText
                  mode="words"
                  highlightUnderline={false}
                  segments={['A Few Things You May Want to ', { text: 'Know.', em: true }]}
                />
              </h2>
              <div className="ce-faq-photo">
                <OptimizedImage
                  name="about-campus"
                  alt="Students studying in the sunlit hall at Noble College"
                  className="ce-faq-photo-img"
                  width={1408}
                  height={768}
                  sizes="(max-width: 960px) 92vw, 34vw"
                />
              </div>
            </div>

            <div className="ce-faq-list">
              {CONTACT_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                const panelId = `ce-faq-panel-${idx}`;
                const btnId = `ce-faq-btn-${idx}`;
                return (
                  <div key={item.q} className={`ce-faq-item${isOpen ? ' is-open' : ''}`}>
                    <button
                      id={btnId}
                      type="button"
                      className="ce-faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span className="ce-faq-num">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="ce-faq-q">{item.q}</span>
                      <svg className="ce-faq-cross" viewBox="0 0 20 20" aria-hidden="true">
                        <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="1.8" />
                        <line
                          className="ce-faq-cross-v"
                          x1="10"
                          y1="3"
                          x2="10"
                          y2="17"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        />
                      </svg>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={btnId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          style={{ overflow: 'hidden' }}
                        >
                          <p className="ce-faq-a">{item.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. FINAL CINEMATIC CLOSING CTA */}
        <section className="ce-closing-band" aria-labelledby="closing-cta-title">
          <div className="ce-closing-bg" aria-hidden="true">
            <OptimizedImage
              name="student-life"
              alt=""
              className="ce-closing-bg-img"
              width={1200}
              height={896}
              sizes="100vw"
            />
            <div className="ce-closing-scrim" />
          </div>

          <div className="container ce-closing-grid">
            <div className="ce-closing-copy">
              <div className="eyebrow">
                <span className="eyebrow-bar" aria-hidden="true" />
                <span>YOUR NEXT STEP STARTS HERE</span>
              </div>
              <h2 id="closing-cta-title" className="ce-closing-title">
                <SplitText
                  mode="words"
                  highlightUnderline={false}
                  segments={["Let's Build Your Future ", { text: 'Together.', em: true }]}
                />
              </h2>
              <svg className="ce-closing-line" viewBox="0 0 240 8" fill="none" aria-hidden="true">
                <path
                  className="ce-closing-svg-path"
                  d="M2 5 Q 118 1 238 5"
                  stroke="#F7D9DE"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <p className="ce-closing-desc">
                Explore the opportunities at Noble College and take the next step towards your
                academic journey.
              </p>

              <div className="ce-closing-actions">
                <MagneticButton>
                  <Link to="/admissions" className="btn btn-teal">
                    <span>Explore Admissions</span>
                    <span className="btn-arrow" aria-hidden="true">
                      <ArrowRight size={16} strokeWidth={2} />
                    </span>
                  </Link>
                </MagneticButton>
                <Link to="/academics" className="btn btn-light">
                  <span>Explore Academics</span>
                </Link>
              </div>
            </div>

            <div className="ce-closing-inset" aria-hidden="true">
              <OptimizedImage
                name="infrastructure-lab"
                alt=""
                width={1376}
                height={768}
                sizes="(max-width: 960px) 68vw, 28vw"
              />
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
