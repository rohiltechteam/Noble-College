# Recommended Noble College Website Structure

This architecture aligns Noble College's React 19 + Vite SPA (`D:\Projects\Noble_College\noble-college`) with higher-education compliance and usability standards benchmarked against VVV College—while preserving Noble College's **brand identity** (`#0B1D46` Navy, `#70243B` Royal Burgundy, `#075B60` Deep Teal, `#FFFFFF` Light / `#000000` Dark), **GSAP + Motion architecture**, and **non-autonomous, MKU-affiliated, co-educational** reality.

---

## 1. Recommended Navigation Architecture (Anti-Clutter, High-Discoverability)

VVV College suffers from an overloaded top bar with 30+ deeply nested links. Noble College's current 10-item bar (`Home` through `Apply Now`) is cleaner, and can accommodate all missing institutional portals **without adding top-bar clutter** by refining mega-menus and expanding the footer.

### Recommended Top Bar (8 Core Links + Theme Toggle + `Apply Now` CTA = 9 Navigation Targets)
1. **Home** (`/`)
2. **About Us** (`/about`) — *Mega Menu:*
   - Institutional Overview & 2018 Story
   - Vision, Mission, Core Values & Motto (`FLY HIGH`)
   - Leadership, Principal's Message & Organogram
   - Governance, Statutory Committees & Mandatory Disclosures (`/disclosures` or `#disclosures`)
3. **Academics** (`/academics`) — *Mega Menu:*
   - Undergraduate & Postgraduate Programmes (14 Courses)
   - Departments Directory (`/departments`)
   - Academic Calendar & MKU Examination Guidelines (`/academics#calendar`)
   - Faculty Directory (`/academics#faculty`) & Library / E-Resources (`/infrastructure#library`)
4. **Departments** (`/departments`) — *Mega Menu:*
   - Arts & Humanities Streams
   - Science & Technology Streams
   - Commerce & Management Streams
   - Competitive Exam Coaching Cell & Vocational Skill Centre
5. **Campus** (`/campus-life`) — *Mega Menu:*
   - Campus Life, Clubs & Associations (NSS, RRC, Fine Arts)
   - Infrastructure, Laboratories & Library (`/infrastructure`)
   - Placement, Career Guidance & Coaching (`/campus-life#career`)
   - Student Support, Counselling & Alumni (`/campus-life#support`)
6. **Admissions** (`/admissions`) — *Mega Menu:*
   - Admission Process & Eligibility
   - Fee Structure, Refund Policy & Scholarships
   - Prospectus & Downloads (`/downloads` or `/resources`)
   - Admissions FAQs & Online Enquiry (`/apply`)
7. **Quality & Research** (`/research-achievements`) — *Mega Menu:*
   - ISO 9001:2015 Quality Cell (IQAC) & Accreditations
   - Research, Publications & MoUs
   - University Rank Holders & Awards
   - NIRF, NCTC, DDE & Verification Register
8. **News & Contact** (or keep **News & Events** `/news-events` + **Contact** `/contact` cleanly as separate top-level items with compact spacing)
9. **Apply Now** (`/apply`) — *Distinctive Royal Burgundy CTA button*

> **Design Note:** Keeping the exact 10 top-level labels from the current `Navbar.jsx` works well on `>=1280px`; if keeping all 10, moving **Downloads / Statutory Disclosures / Policies / Alumni** into Mega Menus + Footer ensures zero horizontal crowding.

---

## 2. Recommended Footer Architecture (5-Column Institutional Directory)

Expand `Footer.jsx` from basic page links into a comprehensive compliance & stakeholder footer:

| Column 1: Brand & Credentials | Column 2: Institution & Governance | Column 3: Academics & Admissions | Column 4: Student & Statutory Portals | Column 5: Campus Office |
| :--- | :--- | :--- | :--- | :--- |
| Crest + `Noble College` | About Us (`/about`) | All Programmes (`/academics`) | Downloads & Prospectus (`/downloads`) | Full Palavanatham Address |
| Co-Educational Higher Education | Leadership & Organogram | Departments (`/departments`) | Mandatory Disclosures & RTI | Email (`noblecoasw2018@gmail.com`) |
| Est. 2018 &bull; MKU Affiliated | Infrastructure & Library (`/infrastructure`) | Admissions & Eligibility (`/admissions`) | Statutory Committees (Anti-Ragging / ICC / Grievance) | Phones (`+91 76049 41838` / `+91 63833 34110`) |
| ISO 9001:2015 Certified | News & Events (`/news-events`) | Fee Structure & Scholarships | Policies & Code of Conduct | Hours (`Mon–Sat: 9:30 AM – 3:30 PM`) |
| | Alumni Connect | Apply Now (`/apply`) | NIRF, NCTC, DDE & Verification Register | Google Maps Link |

---

## 3. Recommended Page & Section Blueprint (Zero Page Duplication)

To avoid overlapping or thin pages, organize Noble College's complete institutional content across these cohesive pages:

### A. Institutional Information (`/about`)
- **Institutional Overview & Snapshot:** Est. 2018, Co-Ed, MKU Affiliation, ISO 9001:2015.
- **History & Milestones (2018–Present):** Scrubbed timeline.
- **Vision, Mission, Core Values & `FLY HIGH` Motto.**
- **Leadership, Principal's Message & Organogram:** Confirmed Management roster, Principal's full message + portrait, visual reporting organogram.
- **10 Institutional Strengths:** Interactive photo + feature index.
- **Governance & Recognition:** Governing Council, ISO scope, MKU recognition.

### B. Academic Information (`/academics` + `/departments` + `/departments/:slug`)
- **Academics (`/academics`):**
  - Complete **14-Course Matrix** (Degree, Specialization, Duration, Medium, Eligibility).
  - **Curriculum & Teaching Methodology:** MKU semester framework, ICT pedagogy, certificate add-ons.
  - **Faculty Overview & Directory:** Filterable/grouped list once verified by office.
  - **Academic Calendar & MKU Examination Guidelines:** Current semester calendar PDF, MKU exam portal links, academic verification guidance (clearly scoped as MKU-affiliated, not autonomous CoE).
- **Departments (`/departments` & `/departments/:slug`):**
  - Expand from 5 broad cells to **individual academic departments** (aligned to the 14 verified courses) + Support Cells (Competitive Coaching, Vocational Skills).
  - Each detail page includes: Overview, Faculty Profiles, Laboratories & Equipment, Syllabus & Learning Outcomes (PDFs), Student Projects, Department Activities, Achievements/MoUs.

### C. Admissions (`/admissions` + `/apply`)
- **Admissions (`/admissions`):**
  - Available UG & PG Programmes + Subject-wise Eligibility table.
  - 5-Step Admission Process Timeline + Important Dates.
  - Required Documents Checklist (downloadable PDF).
  - **Fee Structure & Fee Refund Policy** (clear office-approved schedule).
  - **Scholarships Matrix** (State/Central Govt + Institutional merit/need support + timeline).
  - Interactive FAQ Accordion.
- **Apply Now (`/apply`):**
  - Retain the 4-step interactive Application / Admission Enquiry Builder (with explicit transparency notice unless connected to a backend/CRM).

### D. Campus, Infrastructure & Student Services (`/infrastructure` + `/campus-life`)
- **Infrastructure & Facilities (`/infrastructure`):**
  - Interactive 6-chapter tour (Smart Classrooms, Science/Computer Labs, Seminar Hall, Library, ICT Tools, Faculty).
  - **Dedicated Library & Digital Resources Section:** Holdings count, reading room capacity, e-resources (N-LIST/DELNET if subscribed), timings, library rules.
  - **Auxiliary Facilities:** Verified Transport Bus Routes, Sports Facilities, Canteen/First-Aid/Accessibility (if confirmed).
- **Campus Life (`/campus-life`):**
  - **Clubs & Associations:** NSS, Red Ribbon Club (RRC), Fine Arts Club, departmental forums.
  - **Career Guidance, Placement & Free Coaching Cell:** Free TNPSC/RRB/Banking/UPSC/SSC coaching + campus placement drives/recruiters (if applicable) + career resources.
  - **Student Support & Welfare:** Mentoring system, personal/career counselling, Grievance Redressal pathway.
  - **Alumni Network:** Alumni association overview & Alumni Connect registration form/link.
  - Horizontal Campus Timeline & Lightbox Photo Gallery.

### E. Recognition, Statutory Disclosures & Document Repository (`/research-achievements` + New `/downloads` & `/disclosures` or unified sections)
To avoid creating 5 thin pages while matching VVV's statutory completeness:
1. **Option 1 (Recommended — Clean & Focused):** Add **one new route `/downloads`** (Digital Document & Policy Repository) and expand `/research-achievements` with dedicated **Statutory Disclosures & Committees** + **IQAC / ISO Quality Cell** sections (accessible directly via `/research-achievements#disclosures` and `/research-achievements#committees`).
2. **Contents of Statutory Disclosures & Policies:**
   - **Mandatory Disclosures:** MKU Affiliation details, ISO 9001:2015 Certificate, RTI Public Information Officer (PIO) details, NIRF / NCTC / DDE official URLs.
   - **Statutory & Welfare Committees:** Anti-Ragging Committee & Helpline, Internal Complaints Committee (ICC / POSH), Student Grievance Redressal Committee (SGRC), SC/ST Welfare Cell.
   - **Institutional Policies & Code of Conduct:** Student Code of Conduct, Faculty Code of Ethics, Green Campus / IT / Academic Quality Policies.
3. **Contents of Document Repository (`/downloads`):**
   - Filterable/searchable table of verified PDFs grouped by: `Admissions & Prospectus`, `Academic Calendars & Syllabi`, `Policies & Code of Conduct`, `Mandatory Disclosures & Forms`.

### F. News, Events & Contact (`/news-events` + `/news-events/:slug` + `/contact`)
- **News & Events:** Category tabs (`Announcements`, `Circulars & Exams`, `Workshops & Seminars`, `Cultural & NSS`, `Achievements`), dated cards, and event gallery support.
- **Contact:** Official address, phones, email, working hours, interactive Google Map, Department Contact table, General vs. Admission Enquiry form, and direct `tel:` / `mailto:` / copy actions.
