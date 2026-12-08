import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Copy, Mail, Phone, Printer } from 'lucide-react';
import { COLLEGE_INFO, DEGREE_PROGRAMMES } from '../data/collegeData';
import { runFormsAnimations } from '../animations/formsAnimations';
import { useToast } from '../components/Toast';
import PageTransition from '../components/PageTransition';
import MagneticButton from '../components/MagneticButton';
import LiquidMorphBackdrop from '../components/LiquidMorphBackdrop';
import PageHero from '../components/PageHero';
import '../styles/contact.css';
import '../styles/pages-extra.css';

const STEPS = [
  { num: '01', title: 'Programme Selection', sub: 'UG / PG Degree & Skill Cells' },
  { num: '02', title: 'Applicant & Contact', sub: 'Personal & Reachability Details' },
  { num: '03', title: 'Educational Details', sub: 'Prior Academic Qualification' },
  { num: '04', title: 'Review & Confirmation', sub: 'Prepare Office Dispatch' },
];

export default function ApplyNow() {
  const pageRef = useRef(null);
  const { showToast } = useToast();

  const [step, setStep] = useState(0);
  const [stepDir, setStepDir] = useState(1);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const [form, setForm] = useState({
    level: 'ug',
    programme: 'B.A. — Bachelor of Arts',
    coachingInterest: 'Not Required / Decide Later',
    fullName: '',
    dob: '',
    phone: '',
    email: '',
    city: '',
    qualifyingExam: 'Higher Secondary (+2 / HSC)',
    boardOrUniv: '',
    passingYear: '',
    subjectsOrGroup: '',
    notes: '',
    acknowledged: false,
  });

  useEffect(() => {
    document.title = 'Apply Now — Admission Enquiry Builder — Noble College';
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      runFormsAnimations(pageRef.current);
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const updateField = (name, value) => {
    setErrorMsg('');
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const levelProgrammes = DEGREE_PROGRAMMES.filter((p) => p.level === form.level);

  const handleLevelChange = (lvl) => {
    const first = DEGREE_PROGRAMMES.find((p) => p.level === lvl);
    setForm((prev) => ({
      ...prev,
      level: lvl,
      programme: first ? `${first.code} — ${first.shortTitle}` : prev.programme,
      qualifyingExam: lvl === 'ug' ? 'Higher Secondary (+2 / HSC)' : 'Recognized Bachelor’s Degree',
    }));
  };

  const validateStep = (targetStep) => {
    if (targetStep === 1) {
      if (!form.fullName.trim() || form.phone.replace(/\D/g, '').length < 10 || !form.city.trim()) {
        setErrorMsg('Please enter your Full Name, a valid 10-digit Phone Number, and City/Town.');
        return false;
      }
    }
    if (targetStep === 2) {
      if (!form.boardOrUniv.trim() || !form.passingYear.trim()) {
        setErrorMsg('Please enter your Board / University name and Year of Passing (or Appearing).');
        return false;
      }
    }
    if (targetStep === 3) {
      if (!form.acknowledged) {
        setErrorMsg(
          'Please confirm that you understand this prepares an Admission Enquiry for the College Office.'
        );
        return false;
      }
    }
    setErrorMsg('');
    return true;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setStepDir(1);
    setStep((s) => Math.min(3, s + 1));
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) return;
    setConfirmed(true);
    showToast('Admission enquiry dossier prepared!');
  };

  const summaryText = [
    'NOBLE COLLEGE — ADMISSION ENQUIRY SUMMARY',
    '==========================================',
    `Level: ${form.level.toUpperCase()}`,
    `Preferred Programme: ${form.programme}`,
    `Coaching / Skill Cell Interest: ${form.coachingInterest}`,
    '',
    'APPLICANT DETAILS',
    `Full Name: ${form.fullName}`,
    `Date of Birth: ${form.dob || 'Not specified'}`,
    `Phone: ${form.phone}`,
    `Email: ${form.email || 'Not provided'}`,
    `City / Taluk: ${form.city}`,
    '',
    'EDUCATIONAL DETAILS',
    `Qualifying Exam: ${form.qualifyingExam}`,
    `Board / University: ${form.boardOrUniv}`,
    `Passing Year: ${form.passingYear}`,
    `Group / Major Subjects: ${form.subjectsOrGroup || 'Not specified'}`,
    `Additional Questions: ${form.notes || 'None'}`,
  ].join('\n');

  const mailtoLink = `mailto:${COLLEGE_INFO.email}?subject=${encodeURIComponent(
    `Admission Enquiry — ${form.programme} — ${form.fullName}`
  )}&body=${encodeURIComponent(summaryText)}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      showToast('Enquiry summary copied to clipboard.');
    } catch {
      showToast('Clipboard unavailable in browser.');
    }
  };

  return (
    <PageTransition>
      <div ref={pageRef}>
        <PageHero
          titleId="apply-page-title"
          tone="navy"
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Apply Now' },
          ]}
          morphPhrases={[
            'Admission Enquiry Builder',
            '4 Guided Steps • UG & PG',
            'No Auto-Submission • Office Direct',
          ]}
          headlineSegments={['Begin Your ', { text: 'Application.', em: true }]}
          lead="Organize your programme choice, contact details, and academic background into a ready-to-send enquiry dossier for the Noble College Admissions Office."
          bgImage={{ name: 'about-campus', width: 1408, height: 768 }}
          focalPoint="center 46%"
          ambientNode={<LiquidMorphBackdrop variant="hero-navy" />}
        />

        <section className="section band-surface" aria-label="Multi-step Admission Enquiry">
          <div className="container apply-shell">
            <aside className="apply-stepper" aria-label="Application Steps">
              {STEPS.map((st, idx) => {
                const isActive = step === idx;
                const isCompleted = idx < step;
                return (
                  <button
                    type="button"
                    key={st.num}
                    className={`apply-step-btn${isActive ? ' is-active' : ''}`}
                    onClick={() => {
                      if (idx < step || validateStep(step)) {
                        setConfirmed(false);
                        setStepDir(idx >= step ? 1 : -1);
                        setStep(idx);
                      }
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="applyActiveStepBg"
                        className="apply-step-active-bg"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="apply-step-num" aria-hidden="true">
                      {isCompleted ? <Check size={16} strokeWidth={2.5} /> : st.num}
                    </span>
                    <span>
                      <strong style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: '1.12rem' }}>
                        {st.title}
                      </strong>
                      <span style={{ fontSize: '0.8rem', color: 'var(--neutral-muted)' }}>{st.sub}</span>
                    </span>
                  </button>
                );
              })}

              <div className="honour-notice" style={{ marginTop: '8px' }}>
                <strong>Office Hours:</strong> {COLLEGE_INFO.hours}
                <br />
                <strong>Direct Lines:</strong> {COLLEGE_INFO.phones[0].display} /{' '}
                {COLLEGE_INFO.phones[1].display}
              </div>
            </aside>

            <form className="apply-card" onSubmit={handleConfirm} noValidate>
              <div className="apply-progress-bar-wrap">
                <span className="apply-step-counter">
                  Step {step + 1} of {STEPS.length}
                </span>
                <div className="apply-progress-track" aria-hidden="true">
                  <motion.div
                    className="apply-progress-fill"
                    initial={false}
                    animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>

              <div className="apply-disclaimer">
                <strong>Important Transparency Notice:</strong> Noble College does not process
                automated online server submissions or online fee payments on this website. This
                tool validates your information and generates an official enquiry dossier to email
                or present to our Admissions Office.
              </div>

              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div
                    key="apply-step-0"
                    initial={{ opacity: 0, x: stepDir * 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: stepDir * -20 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    style={{ display: 'grid', gap: '20px' }}
                  >
                    <h2 className="editorial-h2" style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.1rem)' }}>
                      01. Programme Selection
                    </h2>

                    <div className="filter-tab-bar" role="group" aria-label="Select Degree Level">
                      {[
                        { key: 'ug', label: 'Undergraduate (UG)' },
                        { key: 'pg', label: 'Postgraduate (PG)' },
                      ].map((lvlTab) => {
                        const isActive = form.level === lvlTab.key;
                        return (
                          <button
                            key={lvlTab.key}
                            type="button"
                            className={`morph-pill-btn${isActive ? ' is-active' : ''}`}
                            onClick={() => handleLevelChange(lvlTab.key)}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="applyLevelPill"
                                className="morph-pill-bg"
                                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                                aria-hidden="true"
                              />
                            )}
                            <span className="morph-pill-label">{lvlTab.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="form-field">
                      <label htmlFor="apply-prog">Preferred Degree Framework *</label>
                      <select
                        id="apply-prog"
                        value={form.programme}
                        onChange={(e) => updateField('programme', e.target.value)}
                      >
                        {levelProgrammes.map((p) => (
                          <option key={p.id} value={`${p.code} — ${p.shortTitle}`}>
                            {p.code} — {p.shortTitle} ({p.shortMeta})
                          </option>
                        ))}
                      </select>
                      <span style={{ fontSize: '0.8rem', color: 'var(--neutral-subtle)' }}>
                        Exact subject specialization from the 14 courses is finalized with the
                        Admissions Office.
                      </span>
                    </div>

                    <div className="form-field">
                      <label htmlFor="apply-coaching">Optional Add-On Cell Interest</label>
                      <select
                        id="apply-coaching"
                        value={form.coachingInterest}
                        onChange={(e) => updateField('coachingInterest', e.target.value)}
                      >
                        <option>Not Required / Decide Later</option>
                        <option>Free Competitive Exam Coaching (TNPSC / RRB / Banking / UPSC / SSC)</option>
                        <option>Vocational Workshops (Typewriting / Tailoring / Aari Work)</option>
                        <option>Certificate Skill Course Add-On</option>
                      </select>
                    </div>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div
                    key="apply-step-1"
                    initial={{ opacity: 0, x: stepDir * 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: stepDir * -20 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    style={{ display: 'grid', gap: '20px' }}
                  >
                    <h2 className="editorial-h2" style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.1rem)' }}>
                      02. Applicant &amp; Contact Information
                    </h2>

                    <div className="form-grid-2">
                      <div className="form-field">
                        <label htmlFor="apply-name">Applicant Full Name *</label>
                        <input
                          id="apply-name"
                          type="text"
                          required
                          placeholder="As on academic records"
                          value={form.fullName}
                          onChange={(e) => updateField('fullName', e.target.value)}
                        />
                      </div>
                      <div className="form-field">
                        <label htmlFor="apply-dob">Date of Birth</label>
                        <input
                          id="apply-dob"
                          type="date"
                          value={form.dob}
                          onChange={(e) => updateField('dob', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-grid-2">
                      <div className="form-field">
                        <label htmlFor="apply-phone">Mobile / Phone Number *</label>
                        <input
                          id="apply-phone"
                          type="tel"
                          required
                          placeholder="+91 9XXXXXXXXX"
                          value={form.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                        />
                      </div>
                      <div className="form-field">
                        <label htmlFor="apply-email">Email Address</label>
                        <input
                          id="apply-email"
                          type="email"
                          placeholder="applicant@example.com"
                          value={form.email}
                          onChange={(e) => updateField('email', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label htmlFor="apply-city">Town / Village &amp; District *</label>
                      <input
                        id="apply-city"
                        type="text"
                        required
                        placeholder="e.g., Aruppukottai, Virudhunagar"
                        value={form.city}
                        onChange={(e) => updateField('city', e.target.value)}
                      />
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="apply-step-2"
                    initial={{ opacity: 0, x: stepDir * 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: stepDir * -20 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    style={{ display: 'grid', gap: '20px' }}
                  >
                    <h2 className="editorial-h2" style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.1rem)' }}>
                      03. Educational Details
                    </h2>

                    <div className="form-field">
                      <label htmlFor="apply-exam">Qualifying Examination</label>
                      <input
                        id="apply-exam"
                        type="text"
                        value={form.qualifyingExam}
                        onChange={(e) => updateField('qualifyingExam', e.target.value)}
                      />
                    </div>

                    <div className="form-grid-2">
                      <div className="form-field">
                        <label htmlFor="apply-board">Board / University Name *</label>
                        <input
                          id="apply-board"
                          type="text"
                          required
                          placeholder="e.g., Tamil Nadu State Board / MKU"
                          value={form.boardOrUniv}
                          onChange={(e) => updateField('boardOrUniv', e.target.value)}
                        />
                      </div>
                      <div className="form-field">
                        <label htmlFor="apply-year">Year of Passing / Appearing *</label>
                        <input
                          id="apply-year"
                          type="text"
                          required
                          placeholder="e.g., 2026"
                          value={form.passingYear}
                          onChange={(e) => updateField('passingYear', e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label htmlFor="apply-group">Major Subjects / Academic Group</label>
                      <input
                        id="apply-group"
                        type="text"
                        placeholder="e.g., Computer Science / Commerce / History"
                        value={form.subjectsOrGroup}
                        onChange={(e) => updateField('subjectsOrGroup', e.target.value)}
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="apply-notes">Questions for Admissions Office</label>
                      <textarea
                        id="apply-notes"
                        placeholder="Scholarship eligibility, transport routes, specialization queries..."
                        value={form.notes}
                        onChange={(e) => updateField('notes', e.target.value)}
                      />
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="apply-step-3"
                    initial={{ opacity: 0, x: stepDir * 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: stepDir * -20 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    style={{ display: 'grid', gap: '20px' }}
                  >
                    <h2 className="editorial-h2" style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.1rem)' }}>
                      04. Review &amp; Prepare Dispatch
                    </h2>

                    <div className="apply-summary-box">
                      <div><strong>Programme:</strong> {form.programme} ({form.level.toUpperCase()})</div>
                      <div><strong>Add-On Interest:</strong> {form.coachingInterest}</div>
                      <div><strong>Applicant:</strong> {form.fullName} &bull; {form.phone}</div>
                      <div><strong>Location:</strong> {form.city}</div>
                      <div><strong>Education:</strong> {form.qualifyingExam} ({form.boardOrUniv}, {form.passingYear})</div>
                    </div>

                    <div style={{ fontSize: '0.88rem', color: 'var(--neutral-muted)', lineHeight: 1.65 }}>
                      <strong>Required Documents Reminder (for Campus Verification):</strong> Keep
                      qualifying mark statements, Transfer Certificate, Community/Nativity records,
                      and passport photographs ready for physical verification at the College Office.
                    </div>

                    <label style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', cursor: 'pointer', fontSize: '0.9rem' }}>
                      <input
                        type="checkbox"
                        checked={form.acknowledged}
                        onChange={(e) => updateField('acknowledged', e.target.checked)}
                        style={{ marginTop: '4px', width: '18px', height: '18px' }}
                      />
                      <span>
                        I confirm the details above are accurate and understand that submitting
                        prepares an Admission Enquiry for the Noble College Admissions Office (not an
                        automated online enrolment).
                      </span>
                    </label>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {errorMsg && (
                  <motion.div
                    role="alert"
                    className="form-alert-banner"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24 }}
                    style={{ marginTop: '18px' }}
                  >
                    {errorMsg}
                  </motion.div>
                )}
              </AnimatePresence>

              <div
                style={{
                  marginTop: '28px',
                  paddingTop: '22px',
                  borderTop: '1px solid var(--neutral-line)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                {step > 0 ? (
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      setConfirmed(false);
                      setStepDir(-1);
                      setStep((s) => s - 1);
                    }}
                  >
                    <ArrowLeft size={16} strokeWidth={2} />
                    <span>Previous Step</span>
                  </button>
                ) : (
                  <span />
                )}

                {step < 3 ? (
                  <MagneticButton>
                    <button type="button" className="btn btn-primary" onClick={handleNext}>
                      <span>Continue</span>
                      <ArrowRight size={16} strokeWidth={2} />
                    </button>
                  </MagneticButton>
                ) : (
                  <MagneticButton>
                    <button type="submit" className="btn btn-teal">
                      <span>Confirm &amp; Generate Enquiry Dossier</span>
                      <ArrowRight size={16} strokeWidth={2} />
                    </button>
                  </MagneticButton>
                )}
              </div>

              <AnimatePresence>
                {confirmed && (
                  <motion.div
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      marginTop: '24px',
                      padding: '22px',
                      borderRadius: '18px',
                      backgroundColor: 'var(--brand-primary)',
                      color: '#FFFFFF',
                      display: 'grid',
                      gap: '12px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 700, fontSize: '1.05rem' }}>
                      <CheckCircle2 size={20} aria-hidden="true" />
                      <span>Admission Enquiry Dossier Ready</span>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)', lineHeight: 1.6 }}>
                      Dispatch your prepared enquiry to {COLLEGE_INFO.email}, copy or print a copy for
                      your campus visit, or call our Admissions Office directly.
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                      <a href={mailtoLink} className="btn btn-light" style={{ padding: '10px 16px', fontSize: '0.8rem' }}>
                        <Mail size={15} />
                        <span>Send via Email App</span>
                      </a>
                      <button
                        type="button"
                        className="btn btn-outline-brand"
                        style={{ padding: '10px 16px', fontSize: '0.8rem' }}
                        onClick={handleCopySummary}
                      >
                        <Copy size={15} />
                        <span>Copy Summary</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline-brand"
                        style={{ padding: '10px 16px', fontSize: '0.8rem' }}
                        onClick={() => window.print()}
                      >
                        <Printer size={15} />
                        <span>Print Dossier</span>
                      </button>
                      <a
                        href={`tel:${COLLEGE_INFO.phones[0].tel}`}
                        className="btn btn-outline-brand"
                        style={{ padding: '10px 16px', fontSize: '0.8rem' }}
                      >
                        <Phone size={15} />
                        <span>Call {COLLEGE_INFO.phones[0].display}</span>
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
