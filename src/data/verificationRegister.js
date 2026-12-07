/**
 * NOBLE COLLEGE — CONTENT VERIFICATION REGISTER
 * Centralized audit ledger tracking institutional data accuracy across the legacy site
 * and React application. Never fabricates unconfirmed figures or profiles.
 *
 * Allowed Statuses:
 * - VERIFIED
 * - NEEDS_CONFIRMATION
 * - CONTENT_PENDING_VERIFICATION
 * - OUTDATED
 * - MISSING
 */

export const VERIFICATION_STATUS = {
  VERIFIED: 'VERIFIED',
  NEEDS_CONFIRMATION: 'NEEDS_CONFIRMATION',
  CONTENT_PENDING_VERIFICATION: 'CONTENT_PENDING_VERIFICATION',
  OUTDATED: 'OUTDATED',
  MISSING: 'MISSING',
};

export const STATUS_META = {
  VERIFIED: {
    label: 'Verified',
    tone: 'verified',
    description: 'Confirmed consistently across institutional records.',
  },
  NEEDS_CONFIRMATION: {
    label: 'Needs Confirmation',
    tone: 'navy',
    description: 'Conflicting or ambiguous source records require official administrative confirmation.',
  },
  CONTENT_PENDING_VERIFICATION: {
    label: 'Pending Verification',
    tone: 'teal',
    description: 'Category confirmed; detailed breakdown awaiting official college release.',
  },
  OUTDATED: {
    label: 'Outdated Source',
    tone: 'navy',
    description: 'Historical title or record superseded by current co-educational status.',
  },
  MISSING: {
    label: 'Awaiting Official Data',
    tone: 'neutral',
    description: 'Official institutional figures, documents, or URLs not yet published.',
  },
};

export const CONTENT_VERIFICATION_REGISTER = [
  {
    id: 'chairman',
    category: 'Chairman',
    status: VERIFICATION_STATUS.NEEDS_CONFIRMATION,
    currentValue:
      'Legacy site: Dr. A.S.A. Jerald Gnanarathinam (Chairman, Noble Group) | React data: Dr. A. Thangaraj (Former Controller of Examinations, MKU)',
    notes:
      'Direct conflict detected between legacy HTML (about.html / main.js) and React collegeData.js. Both records are documented transparently until the College Office confirms the current Chairman.',
    actionRequired: 'Obtain signed confirmation of current Chairman name, qualifications, and approved portrait.',
  },
  {
    id: 'correspondent',
    category: 'Correspondent',
    status: VERIFICATION_STATUS.NEEDS_CONFIRMATION,
    currentValue:
      'Legacy site: Dr. N.R. Virgin Inigo (Correspondent & Principal, Noble Matric Hr. Sec. School) | React data: Mrs. T. Nagalakshmi',
    notes:
      'Direct conflict between legacy HTML and React source records. Neither profile is suppressed; both require administrative verification.',
    actionRequired: 'Confirm current Correspondent for Noble College of Arts and Science.',
  },
  {
    id: 'vice-chairman',
    category: 'Vice Chairman',
    status: VERIFICATION_STATUS.NEEDS_CONFIRMATION,
    currentValue:
      'Legacy site: Er. J.V. Nijish (B.E., M.S. Sydney) | React data: Er. T. Saravana Manikandan (B.E.)',
    notes:
      'Conflicting records across legacy and React sources; requires verification from College Trust / Management.',
    actionRequired: 'Confirm current Vice Chairman name and credentials.',
  },
  {
    id: 'principal',
    category: 'Principal',
    status: VERIFICATION_STATUS.OUTDATED,
    currentValue:
      'Dr. S. Velmani (M.Com., M.Phil., Ph.D.) — recorded as Principal, Noble College of Arts & Science for Women',
    notes:
      'Historical institutional source uses the former “for Women” designation, whereas the college is now presented as Co-Educational.',
    actionRequired: 'Confirm current Principal in office and update designation to Co-Educational title.',
  },
  {
    id: 'management',
    category: 'Management',
    status: VERIFICATION_STATUS.NEEDS_CONFIRMATION,
    currentValue: 'Noble College Trust / Governance structure referenced in institutional records',
    notes:
      'Trustee list, governing council composition, and external portrait URLs (nobleartsvirudhunagar.org) need official validation.',
    actionRequired: 'Verify governing body roster and replace external image links with locally hosted approved portraits.',
  },
  {
    id: 'courses',
    category: 'Courses',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
    currentValue: '14 Courses across UG (B.A., B.Sc., B.Com.) and PG (M.A., M.Sc., M.Com.)',
    notes:
      'Degree categories and total count (14) are verified; exact subject specializations and seat matrix require office confirmation.',
    actionRequired: 'Publish approved list of all 14 UG/PG subject specializations and syllabus PDFs.',
  },
  {
    id: 'departments',
    category: 'Departments',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
    currentValue: 'Arts & Humanities, Science & Technology, Commerce & Management + Support Cells',
    notes:
      'Three core academic streams plus NSS, RRC, Fine Arts, Competitive Exam Cell, and Vocational Skill Centre are documented; granular department-by-department breakdown pending.',
    actionRequired: 'Confirm exact department list, HoDs, and sanctioned labs per department.',
  },
  {
    id: 'faculty',
    category: 'Faculty',
    status: VERIFICATION_STATUS.MISSING,
    currentValue: 'Well-qualified teachers verified qualitatively; individual faculty roster unavailable',
    notes:
      'No verified individual faculty names, designations, or total faculty headcount are present in source records.',
    actionRequired: 'Provide official department-wise faculty directory and total faculty count.',
  },
  {
    id: 'fees',
    category: 'Fees',
    status: VERIFICATION_STATUS.MISSING,
    currentValue: 'Not published online — confirmed directly via College Admissions Office',
    notes:
      'Tuition, laboratory, and examination fee schedules are intentionally withheld to avoid publishing inaccurate numbers.',
    actionRequired: 'Publish official academic-year fee schedule when approved by Management.',
  },
  {
    id: 'eligibility',
    category: 'Eligibility',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
    currentValue: 'Madurai Kamaraj University (MKU) & College Admission Office prescribed norms',
    notes:
      'General UG (+2 / Higher Secondary) and PG (recognized Bachelor’s degree) entry structure is verified; programme-specific subject prerequisites pending.',
    actionRequired: 'Add programme-wise subject eligibility criteria from MKU prospectus.',
  },
  {
    id: 'student-statistics',
    category: 'Student Statistics',
    status: VERIFICATION_STATUS.MISSING,
    currentValue: 'Total student strength and graduates count pending institutional confirmation',
    notes:
      'Only establishment year (2018) and 14-course count are published numerically; enrolment numbers are never fabricated.',
    actionRequired: 'Supply verified annual enrolment and graduate count.',
  },
  {
    id: 'awards',
    category: 'Awards',
    status: VERIFICATION_STATUS.MISSING,
    currentValue: 'University Rank Holders & Student Achievements archive structured, entries pending',
    notes:
      'Rank holder names, examination years, and award citations await release from the Examination & Academic Office.',
    actionRequired: 'Upload verified MKU Rank Holders roll and student award records.',
  },
  {
    id: 'rankings',
    category: 'Rankings',
    status: VERIFICATION_STATUS.MISSING,
    currentValue: 'NIRF participation / submission status marked pending confirmation',
    notes:
      'No verified NIRF rank band or submission PDF URL is currently in institutional records.',
    actionRequired: 'Confirm NIRF submission status and provide official PDF / portal link.',
  },
  {
    id: 'accreditations',
    category: 'Accreditations',
    status: VERIFICATION_STATUS.VERIFIED,
    currentValue: 'Affiliated to Madurai Kamaraj University (MKU) & ISO 9001:2015 Certified Institution',
    notes:
      'Both MKU affiliation and ISO 9001:2015 certification are consistently verified across all institutional sources. NAAC cycle status (if applicable) not yet supplied.',
    actionRequired: 'Optional: add ISO certificate number / NAAC accreditation details if applicable.',
  },
  {
    id: 'official-urls',
    category: 'Official URLs',
    status: VERIFICATION_STATUS.MISSING,
    currentValue: 'NIRF, NCTC, DDE, and external portrait URLs pending verification',
    notes:
      'External portal links (NIRF, NCTC, DDE) are currently held in confirmation modals rather than linking to unverified domains.',
    actionRequired: 'Provide verified HTTPS URLs for NIRF, NCTC, and DDE portals.',
  },
  {
    id: 'contact-details',
    category: 'Contact Details',
    status: VERIFICATION_STATUS.VERIFIED,
    currentValue:
      'Palavanatham, Aruppukottai Taluk, Virudhunagar, TN 626004 | noblecoasw2018@gmail.com | +91 76049 41838 / +91 63833 34110 | Mon–Sat 9:30 AM–3:30 PM',
    notes:
      'Address, email, dual phone lines, and office working hours are verified across all records.',
    actionRequired: 'None — periodically re-confirm phone lines and working hours each academic session.',
  },
  {
    id: 'scholarships',
    category: 'Scholarships',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
    currentValue: 'Scholarships for deserving students confirmed as an institutional initiative',
    notes:
      'Presence of scholarship support is verified; specific government/institutional scheme names, income thresholds, and disbursement rules require office confirmation.',
    actionRequired: 'Publish list of eligible state/central and management scholarship schemes.',
  },
];
