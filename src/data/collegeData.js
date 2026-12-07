import { VERIFICATION_STATUS } from './verificationRegister';

/**
 * NOBLE COLLEGE — CENTRALIZED VERIFIED INSTITUTIONAL DATA
 * Strictly preserves verified institutional facts. Any item requiring administrative
 * confirmation is flagged explicitly using VERIFICATION_STATUS constants.
 */

export const COLLEGE_INFO = {
  name: 'Noble College',
  fullName: 'Noble College of Arts and Science',
  tagline: 'Co-Educational Higher Education',
  motto: 'FLY HIGH',
  established: 2018,
  affiliation: 'Affiliated to Madurai Kamaraj University',
  affiliationShort: 'MKU Affiliated',
  certification: 'ISO 9001:2015 Certified Institution',
  certificationShort: 'ISO 9001:2015',
  addressShort: 'Palavanatham, Aruppukottai',
  addressFull:
    'Noble College, Palavanatham, Aruppukottai Taluk, Virudhunagar, Tamil Nadu – 626004.',
  addressCopy:
    'Noble College, Palavanatham, Aruppukottai Taluk, Virudhunagar, Tamil Nadu 626004',
  email: 'noblecoasw2018@gmail.com',
  phones: [
    { display: '+91 76049 41838', tel: '+917604941838', label: 'Admissions & Office Line 1' },
    { display: '+91 63833 34110', tel: '+916383334110', label: 'Office & Student Desk Line 2' },
  ],
  hours: 'Monday – Saturday: 9:30 AM – 3:30 PM',
  sundayHours: 'Sunday: Closed',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Noble+College+Palavanatham+Aruppukottai+Virudhunagar+Tamil+Nadu+626004',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Palavanatham+Aruppukottai+Virudhunagar+Tamil+Nadu+626004',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Palavanatham,+Aruppukottai,+Virudhunagar,+Tamil+Nadu+626004&t=&z=13&ie=UTF8&iwloc=&output=embed',
};

export const HOME_FEATURES = [
  {
    id: 'feat-academic',
    num: '01',
    icon: 'graduation',
    accent: 'navy',
    title: 'Academic Excellence',
    copy: 'UG and PG curricula structured under Madurai Kamaraj University with ISO 9001:2015 certified academic processes and ICT-enabled instruction.',
    to: '/academics',
    cta: 'Explore Programmes',
  },
  {
    id: 'feat-campus',
    num: '02',
    icon: 'users',
    accent: 'teal',
    title: 'Vibrant Campus Life',
    copy: 'An inclusive co-educational learning community across NSS, Red Ribbon Club, Fine Arts, seminars, and collaborative departmental forums.',
    to: '/campus-life',
    cta: 'Discover Campus Life',
  },
  {
    id: 'feat-future',
    num: '03',
    icon: 'compass',
    accent: 'navy',
    title: 'A Brighter Future',
    copy: 'Dedicated faculty mentorship, free coaching for TNPSC, RRB, Banking, UPSC and SSC exams, plus vocational typewriting and craft skills.',
    to: '/admissions',
    cta: 'Admissions Pathway',
  },
];

export const HOME_DASHBOARD_METRICS = [
  {
    id: 'metric-est',
    countTarget: 2018,
    displayValue: '2018',
    label: 'Year Established',
    sub: 'Palavanatham, Aruppukottai',
    status: VERIFICATION_STATUS.VERIFIED,
  },
  {
    id: 'metric-courses',
    countTarget: 14,
    displayValue: '14',
    label: 'Courses Offered',
    sub: 'Subject Breakdown Pending Office Confirmation',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
  },
  {
    id: 'metric-iso',
    displayValue: 'ISO 9001',
    label: 'Quality System',
    sub: 'ISO 9001:2015 Certified Institution',
    status: VERIFICATION_STATUS.VERIFIED,
  },
  {
    id: 'metric-coed',
    displayValue: 'Co-Ed',
    label: 'Inclusive Campus',
    sub: 'Madurai Kamaraj University',
    status: VERIFICATION_STATUS.VERIFIED,
  },
];

export const HOME_GALLERY_ITEMS = [
  {
    id: 'gal-campus',
    name: 'hero-campus',
    width: 1376,
    height: 768,
    kicker: '01 / Architecture',
    title: 'Landscaped Co-Educational Campus',
    desc: 'Welcoming academic courtyard in Palavanatham designed for focused daily learning.',
    alt: 'Noble College co-educational campus building and landscaped courtyard',
  },
  {
    id: 'gal-hall',
    name: 'infrastructure-hall',
    width: 1376,
    height: 768,
    kicker: '02 / ICT & Seminars',
    title: 'ICT-Enabled Classrooms & Hall',
    desc: 'Interactive digital presentation spaces hosting lectures, workshops, and guest talks.',
    alt: 'Spacious ICT-enabled lecture and seminar hall at Noble College',
  },
  {
    id: 'gal-lab',
    name: 'infrastructure-lab',
    width: 1376,
    height: 768,
    kicker: '03 / Practical Science',
    title: 'Modern Campus Laboratories',
    desc: 'Hands-on laboratory workstations supporting undergraduate and postgraduate scientific inquiry.',
    alt: 'College students conducting laboratory work inside Noble College science lab',
  },
  {
    id: 'gal-study',
    name: 'about-campus',
    width: 896,
    height: 1200,
    kicker: '04 / Reading & Focus',
    title: 'Library & Reading Hall',
    desc: 'Quiet scholarly atmosphere encouraging reference research and academic discipline.',
    alt: 'Male and female students reading inside Noble College sunlit academic hall',
  },
  {
    id: 'gal-collab',
    name: 'student-life',
    width: 1200,
    height: 896,
    kicker: '05 / Community',
    title: 'Collaborative Peer Learning',
    desc: 'Co-curricular clubs, teamwork, and supportive mentorship shaping confident graduates.',
    alt: 'Male and female students collaborating outdoors on Noble College campus',
  },
];

export const ACADEMICS_PHOTOS = [
  {
    name: 'about-campus',
    width: 896,
    height: 1200,
    alt: 'Male and female students collaborating on coursework at Noble College',
  },
  {
    name: 'infrastructure-lab',
    width: 1376,
    height: 768,
    alt: 'College students conducting laboratory work inside Noble College science lab',
  },
  {
    name: 'infrastructure-hall',
    width: 1376,
    height: 768,
    alt: 'Spacious ICT-enabled lecture and seminar hall at Noble College',
  },
];

export const DEGREE_PROGRAMMES = [
  {
    id: 'ba',
    code: 'B.A.',
    stream: 'arts',
    level: 'ug',
    shortTitle: 'Bachelor of Arts',
    shortMeta: 'UG • Arts',
    photoIndex: 0,
    badge: 'Undergraduate • Arts & Humanities',
    title: 'Bachelor of Arts (B.A.)',
    desc: 'Undergraduate Arts pathways cultivating language fluency, critical inquiry, and humanities perspective within our Madurai Kamaraj University framework.',
    duration: '3 Years (Semester Pattern — MKU)',
    eligibility: 'Higher Secondary (+2) pass under recognized board norms (confirm subject rules with office).',
    departmentSlug: 'arts-humanities',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
  },
  {
    id: 'bsc',
    code: 'B.Sc.',
    stream: 'science',
    level: 'ug',
    shortTitle: 'Bachelor of Science',
    shortMeta: 'UG • Science',
    photoIndex: 1,
    badge: 'Undergraduate • Science & Technology',
    title: 'Bachelor of Science (B.Sc.)',
    desc: 'Laboratory-grounded undergraduate Science degrees integrating analytical theory with hands-on practical investigation.',
    duration: '3 Years (Semester Pattern — MKU)',
    eligibility: 'Higher Secondary (+2) with relevant science subjects per MKU regulations.',
    departmentSlug: 'science-technology',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
  },
  {
    id: 'bcom',
    code: 'B.Com.',
    stream: 'commerce',
    level: 'ug',
    shortTitle: 'Bachelor of Commerce',
    shortMeta: 'UG • Commerce',
    photoIndex: 2,
    badge: 'Undergraduate • Commerce & Management',
    title: 'Bachelor of Commerce (B.Com.)',
    desc: 'Foundational commerce studies building analytical rigor in accounting, finance, and organizational practice.',
    duration: '3 Years (Semester Pattern — MKU)',
    eligibility: 'Higher Secondary (+2) pass as prescribed by Madurai Kamaraj University.',
    departmentSlug: 'commerce-management',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
  },
  {
    id: 'ma',
    code: 'M.A.',
    stream: 'arts',
    level: 'pg',
    shortTitle: 'Master of Arts',
    shortMeta: 'PG • Arts',
    photoIndex: 0,
    badge: 'Postgraduate • Arts & Humanities',
    title: 'Master of Arts (M.A.)',
    desc: 'Advanced postgraduate humanities inquiry preparing graduates for scholarly depth, seminar leadership, and academic progression.',
    duration: '2 Years (Semester Pattern — MKU)',
    eligibility: 'Recognized Bachelor’s degree in relevant humanities discipline.',
    departmentSlug: 'arts-humanities',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
  },
  {
    id: 'msc',
    code: 'M.Sc.',
    stream: 'science',
    level: 'pg',
    shortTitle: 'Master of Science',
    shortMeta: 'PG • Science',
    photoIndex: 1,
    badge: 'Postgraduate • Science & Technology',
    title: 'Master of Science (M.Sc.)',
    desc: 'Specialised postgraduate Science education emphasizing laboratory inquiry, analytical method, and applied scholarship.',
    duration: '2 Years (Semester Pattern — MKU)',
    eligibility: 'Recognized B.Sc. degree in relevant subject stream.',
    departmentSlug: 'science-technology',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
  },
  {
    id: 'mcom',
    code: 'M.Com.',
    stream: 'commerce',
    level: 'pg',
    shortTitle: 'Master of Commerce',
    shortMeta: 'PG • Commerce',
    photoIndex: 2,
    badge: 'Postgraduate • Commerce & Management',
    title: 'Master of Commerce (M.Com.)',
    desc: 'Higher postgraduate study strengthening strategic commercial understanding and academic specialization.',
    duration: '2 Years (Semester Pattern — MKU)',
    eligibility: 'Recognized B.Com. or allied commerce undergraduate degree.',
    departmentSlug: 'commerce-management',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
  },
];

export const DEPARTMENTS_DATA = [
  {
    slug: 'arts-humanities',
    code: '01',
    name: 'Departmental Stream: Arts & Humanities',
    shortName: 'Arts & Humanities',
    category: 'Academic Stream',
    image: 'about-campus',
    imageWidth: 896,
    imageHeight: 1200,
    summary:
      'Cultivating critical communication, literary awareness, and humanities scholarship across Undergraduate (B.A.) and Postgraduate (M.A.) pathways.',
    degrees: ['B.A. (Undergraduate)', 'M.A. (Postgraduate)'],
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
    statusNote:
      'Exact B.A./M.A. subject specializations and faculty roster are confirmed directly by the College Office.',
    facilities: [
      'Spacious ICT-enabled lecture classrooms',
      'Quiet reading & humanities reference environment',
      'Seminar hall for literary & departmental forums',
    ],
    activities: [
      'Departmental seminar presentations & discussions',
      'Fine Arts Club creative expression initiatives',
      'Integrated competitive examination guidance (TNPSC, UPSC, SSC)',
    ],
    facultySummary: 'Qualified faculty mentorship verified qualitatively; individual roster pending confirmation.',
    projectsSummary: 'Undergraduate and postgraduate seminar papers and coursework projects under MKU syllabus.',
    achievementsSummary: 'Aligned with Madurai Kamaraj University examination framework; rank holder records pending.',
  },
  {
    slug: 'science-technology',
    code: '02',
    name: 'Departmental Stream: Science & Technology',
    shortName: 'Science & Technology',
    category: 'Academic Stream',
    image: 'infrastructure-lab',
    imageWidth: 1376,
    imageHeight: 768,
    summary:
      'Pairing theoretical mastery with hands-on laboratory discovery across Undergraduate (B.Sc.) and Postgraduate (M.Sc.) degree frameworks.',
    degrees: ['B.Sc. (Undergraduate)', 'M.Sc. (Postgraduate)'],
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
    statusNote:
      'Specific B.Sc./M.Sc. subject specializations (e.g., disciplines within the 14 courses) await official prospectus upload.',
    facilities: [
      'State-of-the-art campus laboratories with guided practical stations',
      'ICT-enabled visualization & lecture halls',
      'Technical reference study resources',
    ],
    activities: [
      'Hands-on laboratory practical sessions and empirical observations',
      'Certificate courses for practical skill expansion',
      'Science exhibitions and departmental seminars',
    ],
    facultySummary: 'Dedicated science educators supporting lab safety and conceptual rigor (roster pending).',
    projectsSummary: 'Practical laboratory investigations and project work as prescribed by Madurai Kamaraj University.',
    achievementsSummary: 'MKU rank-holder distinctions archive open for official Examination Office updates.',
  },
  {
    slug: 'commerce-management',
    code: '03',
    name: 'Departmental Stream: Commerce & Management',
    shortName: 'Commerce & Management',
    category: 'Academic Stream',
    image: 'infrastructure-hall',
    imageWidth: 1376,
    imageHeight: 768,
    summary:
      'Building analytical competence in accounting, financial principles, and enterprise management across B.Com. and M.Com. programmes.',
    degrees: ['B.Com. (Undergraduate)', 'M.Com. (Postgraduate)'],
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
    statusNote:
      'Exact Commerce stream specializations (within the 14-course portfolio) are confirmed at the Admissions Desk.',
    facilities: [
      'ICT-enabled classrooms for case & accounting demonstrations',
      'Seminar hall for industry & commerce forums',
      'Typewriting & office documentation training support',
    ],
    activities: [
      'Banking, SSC, and financial competitive exam preparation',
      'Commerce seminars and group case discussions',
      'Certificate add-on tracks for employability',
    ],
    facultySummary: 'Experienced commerce faculty mentoring UG and PG learners (individual profiles pending).',
    projectsSummary: 'Applied commerce case studies and university-prescribed project evaluations.',
    achievementsSummary: 'Focus on employability and competitive banking/public-sector readiness.',
  },
  {
    slug: 'competitive-coaching',
    code: '04',
    name: 'Competitive Examination & Career Cell',
    shortName: 'Competitive Exam Cell',
    category: 'Student Support Cell',
    image: 'hero-campus',
    imageWidth: 1376,
    imageHeight: 768,
    summary:
      'Free campus coaching preparing Noble College learners for state and central public-service, railway, and banking examinations.',
    degrees: ['TNPSC', 'RRB', 'Banking', 'UPSC', 'SSC'],
    status: VERIFICATION_STATUS.VERIFIED,
    statusNote:
      'Free coaching for TNPSC, RRB, Banking, UPSC, and SSC is a verified institutional strength; seasonal batch timings confirmed on campus.',
    facilities: [
      'Dedicated coaching lecture sessions on campus',
      'Library & quiet reading room access for test preparation',
      'Faculty mentorship on quantitative aptitude & general studies',
    ],
    activities: [
      'TNPSC State Civil Services preparation',
      'RRB & SSC quantitative and reasoning practice',
      'Banking & UPSC foundational awareness modules',
    ],
    facultySummary: 'Supported by internal faculty mentors and institutional coordinators.',
    projectsSummary: 'Mock test series and peer study groups integrated alongside regular degree coursework.',
    achievementsSummary: 'Enlightening young minds towards employability in alignment with the College Vision.',
  },
  {
    slug: 'vocational-skills',
    code: '05',
    name: 'Vocational & Skill Development Centre',
    shortName: 'Vocational & Skills',
    category: 'Skill & Self-Reliance',
    image: 'student-life',
    imageWidth: 1200,
    imageHeight: 896,
    summary:
      'Hands-on skill training in typewriting, tailoring, embroidery, Aari work, and certificate courses designed for self-reliance.',
    degrees: ['Typewriting', 'Tailoring', 'Embroidery & Aari Work', 'Certificate Courses'],
    status: VERIFICATION_STATUS.VERIFIED,
    statusNote:
      'Vocational offerings and certificate skill courses are verified in institutional records; batch schedules confirmed via office.',
    facilities: [
      'Practical vocational training workspace',
      'Supervised craft and keyboard proficiency instruction',
      'Collaborative campus community workshops',
    ],
    activities: [
      'Typewriting speed and documentation training',
      'Tailoring, embroidery, and traditional Aari work workshops',
      'Add-on certificate courses for supplementary skills',
    ],
    facultySummary: 'Trained instructors guiding practical vocational proficiency.',
    projectsSummary: 'Hands-on portfolio items and practical skill demonstrations.',
    achievementsSummary: 'Advances the institutional mission of making students self-reliant and confident.',
  },
];

export const INFRASTRUCTURE_PHOTOS = [
  {
    name: 'infrastructure-hall',
    width: 1376,
    height: 768,
    alt: 'Spacious ICT-enabled seminar and lecture hall at Noble College',
  },
  {
    name: 'infrastructure-lab',
    width: 1376,
    height: 768,
    alt: 'Modern laboratory with male and female college students working at stations',
  },
  {
    name: 'about-campus',
    width: 896,
    height: 1200,
    alt: 'Library and academic reading hall with male and female students',
  },
];

export const INFRASTRUCTURE_CHAPTERS = [
  {
    kicker: '01 / Lecture Spaces',
    title: 'Smart & Spacious Classrooms',
    caption: '01 / Spacious ICT-Ready Classrooms',
    photoIndex: 0,
    copy: 'Well-lit, comfortable classrooms structured for focused instruction, interactive questioning, and collaborative discussion.',
  },
  {
    kicker: '02 / Practical Discovery',
    title: 'Modern Laboratories',
    caption: '02 / Modern Science & Computing Laboratories',
    photoIndex: 1,
    copy: 'Dedicated laboratory environments supporting hands-on experimentation, scientific observation, and practical training.',
  },
  {
    kicker: '03 / Collective Dialogue',
    title: 'Seminar Hall',
    caption: '03 / Institutional Seminar & Event Hall',
    photoIndex: 0,
    copy: 'A shared institutional forum for academic seminars, guest addresses, student presentations, and campus events.',
  },
  {
    kicker: '04 / Quiet Reading',
    title: 'Library & Reading Environment',
    caption: '04 / Library & Academic Reading Hall',
    photoIndex: 2,
    copy: 'Calm reading and study spaces supporting reference study, competitive exam preparation, and collaborative coursework.',
  },
  {
    kicker: '05 / Digital Pedagogy',
    title: 'ICT-Enabled Teaching & Digital Resources',
    caption: '05 / ICT-Enabled Teaching Tools',
    photoIndex: 0,
    copy: 'Information and Communication Technology integrated into teaching methods for visual clarity and active participation.',
  },
  {
    kicker: '06 / Academic Mentorship',
    title: 'Qualified Faculty Guidance',
    caption: '06 / Mentored Learning Environment',
    photoIndex: 1,
    copy: 'Committed educators providing attentive instruction, subject guidance, and supportive student encouragement.',
  },
];

export const ADDITIONAL_FACILITIES = [
  {
    title: 'Campus Architecture & Courtyard',
    desc: 'Structured academic blocks in Palavanatham designed for calm, accessible co-educational learning.',
    status: VERIFICATION_STATUS.VERIFIED,
  },
  {
    title: 'Digital Learning & ICT Tools',
    desc: 'Audio-visual presentation setups in classrooms and seminar venues enhancing conceptual clarity.',
    status: VERIFICATION_STATUS.VERIFIED,
  },
  {
    title: 'Sports & Physical Recreation',
    desc: 'Campus outdoor recreation and student fitness initiatives — exact grounds & equipment inventory awaiting confirmation.',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
  },
  {
    title: 'Student Transportation',
    desc: 'Bus routes and transport coverage details for Aruppukottai & Virudhunagar taluks are confirmed directly at the College Office.',
    status: VERIFICATION_STATUS.MISSING,
  },
];

export const STUDENT_LIFE_TIMELINE = [
  {
    num: '01',
    title: 'Academic Activities',
    copy: 'Interactive lectures, laboratory sessions, and coursework fostering scholarly discipline.',
  },
  {
    num: '02',
    title: 'Co-Curricular Forums',
    copy: 'Seminars, presentations, and departmental discussions expanding student perspectives.',
  },
  {
    num: '03',
    title: 'NSS & Red Ribbon Club',
    copy: 'Civic outreach, health awareness, and social responsibility across surrounding communities.',
  },
  {
    num: '04',
    title: 'Fine Arts & Cultural Life',
    copy: 'Institutional programmes, Fine Arts Club events, and student participation strengthening community spirit.',
  },
  {
    num: '05',
    title: 'Career & Competitive Coaching',
    copy: 'Free campus coaching for TNPSC, RRB, Banking, UPSC, and SSC alongside vocational skills.',
  },
  {
    num: '06',
    title: 'Personal Development',
    copy: 'Building communication confidence, self-reliance, and readiness for future steps.',
  },
];

export const ACHIEVEMENT_PILLARS = [
  {
    idx: '01',
    title: 'University Rank Holders',
    copy: 'Honouring learners who attain top academic standing in Madurai Kamaraj University examinations.',
  },
  {
    idx: '02',
    title: 'ISO 9001:2015 Quality Standard',
    copy: 'Certified quality management processes guiding academic delivery and institutional administration.',
  },
  {
    idx: '03',
    title: 'Student Research & Projects',
    copy: 'Celebrating meaningful progress in seminar presentations, laboratory projects, and co-curricular initiatives.',
  },
  {
    idx: '04',
    title: 'Conferences, MoUs & Recognition',
    copy: 'Verified institutional acknowledgements, foreign university MoUs, and voluntary collaborations confirmed via the Office.',
  },
];

export const ACHIEVEMENT_RECORDS = [
  {
    code: 'Record 01',
    title: 'University Rank Holders Roll',
    desc: 'Verified Madurai Kamaraj University Rank Holder Names, Programmes & Examination Years',
    status: VERIFICATION_STATUS.MISSING,
    to: '/contact',
    linkLabel: 'Request from Office',
  },
  {
    code: 'Record 02',
    title: 'Faculty & Student Publications',
    desc: 'Peer-reviewed articles, conference proceedings, and student research abstracts archive',
    status: VERIFICATION_STATUS.MISSING,
    to: '/contact',
    linkLabel: 'Enquire via Office',
  },
  {
    code: 'Record 03',
    title: 'Institutional Awards & MoUs',
    desc: 'Annual confirmation of active MoUs with foreign universities and international voluntary collaborations',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
    to: '/about#strengths',
    linkLabel: 'View Institutional Strengths',
  },
];

export const NIRF_RESOURCES = [
  {
    key: 'NIRF',
    code: 'NIRF',
    fullName: 'National Institutional Ranking Framework (NIRF)',
    desc: 'National Institutional Ranking Framework — Official data submissions & disclosures',
    tag: 'URL Pending Confirmation',
    status: VERIFICATION_STATUS.MISSING,
    type: 'modal',
  },
  {
    key: 'Rank Holders',
    code: 'MKU Ranks',
    fullName: 'Madurai Kamaraj University Rank Holders',
    desc: 'Madurai Kamaraj University Examination Roll of Honour & Academic Distinctions',
    tag: 'Archive Structured',
    status: VERIFICATION_STATUS.MISSING,
    type: 'anchor',
    href: '#rank-holders',
    linkLabel: 'Jump to Archive',
  },
  {
    key: 'NCTC',
    code: 'NCTC',
    fullName: 'NCTC Institutional Resource Portal',
    desc: 'Institutional Portal & Academic Training Resource Information',
    tag: 'URL Pending Confirmation',
    status: VERIFICATION_STATUS.MISSING,
    type: 'modal',
  },
  {
    key: 'DDE',
    code: 'DDE',
    fullName: 'Directorate of Distance Education (DDE)',
    desc: 'Directorate of Distance Education — Reference & Student Guidance',
    tag: 'URL Pending Confirmation',
    status: VERIFICATION_STATUS.MISSING,
    type: 'modal',
  },
];

export const ADMISSIONS_STEPS = [
  {
    step: '01',
    title: 'Explore Programmes',
    desc: 'Review UG (B.A., B.Sc., B.Com.) and PG (M.A., M.Sc., M.Com.) pathways aligned to your academic stream.',
  },
  {
    step: '02',
    title: 'Verify Eligibility & Course List',
    desc: 'Confirm exact subject specializations among our 14 courses and Madurai Kamaraj University prerequisites with the College Office.',
  },
  {
    step: '03',
    title: 'Prepare Documents',
    desc: 'Gather qualifying mark statements, Transfer Certificate, Community/Nativity records, and passport photographs (exact checklist issued by office).',
  },
  {
    step: '04',
    title: 'Submit Enquiry or Visit Campus',
    desc: 'Use our online Admission Enquiry builder or visit Palavanatham, Aruppukottai (Mon–Sat, 9:30 AM – 3:30 PM).',
  },
  {
    step: '05',
    title: 'Office Counselling & Enrolment',
    desc: 'Complete formal application, scholarship eligibility review, and fee confirmation in person with the Admissions Office.',
  },
];

export const ADMISSIONS_FAQS = [
  {
    q: 'What programmes does Noble College offer?',
    a: 'Noble College offers Undergraduate (B.A., B.Sc., B.Com.) and Postgraduate (M.A., M.Sc., M.Com.) programmes across Arts, Science, and Commerce streams under affiliation to Madurai Kamaraj University. The exact breakdown of all 14 courses is confirmed directly through the College Office.',
  },
  {
    q: 'What are the admission requirements?',
    a: 'Students seeking admission to Undergraduate (UG) or Postgraduate (PG) programmes must meet the eligibility criteria prescribed by Madurai Kamaraj University and the College Admission Office. Reach the office for specific course prerequisites and documentation.',
  },
  {
    q: 'Are fee details and scholarships available?',
    a: 'Fee schedules are issued directly by the College Administration each academic cycle and are not published online without official verification. Scholarships for deserving students are offered—eligibility schemes are confirmed at the Admissions Desk.',
  },
  {
    q: 'What facilities and career support are available on campus?',
    a: 'Our campus in Palavanatham, Aruppukottai provides spacious classrooms, modern laboratories, a seminar hall, quiet library and study spaces, ICT-enabled teaching, free coaching for TNPSC/RRB/Banking/UPSC/SSC exams, and vocational skill workshops.',
  },
  {
    q: 'How can students apply or get admission information?',
    a: 'Prepare your enquiry on the Apply Now page, visit the campus in Palavanatham during working hours (Monday–Saturday, 9:30 AM – 3:30 PM), call +91 76049 41838 or +91 63833 34110, or write to noblecoasw2018@gmail.com.',
  },
];

export const STORY_TIMELINE = [
  {
    tag: '2018 • Establishment',
    title: 'Founded in Palavanatham, Aruppukottai',
    copy: 'Noble College of Arts and Science was established in 2018 in Palavanatham, Aruppukottai Taluk, Virudhunagar District to make structured, supportive higher education accessible to learners across the region.',
  },
  {
    tag: 'Academic Alignment',
    title: 'Madurai Kamaraj University & ISO 9001:2015',
    copy: 'Operating under affiliation to Madurai Kamaraj University and certified to ISO 9001:2015 quality management standards, the institution maintains disciplined academic planning, modern laboratories, and ICT-enabled instruction.',
  },
  {
    tag: 'Present Day • Co-Educational',
    title: 'An Inclusive Higher Education Community',
    copy: 'As a co-educational college guided by the motto “FLY HIGH”, Noble College supports students across Arts, Science, and Commerce with qualified faculty, skill-oriented learning, free competitive coaching, and community engagement.',
  },
];

export const STRENGTH_PHOTOS = [
  {
    name: 'infrastructure-hall',
    width: 1376,
    height: 768,
    alt: 'Lecture and seminar hall with ICT presentation display at Noble College',
  },
  {
    name: 'infrastructure-lab',
    width: 1376,
    height: 768,
    alt: 'College students conducting laboratory practicals at Noble College',
  },
  {
    name: 'about-campus',
    width: 896,
    height: 1200,
    alt: 'Male and female students collaborating inside Noble College academic hall',
  },
  {
    name: 'student-life',
    width: 1200,
    height: 896,
    alt: 'Male and female college students collaborating outdoors on campus',
  },
];

export const INSTITUTIONAL_STRENGTHS = [
  {
    num: '01',
    photoIndex: 0,
    caption: '01 / World-class infrastructure across lecture and campus spaces',
    title: 'World-class infrastructure',
    copy: 'Purpose-built classrooms, seminar halls, and quiet reading areas organized for focused study.',
  },
  {
    num: '02',
    photoIndex: 1,
    caption: '02 / State-of-the-art laboratories for hands-on experimentation',
    title: 'State-of-the-art laboratories',
    copy: 'Dedicated practical stations enabling empirical learning across Science and computing streams.',
  },
  {
    num: '03',
    photoIndex: 2,
    caption: '03 / Well-qualified teachers providing close student mentorship',
    title: 'Well-qualified teachers',
    copy: 'Attentive educators dedicated to conceptual clarity and supportive academic mentoring.',
  },
  {
    num: '04',
    photoIndex: 0,
    caption: '04 / ICT-enabled teaching integrating modern visual tools',
    title: 'ICT-enabled teaching',
    copy: 'Digital presentation and audio-visual pedagogy enhancing classroom engagement.',
  },
  {
    num: '05',
    photoIndex: 2,
    caption: '05 / Free coaching for competitive examinations (TNPSC, RRB, Banking, UPSC, SSC)',
    title: 'Free coaching for competitive examinations',
    copy: 'Structured campus preparation supporting career readiness across public sector examinations.',
  },
  {
    num: '06',
    photoIndex: 3,
    caption: '06 / Vocational skill classes: typewriting, tailoring, embroidery and Aari work',
    title: 'Typewriting, tailoring, embroidery and Aari work classes',
    copy: 'Practical vocational workshops cultivating self-reliance alongside university degree study.',
  },
  {
    num: '07',
    photoIndex: 2,
    caption: '07 / Scholarships for deserving students (eligibility confirmed by College Office)',
    title: 'Scholarships for deserving students',
    copy: 'Institutional financial support initiatives—current criteria and schemes confirmed by the College Office.',
  },
  {
    num: '08',
    photoIndex: 1,
    caption: '08 / Certificate courses for additional practical skill development',
    title: 'Certificate courses for skill development',
    copy: 'Add-on learning tracks expanding technical competence alongside core UG and PG curricula.',
  },
  {
    num: '09',
    photoIndex: 0,
    caption: '09 / MoUs with foreign universities (active partnerships confirmed annually)',
    title: 'MoUs with foreign universities',
    copy: 'Institutional memorandum initiatives recorded in college archives—active agreements verified via College Office.',
  },
  {
    num: '10',
    photoIndex: 3,
    caption: '10 / Collaborative programmes with international voluntary organisations',
    title: 'Collaborative programmes with international voluntary organisations',
    copy: 'Service and outreach collaborations nurturing civic perspective—active schedules confirmed by the College Office.',
  },
];

/**
 * Leadership records preserve BOTH conflicting sources transparently rather than silently
 * favouring one over the other, tagged via VERIFICATION_STATUS.
 */
export const LEADERS_DATA = [
  {
    key: 'chairman',
    tabNum: '01',
    tabName: 'Chairman Office',
    tabRole: 'Needs Confirmation',
    index: '01 / 04',
    role: 'Founder & Chairman',
    name: 'Chairman — Verification Pending',
    quals: 'Conflicting source records retained below for transparency',
    desig:
      'React Source Record: Dr. A. Thangaraj (M.A., M.A., M.Phil., Ph.D., PGDES — Former Controller of Examinations, MKU). Legacy HTML Source Record: Dr. A.S.A. Jerald Gnanarathinam (Chairman, Noble Group of Institutions).',
    note: 'Direct record conflict identified during institutional audit. Contact College Administration to confirm current Chairman details.',
    status: VERIFICATION_STATUS.NEEDS_CONFIRMATION,
    monogram: 'CH',
    alt: 'Chairman office verification crest',
  },
  {
    key: 'correspondent',
    tabNum: '02',
    tabName: 'Correspondent Office',
    tabRole: 'Needs Confirmation',
    index: '02 / 04',
    role: 'Correspondent',
    name: 'Correspondent — Verification Pending',
    quals: 'Conflicting source records retained below for transparency',
    desig:
      'React Source Record: Mrs. T. Nagalakshmi (D.C.E., B.A., B.Ed., M.A., M.Phil., Ph.D.). Legacy HTML Source Record: Dr. N.R. Virgin Inigo (Correspondent & Principal, Noble Matric Hr. Sec. School).',
    note: 'Direct record conflict identified between legacy site and React data. Confirmation requested from College Management.',
    status: VERIFICATION_STATUS.NEEDS_CONFIRMATION,
    monogram: 'CR',
    alt: 'Correspondent office verification crest',
  },
  {
    key: 'vice-chairman',
    tabNum: '03',
    tabName: 'Vice Chairman Office',
    tabRole: 'Needs Confirmation',
    index: '03 / 04',
    role: 'Vice Chairman',
    name: 'Vice Chairman — Verification Pending',
    quals: 'Conflicting source records retained below for transparency',
    desig:
      'React Source Record: Er. T. Saravana Manikandan (B.E.). Legacy HTML Source Record: Er. J.V. Nijish (B.E., M.S. Sydney).',
    note: 'Both historical source designations are preserved openly until officially confirmed by the College Office.',
    status: VERIFICATION_STATUS.NEEDS_CONFIRMATION,
    monogram: 'VC',
    alt: 'Vice Chairman office verification crest',
  },
  {
    key: 'principal',
    tabNum: '04',
    tabName: 'Dr. S. Velmani',
    tabRole: 'Principal (Source Record)',
    index: '04 / 04',
    role: 'Principal',
    name: 'Dr. S. Velmani',
    quals: 'M.Com., M.Phil., Ph.D. (Legacy record also notes MBA., PGDCA., PGDPM., PGDFM.)',
    desig: 'Recorded in source archives as Principal, Noble College of Arts & Science for Women, Palavanatham, Virudhunagar.',
    note: 'Historical institutional source designation uses “for Women”; current Principal & Co-Educational title alignment awaiting official confirmation.',
    status: VERIFICATION_STATUS.OUTDATED,
    monogram: 'SV',
    alt: 'Principal office institutional crest',
  },
];

export const STUDENT_ACTIVITIES = [
  {
    cat: 'cocurricular',
    badge: 'Co-Curricular • Civic Service',
    title: 'National Service Scheme (NSS)',
    copy: 'Structured community service, rural outreach, and civic responsibility.',
  },
  {
    cat: 'cocurricular',
    badge: 'Co-Curricular • Awareness',
    title: 'Red Ribbon Club (RRC)',
    copy: 'Health awareness, peer education, and social wellbeing campaigns.',
  },
  {
    cat: 'cocurricular',
    badge: 'Co-Curricular • Expression',
    title: 'Fine Arts Club',
    copy: 'Creative expression, music, cultural performance, and collegiate talent.',
  },
  {
    cat: 'extracurricular',
    badge: 'Extra-Curricular • Skill',
    title: 'Typewriting',
    copy: 'Practical keyboard speed and office documentation proficiency.',
  },
  {
    cat: 'extracurricular',
    badge: 'Extra-Curricular • Craft',
    title: 'Tailoring',
    copy: 'Hands-on garment construction and independent vocational training.',
  },
  {
    cat: 'extracurricular',
    badge: 'Extra-Curricular • Embroidery',
    title: 'Aari Work',
    copy: 'Traditional ornamental embroidery artistry and creative design skill.',
  },
  {
    cat: 'extracurricular',
    badge: 'Competitive Coaching • State',
    title: 'TNPSC Coaching',
    copy: 'Guided preparation for Tamil Nadu Public Service Commission examinations.',
  },
  {
    cat: 'extracurricular',
    badge: 'Competitive Coaching • Central',
    title: 'RRB Preparation',
    copy: 'Aptitude, reasoning, and technical awareness for Railway Recruitment Boards.',
  },
  {
    cat: 'extracurricular',
    badge: 'Competitive Coaching • Finance',
    title: 'Banking Examination Preparation',
    copy: 'Quantitative aptitude, English fluency, and banking sector readiness.',
  },
  {
    cat: 'extracurricular',
    badge: 'Competitive Coaching • Civil Services',
    title: 'UPSC Preparation',
    copy: 'Foundational general studies, analytical reading, and current affairs.',
  },
  {
    cat: 'extracurricular',
    badge: 'Competitive Coaching • National',
    title: 'SSC Preparation',
    copy: 'Structured quantitative and verbal practice for Staff Selection Commission tests.',
  },
];

export const NEWS_EVENTS_ITEMS = [
  {
    slug: 'ug-pg-admissions-enquiry-open',
    category: 'announcements',
    categoryLabel: 'Announcement',
    dateLabel: 'Academic Session Enquiry',
    status: VERIFICATION_STATUS.VERIFIED,
    title: 'UG & PG Admission Enquiries Open at Palavanatham Campus',
    excerpt:
      'Prospective undergraduate (B.A., B.Sc., B.Com.) and postgraduate (M.A., M.Sc., M.Com.) applicants may contact the College Office for course details and eligibility.',
    image: 'hero-campus',
    imageWidth: 1376,
    imageHeight: 768,
    body: [
      'Noble College of Arts and Science invites prospective students and parents to connect with the Admissions Office regarding Undergraduate (B.A., B.Sc., B.Com.) and Postgraduate (M.A., M.Sc., M.Com.) programmes affiliated to Madurai Kamaraj University.',
      'Our 14-course portfolio spans Arts & Humanities, Science & Technology, and Commerce & Management. Exact subject combinations, seat availability, fee details, and document checklists are issued directly by the College Office.',
      'Office hours are Monday to Saturday, 9:30 AM – 3:30 PM (Sunday Closed). Reach us via +91 76049 41838, +91 63833 34110, or noblecoasw2018@gmail.com.',
    ],
  },
  {
    slug: 'free-competitive-exam-coaching-cell',
    category: 'workshops',
    categoryLabel: 'Coaching & Career',
    dateLabel: 'Campus Initiative',
    status: VERIFICATION_STATUS.VERIFIED,
    title: 'Free Coaching for TNPSC, RRB, Banking, UPSC & SSC Examinations',
    excerpt:
      'In line with the college vision of student employability, Noble College offers free campus coaching alongside regular degree programmes.',
    image: 'about-campus',
    imageWidth: 896,
    imageHeight: 1200,
    body: [
      'Consistent with our founding vision—“To enlighten young minds towards employability and to achieve holistic development”—Noble College supports enrolled learners with free campus coaching for major state and central competitive examinations.',
      'Guidance covers TNPSC, Railway Recruitment Board (RRB), Banking, UPSC, and Staff Selection Commission (SSC) pathways, complemented by quiet library and reading hall access.',
      'Current session timetables and registration details are coordinated on campus through the Competitive Exam Cell.',
    ],
  },
  {
    slug: 'vocational-skill-workshops',
    category: 'seminars',
    categoryLabel: 'Skill Development',
    dateLabel: 'Co-Curricular',
    status: VERIFICATION_STATUS.VERIFIED,
    title: 'Vocational Self-Reliance: Typewriting, Tailoring & Aari Work Classes',
    excerpt:
      'Alongside university degree study, students can build practical vocational skills through dedicated campus training and certificate courses.',
    image: 'student-life',
    imageWidth: 1200,
    imageHeight: 896,
    body: [
      'Noble College’s mission emphasizes imparting higher education to rural students with value-added education that fosters intellectual growth, self-reliance, and social responsibility.',
      'Students have access to vocational workshops in typewriting, tailoring, embroidery, and Aari work, as well as add-on certificate courses designed to broaden practical competencies.',
      'Contact the College Office for current semester enrolment schedules.',
    ],
  },
  {
    slug: 'nss-rrc-fine-arts-forums',
    category: 'cultural',
    categoryLabel: 'Campus Events',
    dateLabel: 'Annual Calendar Pending',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
    title: 'NSS Outreach, Red Ribbon Club & Fine Arts Cultural Calendar',
    excerpt:
      'Community service drives, health awareness forums, and cultural programmes — specific event dates await official annual calendar publication.',
    image: 'infrastructure-hall',
    imageWidth: 1376,
    imageHeight: 768,
    body: [
      'Student clubs including the National Service Scheme (NSS), Red Ribbon Club (RRC), and Fine Arts Club form the core of co-curricular life at Noble College.',
      'While club presence and institutional objectives are verified, specific upcoming event dates, guest speaker names, and past event reports are held pending official release from the Campus Activities Office.',
      'Check back or contact the College Office for the current semester’s approved event calendar.',
    ],
  },
  {
    slug: 'mku-exam-rank-archive-notice',
    category: 'announcements',
    categoryLabel: 'Academic Notice',
    dateLabel: 'Official Archive',
    status: VERIFICATION_STATUS.MISSING,
    title: 'Madurai Kamaraj University Examination Calendar & Rank Holders Update',
    excerpt:
      'Official semester examination dates and verified MKU rank holder citations are published here upon release by the Examination Office.',
    image: 'infrastructure-lab',
    imageWidth: 1376,
    imageHeight: 768,
    body: [
      'Noble College follows the Madurai Kamaraj University academic and examination framework across all UG and PG streams.',
      'To uphold strict factual accuracy, examination timetables, internal assessment dates, and university rank holder names are only published once officially issued by Madurai Kamaraj University and the College Academic Office.',
      'Enrolled students should consult campus notice boards and departmental coordinators for live circular updates.',
    ],
  },
];

export const VERIFIED_HIGHLIGHTS = [
  { val: '2018', label: 'Year of Establishment in Palavanatham, Aruppukottai' },
  { val: 'Co-Ed', label: 'Co-Educational Arts & Science Campus Community' },
  { val: 'ISO 9001:2015', label: 'Certified Quality Management System' },
  { val: 'MKU', label: 'Affiliated to Madurai Kamaraj University' },
];

export const CORE_VALUES = [
  {
    num: '01',
    title: 'Rural Empowerment',
    copy: 'Expanding access to structured, value-added higher education for learners across Palavanatham, Aruppukottai, and surrounding rural communities.',
  },
  {
    num: '02',
    title: 'Employability & Self-Reliance',
    copy: 'Integrating academic study with free competitive exam coaching and practical vocational skills to prepare confident, independent graduates.',
  },
  {
    num: '03',
    title: 'ISO Quality Discipline',
    copy: 'Upholding ISO 9001:2015 certified academic processes, transparent governance, and continuous improvement.',
  },
  {
    num: '04',
    title: 'Social Responsibility',
    copy: 'Cultivating civic ethics and community service through NSS, Red Ribbon Club, and inclusive peer mentorship.',
  },
];

export const ORGANOGRAM_NODES = [
  {
    level: '01',
    unit: 'Governing Management & Trust',
    role: 'Chairman, Correspondent & Vice Chairman Office',
    status: VERIFICATION_STATUS.NEEDS_CONFIRMATION,
  },
  {
    level: '02',
    unit: 'Principal & Academic Administration',
    role: 'Institutional Head, ISO Quality Cell & MKU Liaison',
    status: VERIFICATION_STATUS.OUTDATED,
  },
  {
    level: '03',
    unit: 'Academic Streams & Support Cells',
    role: 'Arts & Humanities, Science & Technology, Commerce & Management, Coaching & Skills',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
  },
  {
    level: '04',
    unit: 'Statutory & Student Welfare Committees',
    role: 'Anti-Ragging, ICC, Student Grievance Redressal, SC/ST Cell & NSS/RRC',
    status: VERIFICATION_STATUS.MISSING,
  },
];

export const STATUTORY_COMMITTEES = [
  {
    code: 'AR',
    name: 'Anti-Ragging Committee & Squad',
    scope: 'Zero-tolerance campus safety monitoring and UGC anti-ragging compliance.',
    status: VERIFICATION_STATUS.MISSING,
    note: 'Committee member names and dedicated helpline numbers awaiting official office upload.',
  },
  {
    code: 'ICC',
    name: 'Internal Complaints Committee (ICC / POSH)',
    scope: 'Safe, respectful co-educational environment and gender sensitization.',
    status: VERIFICATION_STATUS.MISSING,
    note: 'Presiding officer and committee roster awaiting confirmation from the Principal Office.',
  },
  {
    code: 'SGRC',
    name: 'Student Grievance Redressal Committee',
    scope: 'Structured academic and administrative feedback resolution for enrolled students.',
    status: VERIFICATION_STATUS.MISSING,
    note: 'Escalation matrix and grievance officer email awaiting administrative publication.',
  },
  {
    code: 'SC/ST',
    name: 'SC / ST Welfare & Equal Opportunity Cell',
    scope: 'Scholarship facilitation, academic support, and inclusive student welfare.',
    status: VERIFICATION_STATUS.MISSING,
    note: 'Cell coordinator roster awaiting official confirmation.',
  },
  {
    code: 'RTI',
    name: 'RTI & Public Information Officer (PIO)',
    scope: 'Statutory public disclosures and Right to Information correspondence.',
    status: VERIFICATION_STATUS.MISSING,
    note: 'Designated PIO and Appellate Authority details awaiting release.',
  },
  {
    code: 'IQAC',
    name: 'ISO 9001:2015 Quality Assurance Cell',
    scope: 'Continuous academic process discipline aligned to ISO 9001:2015 certification.',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
    note: 'ISO 9001:2015 institutional certification is verified; Quality Cell roster & NAAC status (if applicable) pending.',
  },
];

export const LIBRARY_DETAILS = [
  {
    label: 'Reading Environment',
    value: 'Quiet Campus Reading Hall',
    status: VERIFICATION_STATUS.VERIFIED,
  },
  {
    label: 'Working Hours',
    value: 'Mon – Sat: 9:30 AM – 3:30 PM',
    status: VERIFICATION_STATUS.VERIFIED,
  },
  {
    label: 'Book & Journal Holdings',
    value: 'Volume & Print Journal Count Pending Confirmation',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
  },
  {
    label: 'Digital E-Resources & OPAC',
    value: 'N-LIST / Digital Access Status Pending Confirmation',
    status: VERIFICATION_STATUS.MISSING,
  },
];

export const SCHOLARSHIP_PATHWAYS = [
  {
    category: 'Institutional Support',
    title: 'Scholarships for Deserving Students',
    desc: 'Noble College records financial support initiatives for deserving students; exact criteria and fee concessions are confirmed at the College Office.',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
  },
  {
    category: 'Government Schemes',
    title: 'State & Central Scholarship Facilitation',
    desc: 'Eligible BC / MBC / SC / ST / First-Graduate and state welfare scholarship guidance — applicable scheme list confirmed annually by the College Office.',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
  },
];

export const STUDENT_SUPPORT_SERVICES = [
  {
    title: 'Faculty Mentoring & Academic Counselling',
    desc: 'Attentive educators guide students on coursework, MKU semester preparation, and personal growth.',
    status: VERIFICATION_STATUS.VERIFIED,
  },
  {
    title: 'Career Guidance & Free Competitive Coaching',
    desc: 'Campus preparation for TNPSC, RRB, Banking, UPSC, and SSC examinations alongside vocational skills.',
    status: VERIFICATION_STATUS.VERIFIED,
  },
  {
    title: 'Campus Placement & Recruiter Cell',
    desc: 'Corporate placement drives, recruiter partnerships, and interview schedules await verified office publication.',
    status: VERIFICATION_STATUS.MISSING,
  },
  {
    title: 'Alumni Association & Network',
    desc: 'Alumni Association charter, office bearers, and registration portal awaiting official setup.',
    status: VERIFICATION_STATUS.MISSING,
  },
];

export const DOWNLOAD_DOCUMENTS = [
  {
    id: 'doc-prospectus',
    category: 'admissions',
    categoryLabel: 'Admissions',
    title: 'Noble College Admissions Prospectus & 14-Course Guide',
    desc: 'Official programme overview, subject specializations, and admission regulations.',
    status: VERIFICATION_STATUS.MISSING,
    officeNote: 'Request current-session print/PDF prospectus from Admissions Office (+91 76049 41838).',
  },
  {
    id: 'doc-fee-refund',
    category: 'admissions',
    categoryLabel: 'Admissions',
    title: 'Fee Structure & Fee Refund Policy',
    desc: 'Approved programme-wise fee schedule and cancellation/refund norms.',
    status: VERIFICATION_STATUS.MISSING,
    officeNote: 'Issued directly by College Administration during counselling.',
  },
  {
    id: 'doc-calendar',
    category: 'academics',
    categoryLabel: 'Academics',
    title: 'Academic Calendar & MKU Semester Schedule',
    desc: 'Working days, internal assessment windows, and Madurai Kamaraj University exam milestones.',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
    officeNote: 'Published on campus notice boards each semester.',
  },
  {
    id: 'doc-syllabi',
    category: 'academics',
    categoryLabel: 'Academics',
    title: 'UG & PG Curriculum & Syllabus Booklets',
    desc: 'Madurai Kamaraj University syllabus frameworks across Arts, Science, and Commerce.',
    status: VERIFICATION_STATUS.CONTENT_PENDING_VERIFICATION,
    officeNote: 'Confirm exact department syllabus codes with respective coordinators.',
  },
  {
    id: 'doc-conduct',
    category: 'policies',
    categoryLabel: 'Policies & Conduct',
    title: 'Student Code of Conduct & Campus Rules',
    desc: 'Attendance expectations, campus discipline, and co-educational guidelines.',
    status: VERIFICATION_STATUS.MISSING,
    officeNote: 'Handbook distributed at orientation; digital PDF awaiting publication.',
  },
  {
    id: 'doc-policies',
    category: 'policies',
    categoryLabel: 'Policies & Conduct',
    title: 'Institutional Quality, Anti-Ragging & IT Policies',
    desc: 'ISO 9001:2015 quality manual excerpts, anti-ragging policy, and grievance norms.',
    status: VERIFICATION_STATUS.MISSING,
    officeNote: 'Policy PDFs awaiting administrative release.',
  },
  {
    id: 'doc-iso-mku',
    category: 'disclosures',
    categoryLabel: 'Disclosures',
    title: 'MKU Affiliation & ISO 9001:2015 Certification Records',
    desc: 'Official affiliation letter and ISO 9001:2015 certificate copies.',
    status: VERIFICATION_STATUS.VERIFIED,
    officeNote: 'Institutional status verified; scanned PDF copies available for inspection at College Office.',
  },
  {
    id: 'doc-nirf-rti',
    category: 'disclosures',
    categoryLabel: 'Disclosures',
    title: 'NIRF Data Filing & RTI Mandatory Disclosure',
    desc: 'National Institutional Ranking Framework filings and statutory RTI officer details.',
    status: VERIFICATION_STATUS.MISSING,
    officeNote: 'External URLs and PDFs awaiting official confirmation.',
  },
];

