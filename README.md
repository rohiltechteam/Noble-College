# Noble College — React 19 + Vite Digital Platform

Modern co-educational institutional website for **Noble College of Arts and Science**, located at Palavanatham, Aruppukottai Taluk, Virudhunagar, Tamil Nadu – 626004 (Affiliated to Madurai Kamaraj University & ISO 9001:2015 Certified).

## Tech Stack

- **React 19** + **React Router 7** (`React.lazy` + `Suspense` route splitting)
- **Vite 6** with manual vendor chunk splitting (`react-vendor`, `motion-vendor`, `gsap-vendor`, `icons-vendor`)
- **GSAP 3.12.5 + ScrollTrigger** (scoped inside `gsap.context` & `gsap.matchMedia`)
- **Motion for React (`motion/react`)** (page transitions, mega menus, `layoutId` pills, modals, accordions, 3D tilt, magnetic buttons)
- **Sharp** (`scripts/optimize-images.mjs` generating responsive AVIF & WebP variants)
- **Lucide React** & Modular CSS Design Tokens (`src/styles/variables.css`)

## Commands

```bash
# Development server
npm run dev

# Optimize campus photography (AVIF + WebP)
node scripts/optimize-images.mjs

# Production build
npm run build

# Preview production build
npm run preview
```

## Brand & Theme System

- **Navy Blue**: `#0B1D46` (Dominant identity)
- **Royal Burgundy**: `#70243B` (Primary highlights)
- **Deep Teal**: `#075B60` (Complementary accents)
- **Light Theme**: `#FFFFFF` background/surface, `#0B1D46` primary text, `#424854` secondary text, `#E5E7EB` border
- **Dark Theme**: `#000000` background, `#101010` surface, `#FFFFFF` primary text, `#D0D0D0` secondary text, `#292929` border
- Persisted via `localStorage` (`noble-college-theme`) and applied before first paint in `index.html`.

## Sitemap (11 Pages + Detail Routes)

- `/` — Home (14 editorial sections)
- `/about` — About Us (Overview, 2018 Story, Vision/Mission, Values, Strengths, Leadership Verification, Governance)
- `/academics` — Academics (UG/PG Explorer, Methodology, Faculty, Calendar & Resources)
- `/departments` & `/departments/:slug` — Departments & Support Cells Directory + Profiles
- `/campus-life` — Campus Life (Community, Horizontal Timeline, Filterable Activities, Gallery)
- `/infrastructure` — Infrastructure & Facilities (Scroll-linked Facilities Tour)
- `/admissions` — Admissions (Eligibility, 5-Step Process, Documents, Fees/Scholarships Status, FAQ)
- `/research-achievements` — Research, Achievements, NIRF/NCTC/DDE Disclosures & 17-Point Verification Register
- `/news-events` & `/news-events/:slug` — News, Announcements & Events
- `/contact` — Contact, Interactive Map, Department Desks & Enquiry Form
- `/apply` — Multi-step Admission Enquiry Builder

## Content Accuracy & Verification

All institutional records are centralized in `src/data/collegeData.js` and `src/data/verificationRegister.js`. Items with conflicting or unconfirmed details (such as leadership records across legacy and React sources, exact 14-course syllabus breakdowns, faculty roster, fee schedules, NIRF/NCTC/DDE URLs, and rank holder records) are explicitly flagged via `VERIFICATION_STATUS` rather than fabricated.
