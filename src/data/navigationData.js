/**
 * NOBLE COLLEGE — INSTITUTIONAL NAVIGATION & FOOTER SITEMAP ARCHITECTURE
 * Main Navigation: Home, About, Academics, Campus, Admissions, Gallery, Contact + Apply Now CTA.
 * Mega Menus keep all inner routes one click away.
 */

export const TOP_BAR_LINKS = [
  { label: 'Admissions', to: '/admissions' },
  { label: 'NIRF & Disclosures', to: '/research-achievements#disclosures' },
  { label: 'Downloads', to: '/downloads' },
  { label: 'News & Events', to: '/news-events' },
];

export const PRIMARY_NAV_ITEMS = [
  {
    id: 'home',
    label: 'Home',
    path: '/',
    num: '01',
    matchPaths: ['/'],
  },
  {
    id: 'about',
    label: 'About',
    path: '/about',
    num: '02',
    matchPaths: ['/about'],
    megaMenu: {
      eyebrow: 'Institutional Identity',
      title: 'Rooted in Purpose Since 2018',
      featured: {
        title: 'About Noble College',
        summary:
          'Co-educational Arts & Science college in Palavanatham affiliated to MKU and ISO 9001:2015 Certified.',
        to: '/about',
        cta: 'Explore About Us',
      },
      columns: [
        {
          heading: 'History & Governance',
          links: [
            {
              label: 'Institutional Story (Est. 2018)',
              to: '/about#story',
              desc: 'Milestones & rural education mandate',
            },
            {
              label: 'Vision, Mission & Core Values',
              to: '/about#vision-mission',
              desc: 'Employability & self-reliance',
            },
            {
              label: 'Leadership & Organogram',
              to: '/about#leadership',
              desc: 'Stewardship & office verification',
            },
          ],
        },
        {
          heading: 'Strengths & Disclosures',
          links: [
            {
              label: 'Ten Institutional Strengths',
              to: '/about#strengths',
              desc: 'Labs, mentoring & exam coaching',
            },
            {
              label: 'Statutory Committees & RTI',
              to: '/research-achievements#committees',
              desc: 'Anti-Ragging, ICC, SC/ST & Grievance',
            },
            {
              label: 'Verification Register',
              to: '/research-achievements#verification-register',
              desc: '17-point audit transparency ledger',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'academics',
    label: 'Academics',
    path: '/academics',
    num: '03',
    matchPaths: ['/academics', '/departments', '/research-achievements', '/downloads'],
    megaMenu: {
      eyebrow: 'Madurai Kamaraj University Framework',
      title: 'UG & PG Programmes, Departments & Research',
      featured: {
        title: 'Interactive Degree Explorer',
        summary:
          'Explore B.A., B.Sc., B.Com., M.A., M.Sc., and M.Com. frameworks across 14 courses and 5 units.',
        to: '/academics',
        cta: 'Browse Programmes',
      },
      columns: [
        {
          heading: 'Streams & Departments',
          links: [
            {
              label: 'Undergraduate (B.A., B.Sc., B.Com.)',
              to: '/academics?level=ug',
              desc: '3-year semester degree frameworks',
            },
            {
              label: 'Postgraduate (M.A., M.Sc., M.Com.)',
              to: '/academics?level=pg',
              desc: 'Advanced disciplinary study',
            },
            {
              label: 'Departments & Skill Centres',
              to: '/departments',
              desc: 'Arts, Science, Commerce & Coaching',
            },
          ],
        },
        {
          heading: 'Research, Portals & Records',
          links: [
            {
              label: 'Research & Achievements',
              to: '/research-achievements',
              desc: 'Rank archives & MKU standards',
            },
            {
              label: 'NIRF, NCTC & DDE Portals',
              to: '/research-achievements#disclosures',
              desc: 'Statutory accreditations & URLs',
            },
            {
              label: 'Downloads, Syllabi & Policies',
              to: '/downloads',
              desc: 'Prospectus, calendars & circulars',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'campus',
    label: 'Campus',
    path: '/campus-life',
    num: '04',
    matchPaths: ['/campus-life', '/infrastructure', '/news-events'],
    megaMenu: {
      eyebrow: 'Palavanatham Campus Life',
      title: 'Facilities, Community & Bulletin',
      featured: {
        title: 'Campus Infrastructure Tour',
        summary:
          'Inspect smart classrooms, laboratories, reading library spaces, and campus facilities.',
        to: '/infrastructure',
        cta: 'Tour Facilities',
      },
      columns: [
        {
          heading: 'Student Life & Support',
          links: [
            {
              label: 'Campus Life & Timeline',
              to: '/campus-life',
              desc: 'Co-educational student community',
            },
            {
              label: 'Clubs (NSS, RRC & Fine Arts)',
              to: '/campus-life#clubs',
              desc: 'Civic service & cultural activities',
            },
            {
              label: 'Competitive Coaching & Skills',
              to: '/departments/competitive-coaching',
              desc: 'Free TNPSC, RRB, Banking, UPSC & SSC',
            },
          ],
        },
        {
          heading: 'Spaces & Dispatches',
          links: [
            {
              label: 'Library & Laboratories',
              to: '/infrastructure#library',
              desc: 'Academic labs & reading rooms',
            },
            {
              label: 'News, Notices & Events',
              to: '/news-events',
              desc: 'Campus dispatches & calendar',
            },
            {
              label: 'Campus Photo Gallery',
              to: '/campus-life#gallery',
              desc: 'Verified campus photographs',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'admissions',
    label: 'Admissions',
    path: '/admissions',
    num: '05',
    matchPaths: ['/admissions'],
    megaMenu: {
      eyebrow: 'Admissions Guidance',
      title: 'Join Noble College of Arts and Science',
      featured: {
        title: 'Admission Enquiry Builder',
        summary:
          'Prepare a structured UG or PG admission enquiry dossier for the Palavanatham College Office.',
        to: '/apply',
        cta: 'Open Apply Builder',
      },
      columns: [
        {
          heading: 'Admission Information',
          links: [
            {
              label: 'Admissions Process & Eligibility',
              to: '/admissions',
              desc: '5-step guided pathway & FAQs',
            },
            {
              label: 'Fees & Scholarships Policy',
              to: '/admissions#docs-fees-title',
              desc: 'Office verification & support schemes',
            },
          ],
        },
        {
          heading: 'Enquiry & Checklists',
          links: [
            {
              label: 'Required Documents & Downloads',
              to: '/downloads',
              desc: 'Prospectus & verification checklist',
            },
            {
              label: 'Apply Now (Prepare Dossier)',
              to: '/apply',
              desc: '4-step interactive enquiry form',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'gallery',
    label: 'Gallery',
    path: '/campus-life#gallery',
    num: '06',
    matchPaths: [],
  },
  {
    id: 'contact',
    label: 'Contact',
    path: '/contact',
    num: '07',
    matchPaths: ['/contact'],
  },
  {
    id: 'apply',
    label: 'Apply Now',
    path: '/apply',
    num: '08',
    isCta: true,
    matchPaths: ['/apply'],
  },
];

export const FOOTER_LINK_COLUMNS = [
  {
    heading: 'Quick Links',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About Noble College', to: '/about' },
      { label: 'Infrastructure', to: '/infrastructure' },
      { label: 'Campus Life & Gallery', to: '/campus-life' },
      { label: 'News & Announcements', to: '/news-events' },
      { label: 'Contact & Directions', to: '/contact' },
    ],
  },
  {
    heading: 'Academics',
    links: [
      { label: 'All Programmes (14 Courses)', to: '/academics' },
      { label: 'Undergraduate (UG)', to: '/academics?level=ug' },
      { label: 'Postgraduate (PG)', to: '/academics?level=pg' },
      { label: 'Departments & Skill Cells', to: '/departments' },
      { label: 'Research & Achievements', to: '/research-achievements' },
    ],
  },
  {
    heading: 'Admissions',
    links: [
      { label: 'Admissions Process', to: '/admissions' },
      { label: 'Apply Now (Enquiry)', to: '/apply' },
      { label: 'Fees & Scholarships', to: '/admissions#docs-fees-title' },
      { label: 'Downloads & Prospectus', to: '/downloads' },
      { label: 'NIRF & Disclosures', to: '/research-achievements#disclosures' },
    ],
  },
];

export const FOOTER_INSTITUTIONAL_LINKS = [
  { label: 'Mandatory Disclosures', to: '/research-achievements#disclosures' },
  { label: 'Statutory Committees', to: '/research-achievements#committees' },
  { label: 'Downloads & Policies', to: '/downloads' },
  { label: 'Verification Register', to: '/research-achievements#verification-register' },
];
