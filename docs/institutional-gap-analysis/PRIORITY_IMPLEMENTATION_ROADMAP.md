# Priority Implementation Roadmap (Noble College React Platform)

This roadmap outlines a disciplined, phased rollout to close the institutional gaps identified against `vvvcollege.org` **without breaking existing React 19 + Vite architecture, `#0B1D46` / `#70243B` / `#075B60` design tokens, Light (`#FFFFFF`) / Dark (`#000000`) theming, or GSAP + Motion animations.**

---

## Guiding Rules Before Any Code Changes
1. **Content-First Gate:** Never publish placeholder or copied VVV College facts. Sections marked `MISSING` or `NEEDS_CONFIRMATION` in `MISSING_CONTENT_REGISTER.md` stay behind explicit verification gates until confirmed by Noble College Administration.
2. **Reuse Existing Primitives:** Leverage `SectionHeader`, `StatusBadge`, `TiltCard`, `MagneticButton`, `Modal`, `SplitText`, `OptimizedImage`, `.filter-tab-bar`, `.register-row`, and `.resource-band` rather than inventing new UI libraries or styling systems.
3. **Zero Unnecessary Route Bloat:** Expand existing pages (`About`, `Academics`, `Departments`, `Infrastructure`, `CampusLife`, `Admissions`, `ResearchAchievements`) and introduce at most 1–2 focused utility hubs (`/downloads` and optionally `/disclosures` if separated from `/research-achievements`).

---

## Phase 1 — Immediate Structural & UX Improvements (Using Already-Verified Data)
*Goal: Improve discoverability, clean up codebase leftovers, and prepare empty institutional scaffolds without waiting on external PDFs.*

1. **Refine Navbar & Footer Discoverability (`Navbar.jsx`, `Footer.jsx`, `navigationData.js`):**
   - Enhance `Footer.jsx` to include direct anchor/route links to **Mandatory Disclosures**, **Statutory Committees**, **Downloads / Prospectus**, **Scholarships**, **Library**, and **Alumni Connect**.
   - Tighten desktop mega-menu link descriptions so `Infrastructure & Library`, `Verification Register`, and `Admissions Documents` are 1 click away from any page.
2. **Expand `CampusLife.jsx` & `Infrastructure.jsx` with Verified Support Structures:**
   - Add a **Student Welfare & Mentoring** section on `CampusLife.jsx` highlighting verified faculty mentorship, NSS/RRC outreach, and free competitive exam coaching pathways.
   - Add a structured **Library & Reading Hall** block on `Infrastructure.jsx` summarizing verified reading/reference support and clearly marking book counts/e-resources as awaiting office numbers.
3. **Codebase Hygiene (Only with User Approval):**
   - Archive or remove superseded unused page files (`Achievements.jsx`, `NIRF.jsx`, `StudentLife.jsx` and their 3 tiny CSS stubs) once confirmed unneeded, since `App.jsx` already redirects their legacy URLs cleanly.
   - Add Open Graph / canonical metadata per route or in `index.html`.

---

## Phase 2 — Critical Governance, Statutory Disclosures & Academic Core *(Requires Batch 1 Office Data)*
*Dependency: Management confirmation of Leadership, 14 Courses, Statutory Committees, and Fee/Prospectus rules.*

1. **Resolve Leadership Conflict (`About.jsx`, `collegeData.js`, `verificationRegister.js`):**
   - Replace conflicting Legacy vs. React placeholders for Chairman, Correspondent, Vice Chairman, and Principal with verified names, qualifications, **Principal's Welcome Message**, **Co-Educational title alignment**, and locally optimized WebP/AVIF portraits (`public/assets/images/leadership/`).
   - Add an interactive **Institutional Organogram** & **Governing Council** section under `/about#governance`.
2. **Publish Complete 14-Course Academic Matrix (`Academics.jsx`, `Departments.jsx`, `DepartmentDetail.jsx`):**
   - Upgrade from 6 broad degree categories to all **14 verified UG & PG programmes** with duration, eligibility, medium, and MKU course details.
   - Expand `/departments/:slug` from 5 broad cells to real academic departments featuring **Department Overview, Faculty Profiles, Laboratories, Syllabi, Projects, and Activities**.
3. **Statutory & Mandatory Disclosures Section (`/research-achievements#committees` or `/disclosures`):**
   - Publish verified rosters and helplines for **Anti-Ragging Committee**, **Internal Complaints Committee (ICC / POSH)**, **Student Grievance Redressal Committee (SGRC)**, **SC/ST Cell**, and **RTI Public Information Officer**.
   - Link verified **MKU Affiliation Proof** and **ISO 9001:2015 Certificate**.
4. **Admissions Fee, Refund & Scholarship Clarity (`Admissions.jsx`):**
   - Publish approved **Prospectus PDF**, **Fee Structure**, **Fee Refund Policy**, **Important Dates**, and categorized **Government + Institutional Scholarships** with eligibility timelines.

---

## Phase 3 — Digital Document Repository, Career Cell & Student Services *(Requires Batch 2 Office Data)*
*Dependency: PDFs, Library stats, Placement/Coaching data, Transport routes, Alumni details.*

1. **Centralized Downloads & Policies Repository (`/downloads`):**
   - Build a filterable/searchable document hub reusing `.filter-tab-bar` and `.resource-band` styles, categorized into:
     - `Admissions & Prospectus`
     - `Academic Calendars & Syllabi`
     - `Institutional Policies & Code of Conduct`
     - `Statutory Disclosures & Forms`
2. **Library & Digital Resources Upgrade (`Infrastructure.jsx` or `/academics`):**
   - Publish verified book/journal counts, library rules/timings, librarian contact, and active e-resource subscriptions (e.g., INFLIBNET N-LIST if applicable).
3. **Placement, Career Guidance & Competitive Coaching Hub (`CampusLife.jsx` / `/departments/competitive-coaching`):**
   - Integrate verified placement drives, recruiter names (if applicable), resume/interview guidance, and structured schedules for free TNPSC, RRB, Banking, UPSC, and SSC coaching.
4. **Transport Routes & Sports Facilities (`Infrastructure.jsx`):**
   - Publish verified college bus route table and sports grounds/equipment overview.
5. **Alumni Association & Connect (`CampusLife.jsx` or `/about`):**
   - Add Alumni Association overview, objectives, and an Alumni Connect / Registration enquiry form (matching `Contact.jsx` validation + fallback pattern).

---

## Phase 4 — Live Institutional Publishing, Forms Backend & Full QA
1. **Populate Live News, Circulars & Event Galleries (`NewsEvents.jsx`):**
   - Replace undated notices with dated institutional circulars, MKU exam announcements, NSS/Fine Arts reports, and real campus event photography.
2. **Populate Research, Publications, MoUs & Rank Holders (`ResearchAchievements.jsx`):**
   - Add verified MKU Rank Holders roll, faculty publications, conference citations, active MoUs, and verified NIRF / NCTC / DDE portal URLs.
3. **Optional Backend / Form Webhook Integration:**
   - Connect `ApplyNow.jsx` and `Contact.jsx` to an official college email/API service (e.g., Formspree, institutional PHP/Node endpoint, or CRM) so submissions transmit directly instead of relying solely on client `mailto:` drafts.
4. **Cross-Device & Accessibility QA:**
   - Run full Lighthouse, keyboard navigation, Light/Dark contrast audit, and live Chrome desktop/mobile viewport testing after each phase.
