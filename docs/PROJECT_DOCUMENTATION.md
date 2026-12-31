<div align="center">

# INTERNMATCH
### Weighted Internship Discovery, Matching & Application Tracking System

**A Project Report Submitted in Partial Fulfillment of the Requirements**  
**for the Award of the Degree of**  
**[Bachelor of Technology / Bachelor of Science / Master of Computer Applications]**  
**in [Department / Branch Name]**

<br/>

**Submitted By**  
**[Student Name]**  
Roll No.: **[Roll Number]**

**GitHub Repository:** [https://github.com/karthikraobalguri-ship-it/intern-match-pro](https://github.com/karthikraobalguri-ship-it/intern-match-pro)

<br/>

**Under the Guidance of**  
**[Guide Name], [Designation]**

<br/>

**[Department Name]**  
**[College / University Name]**  
**[City, State — PIN]**  
**Academic Year: [2026–2027]**

</div>

---

## CERTIFICATE

This is to certify that the project report entitled **"InternMatch: Weighted Internship Discovery, Matching & Application Tracking System"** is a bonafide record of the work carried out by **[Student Name]** (Roll No.: **[Roll Number]**) under my supervision and guidance during the academic year **[2026–2027]**, in partial fulfillment of the requirements for the award of the degree of **[Degree Name]** in **[Department Name]** at **[College / University Name]**.

<br/><br/>

| | |
|---|---|
| ____________________________ | ____________________________ |
| **Project Guide** | **Head of the Department** |
| [Guide Name] | [HOD Name] |
| [Designation] | [Department Name] |
| Date: ____________ | Date: ____________ |

<br/>

**External Examiner:** ____________________________ &nbsp;&nbsp;&nbsp;&nbsp; **Date:** ____________

---

## DECLARATION

I hereby declare that the project report entitled **"InternMatch: Weighted Internship Discovery, Matching & Application Tracking System"** submitted to **[College / University Name]** is a record of original work carried out by me under the guidance of **[Guide Name]**. The information and code presented in this report have not been submitted earlier for the award of any other degree, diploma, or fellowship.

<br/>

**Place:** [City]  
**Date:** [Date]  
**Signature of the Student:** ____________________________  
**[Student Name] ([Roll Number])**

---

## ACKNOWLEDGEMENT

I express my sincere gratitude to my project guide, **[Guide Name]**, for continuous guidance, technical feedback, and encouragement throughout the design and implementation of **InternMatch**. I also thank **[HOD Name]**, Head of the Department of **[Department Name]**, and the faculty members of **[College / University Name]** for providing the infrastructure and academic environment required to complete this work.

Finally, I thank my family and peers for their steady support and constructive testing feedback during development.

---

## ABSTRACT

Finding relevant internships is often frustrating for students because traditional job boards display unranked lists and opaque keyword matches without explaining why a listing fits—or does not fit—an applicant's profile. **InternMatch** addresses this problem by combining curated internship discovery with a transparent, deterministic **four-factor weighted matching engine** and an integrated application tracker.

Built as a responsive single-page web application using **React 18**, **Vite**, **Tailwind CSS**, **React Router v6**, and **Lucide Icons**, InternMatch evaluates every internship against a student's structured profile using fixed, explainable weights: **Skills (50%)**, **Education (20%)**, **Interests (20%)**, and **Location (10%)**. Optional fields—**Experience**, **Projects**, and **Certifications**—never alter the primary weights; instead, they break ties deterministically between equally scored roles.

Key capabilities include authenticated session routing, live multi-criteria search and filtering across 12 domains and 6 locations, detailed role pages with matched versus missing skill feedback, bookmarking, automatic application tracking with editable statuses and notes, and client-side persistence via `localStorage`.

**Keywords:** *Internship Matching, Weighted Scoring Algorithm, React, Vite, Tailwind CSS, Explainable Recommendation, Application Tracking System.*

---

## TABLE OF CONTENTS

1. **Chapter 1 — Introduction**
   - 1.1 Background
   - 1.2 Problem Statement
   - 1.3 Objectives
   - 1.4 Scope of the Project
2. **Chapter 2 — Existing System vs. Proposed System**
   - 2.1 Limitations of Traditional Portals
   - 2.2 Advantages of InternMatch
3. **Chapter 3 — System Requirements & Feasibility Study**
   - 3.1 Hardware Requirements
   - 3.2 Software Requirements
   - 3.3 Functional Requirements
   - 3.4 Non-Functional Requirements
4. **Chapter 4 — System Architecture & Design**
   - 4.1 High-Level Architecture Diagram
   - 4.2 User Workflow Flowchart
   - 4.3 Data Model (Entity Relationship Diagram)
   - 4.4 Weighted Matching Engine & Pseudocode
   - 4.5 User Interface Design System
5. **Chapter 5 — Implementation Details**
   - 5.1 Project Folder Structure
   - 5.2 Application Routes
   - 5.3 Core Modules & Responsibilities
6. **Chapter 6 — Dataset Specification**
   - 6.1 Summary of All 14 Curated Internship Listings
7. **Chapter 7 — Testing & Verification**
   - 7.1 Testing Strategy
   - 7.2 Functional Test Cases & Results
8. **Chapter 8 — Installation, Build & GitHub Deployment**
9. **Chapter 9 — Conclusion & Future Enhancements**
10. **References**
11. **Appendix A — Spiral Binding Print Checklist**

---

## CHAPTER 1 — INTRODUCTION

### 1.1 Background
Internships bridge academic learning and professional practice. However, students routinely browse dozens of listings across scattered websites, manually comparing required skills, qualifications, work modes, and locations. Without transparent feedback on fit, applicants frequently apply to mismatched roles or miss strong opportunities.

### 1.2 Problem Statement
Conventional internship portals suffer from three core gaps:
1. **Opaque Ranking:** Students are not told *why* one internship appears before another.
2. **Missing Skill-Gap Feedback:** Listings show requirements but do not highlight which skills a student already meets versus needs to learn.
3. **Fragmented Tracking:** Bookmarking, external applications, status updates, and personal notes are split across browsers and spreadsheets.

### 1.3 Objectives
- Build an accessible, responsive web application for browsing and filtering internships across multiple technical and non-technical domains.
- Implement a transparent, deterministic **4-factor weighted matching engine** (`Skills 50%`, `Education 20%`, `Interests 20%`, `Location 10%`) with tie-breaking rules.
- Display clear visual match breakdowns, highlighting matched skills and skills to build.
- Provide integrated bookmarking (**Saved**) and automatic application status tracking (**Applications**) triggered on clicking **Apply**.
- Deliver a clean, standalone React/Vite codebase ready for local execution, GitHub version control, and future backend integration.

### 1.4 Scope of the Project
The application supports student onboarding (authentication & profile creation), 14 curated internship listings spanning 12 domains, dynamic search and 5-way filtering, explainable scoring, bookmarking, and application status management. State persistence uses browser `localStorage`, enabling zero-configuration offline demonstration and easy migration to a REST or cloud database backend.

---

## CHAPTER 2 — EXISTING SYSTEM VS. PROPOSED SYSTEM

| Aspect | Existing Job Boards | InternMatch (Proposed System) |
|---|---|---|
| **Scoring Transparency** | Black-box or unranked lists | Explicit 0–100% score split across 4 fixed weights |
| **Skill Gap Visibility** | Manual comparison by student | Automatic **Matched skills** vs. **Skills to build** pills |
| **Tie-Breaking Policy** | Arbitrary / paid promotion | Deterministic tie-breaker using experience, projects, certifications |
| **Application Tracking** | External spreadsheet needed | One-click auto-tracking with status selector & notes |
| **UI Focus & Noise** | Cluttered ads and popups | Editorial forest-green & sage minimalist design system |
| **Local Portability** | Server-locked | Standalone Vite + React SPA runnable anywhere |

---

## CHAPTER 3 — SYSTEM REQUIREMENTS & FEASIBILITY STUDY

### 3.1 Hardware Requirements
- **Processor:** Dual-core 2.0 GHz or higher
- **RAM:** 4 GB minimum (8 GB recommended for smooth development)
- **Storage:** 500 MB free disk space (including `node_modules` and build artifacts)
- **Display:** 1280×720 or higher (responsive layout supports mobile screens ≥ 360px)

### 3.2 Software Requirements
- **Operating System:** Windows 10/11, macOS, or Linux
- **Runtime:** Node.js v18+ (verified on v24.22.1) and npm v9+ (verified on v11.19.1)
- **Browser:** Modern Chromium, Firefox, Safari, or Edge
- **Core Stack:** React `18.3.1`, React Router DOM `6.28.0`, Vite `6.0.5`, Tailwind CSS `3.4.16`, Lucide React `0.469.0`
- **Version Control:** Git + GitHub

### 3.3 Functional Requirements
- **FR-01 Authentication:** Users can sign in, register, request a password reset, and sign out; private routes redirect to `/login`.
- **FR-02 Profile Management:** Users can enter personal info, education level/course/college, technical & soft skills (tag inputs with autocomplete), preferred domain & interests, preferred location, experience, dynamic projects, certifications, and resume file selection (`.pdf`, `.doc`, `.docx`).
- **FR-03 Search & Filtering:** Users can search by title/company/domain and filter by Domain, Location, Skill, Internship Type, and Sort Order (`Best match`, `Newest`, `Highest match`).
- **FR-04 Match Scoring:** Every internship computes a score (0–100) with per-factor breakdowns and human-readable reasoning.
- **FR-05 Bookmarking:** Users can save/unsave any listing from the list view, detail view, matches view, or saved view.
- **FR-06 Application Tracking:** Clicking **Apply** opens the employer link in a new tab and automatically records the application with editable status (`Applied`, `Under review`, `Interview`, `Offer`, `Rejected`) and notes.

### 3.4 Non-Functional Requirements
- **Usability:** Clear visual hierarchy, pill navigation, mobile horizontal scroll bar, accessible `aria-label` / `aria-pressed` attributes.
- **Performance:** Client-side filtering and scoring compute in under 5 ms across listings; Vite optimizes production bundles.
- **Maintainability:** Modular separation across `data/`, `utils/`, `context/`, `components/`, and `pages/`.
- **Portability:** Zero external API keys or database servers required to run locally.

---

## CHAPTER 4 — SYSTEM ARCHITECTURE & DESIGN

### 4.1 High-Level Architecture Diagram

```mermaid
flowchart TD
    U["Student Browser"] --> R["React Router v6 (App.jsx)"]
    R --> PR["ProtectedRoute Guard"]
    PR --> L["Layout Shell (Sticky Header + Nav Pills)"]
    L --> P1["DashboardPage"]
    L --> P2["InternshipsPage"]
    L --> P3["InternshipDetailPage"]
    L --> P4["MatchesPage"]
    L --> P5["ApplicationsPage"]
    L --> P6["SavedPage"]
    L --> P7["ProfilePage"]

    P1 & P2 & P3 & P4 & P5 & P6 & P7 --> CTX["AppContext (State & Persistence)"]
    CTX <--> LS["Browser localStorage (internmatch_state_v1)"]
    P1 & P2 & P3 & P4 & P6 --> ME["Matching Engine (src/utils/matching.js)"]
    ME --> DS["Internship Dataset (src/data/internships.js)"]
```

### 4.2 User Workflow Flowchart

```mermaid
flowchart LR
    A["Open InternMatch"] --> B{"Signed in?"}
    B -- "No" --> C["Login / Register"]
    C --> D["Dashboard"]
    B -- "Yes" --> D
    D --> E{"Profile complete?"}
    E -- "No" --> F["Create Profile (/profile)"]
    F --> G["Save & See Matches (/matches)"]
    E -- "Yes" --> H["Explore & Filter (/internships)"]
    G --> I["View Role Detail (/internships/:id)"]
    H --> I
    I --> J["Bookmark -> /saved"]
    I --> K["Click Apply -> External Tab + /applications"]
    K --> L["Update Status & Notes"]
```

### 4.3 Data Model (Entity Relationship Diagram)

```mermaid
erDiagram
    USER ||--o| PROFILE : owns
    USER ||--o{ SAVED_INTERNSHIP : bookmarks
    USER ||--o{ APPLICATION : submits
    INTERNSHIP ||--o{ SAVED_INTERNSHIP : referenced_by
    INTERNSHIP ||--o{ APPLICATION : receives

    USER {
        string id
        string name
        string email
    }
    PROFILE {
        string education_level
        string course
        string college
        string[] technical_skills
        string[] soft_skills
        string preferred_domain
        string[] interests
        string preferred_location
        string experience
        object[] projects
        string[] certifications
        object resume_meta
    }
    INTERNSHIP {
        string id
        string title
        string company
        string location
        string type
        string domain
        string preferred_education
        string preferred_field
        string description
        string[] required_skills
        string apply_url
    }
    APPLICATION {
        string id
        string internshipId
        string status
        string appliedAt
        string notes
    }
```

### 4.4 Weighted Matching Engine & Pseudocode

Each internship receives an explainable total score from `0` to `100`:

$$\text{Total Score} = S_{\text{skills}} + S_{\text{education}} + S_{\text{interests}} + S_{\text{location}}$$

| Factor | Maximum Weight | Scoring Rule |
|---|---|---|
| **Skills** | **50%** (50 pts) | $\text{round}\left(\frac{\text{matched required skills}}{\text{total required skills}} \times 50\right)$ with case-insensitive partial matching |
| **Education** | **20%** (20 pts) | 12 pts for qualification level (`High school` < `Diploma` < `Bachelor's` < `Master's` < `PhD`, or `Any level`) + 8 pts for field alignment (`Any field` gets 8 pts) |
| **Interests** | **20%** (20 pts) | 20 pts if preferred domain & interest tags both match; 17 pts for preferred domain; 14 pts for interest tag; 4 pts otherwise |
| **Location** | **10%** (10 pts) | 10 pts for preferred city, `Anywhere`, or `Remote`; 4 pts for out-of-city Hybrid; 2 pts for out-of-city On-site |
| **Tie-Breaker** | *0% (rank only)* | Experience (+2), up to 3 Projects (+1 each), up to 2 Certifications (+1 each) |

**Match Label Thresholds:**
- **80–100%:** `Strong match`
- **60–79%:** `Good match`
- **40–59%:** `Partial match`
- **0–39%:** `Low match`

### 4.5 User Interface Design System

| Token | Value | Usage |
|---|---|---|
| `--background` | `hsl(100 22% 97%)` (`#F7F9F5`) | Warm off-white sage page canvas |
| `--primary` | `hsl(158 48% 14%)` (`#123528`) | Forest green brand, active nav pill, primary CTA |
| `--signal` | `hsl(74 86% 62%)` (`#C7F14C`) | Electric lime logo dot, loading bar, `Apply` CTA |
| `--gap` | `hsl(24 78% 35%)` (`#9F4613`) | Burnt amber indicator for missing skills |
| `--border` | `hsl(140 12% 88%)` (`#DCE3DF`) | Card borders and section dividers |
| **Heading Font** | `Bricolage Grotesque` | Display headings, logo, KPI numbers |
| **Body Font** | `Instrument Sans` | Body copy, controls, labels, metadata |

---

## CHAPTER 5 — IMPLEMENTATION DETAILS

### 5.1 Project Folder Structure

```text
intern-match-pro/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .gitignore
├── README.md
├── docs/
│   └── PROJECT_DOCUMENTATION.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── context/
    │   └── AppContext.jsx
    ├── data/
    │   ├── internships.js
    │   └── profileOptions.js
    ├── utils/
    │   └── matching.js
    ├── components/
    │   ├── Layout.jsx
    │   ├── PageHeader.jsx
    │   ├── EmptyState.jsx
    │   ├── LoadingRows.jsx
    │   ├── ProtectedRoute.jsx
    │   ├── ScoreBadge.jsx
    │   └── TagInput.jsx
    └── pages/
        ├── LoginPage.jsx
        ├── RegisterPage.jsx
        ├── ForgotPasswordPage.jsx
        ├── DashboardPage.jsx
        ├── InternshipsPage.jsx
        ├── InternshipDetailPage.jsx
        ├── MatchesPage.jsx
        ├── ApplicationsPage.jsx
        ├── SavedPage.jsx
        └── ProfilePage.jsx
```

### 5.2 Application Routes

| Route | Component | Auth | Description |
|---|---|---|---|
| `/login` | `LoginPage` | Public | Email/password login and Google demo sign-in |
| `/register` | `RegisterPage` | Public | New student account creation |
| `/forgot-password` | `ForgotPasswordPage` | Public | Password reset request flow |
| `/` | `DashboardPage` | Protected | Onboarding empty state or KPI/top-match dashboard |
| `/internships` | `InternshipsPage` | Protected | Searchable, 5-filter directory of all 14 listings |
| `/internships/:id` | `InternshipDetailPage` | Protected | 2-column role details, Apply CTA & score breakdown |
| `/matches` | `MatchesPage` | Protected | Weighted ranked recommendations with score filter |
| `/applications` | `ApplicationsPage` | Protected | Auto-recorded application tracker, status & notes |
| `/saved` | `SavedPage` | Protected | Bookmarked roles list |
| `/profile` | `ProfilePage` | Protected | 9-section weighted student profile form |

### 5.3 Core Modules & Responsibilities
- **`AppContext.jsx`**: Centralized React Context managing user session, profile object, saved internship IDs, and application history, automatically synced to `localStorage`.
- **`matching.js`**: Pure, side-effect-free scoring functions (`computeMatch`, `isProfileCreated`, `calculateProfileCompleteness`) making results easy to unit test and audit.
- **`TagInput.jsx`**: Accessible chip/tag editor backed by HTML `<datalist>` suggestions with `Enter`/`,` creation and `Backspace` removal.
- **`ScoreBadge.jsx`**: Renders both compact score pills (`ScorePill`) and full 4-factor progress bar breakdowns (`MatchBreakdown`).

---

## CHAPTER 6 — DATASET SPECIFICATION

### 6.1 Summary of All 14 Curated Internship Listings

| # | Title | Company | Location | Mode | Domain | Preferred Education | Required Skills |
|---|---|---|---|---|---|---|---|
| 1 | Cybersecurity Intern | Northline Systems | Bengaluru | Hybrid | Cybersecurity | Bachelor's | Network Security, Linux, Python, Problem Solving |
| 2 | Android Developer Intern | Sundial Labs | Remote | Hybrid | Mobile Development | Bachelor's | Kotlin, Java, Android, Git |
| 3 | HR Intern | Peakform Retail Group | Mumbai | On-site | Human Resources | Bachelor's | Communication, Recruiting, MS Excel, Interpersonal Skills |
| 4 | Business Operations Intern | Bluepine Consulting | Pune | On-site | Business & Operations | Bachelor's | MS Excel, Data Analysis, Communication, Problem Solving |
| 5 | Content Marketing Intern | Verdant Media | Remote | Remote | Marketing | Any level | Content Writing, SEO, Social Media, Copywriting |
| 6 | Graphic Design Intern | Studio Kestrel | Remote | Remote | UI/UX Design | Bachelor's | Figma, Adobe Photoshop, Typography, Branding |
| 7 | Digital Marketing Intern | Example Media | Mumbai | Remote | Marketing | Bachelor's | SEO, Social Media, Content Writing, Google Analytics, Creativity |
| 8 | Cloud Operations Intern | Example Cloud | Chennai | Hybrid | Cloud & DevOps | Diploma | Linux, AWS, Docker, Git, Problem Solving |
| 9 | Finance Intern | Example Capital | Mumbai | On-site | Finance | Bachelor's | Excel, Accounting, Financial Modeling, Attention to Detail |
| 10 | Python Developer Intern | Example Company | Hyderabad | Remote | Software Development | Bachelor's | Python, SQL, HTML, Django, REST API |
| 11 | Frontend Developer Intern | Example Studio | Bengaluru | Remote | Web Development | Bachelor's | HTML, CSS, JavaScript, React, Git |
| 12 | Data Analyst Intern | Example Analytics | Remote | Remote | Data Science | Bachelor's | SQL, Python, Excel, Tableau, Communication |
| 13 | Machine Learning Intern | Example Labs | Hyderabad | Remote | AI & Machine Learning | Master's | Python, Machine Learning, Pandas, Scikit-learn, Statistics |
| 14 | UI/UX Design Intern | Example Design | Pune | Remote | UI/UX Design | Any level | Figma, Wireframing, Prototyping, User Research |

---

## CHAPTER 7 — TESTING & VERIFICATION

### 7.1 Testing Strategy
Verification combines production build compilation checks (`vite build`), manual end-to-end walkthroughs across all routes, responsive layout verification (mobile and desktop widths), and boundary testing of the 4-factor weighted matching engine.

### 7.2 Functional Test Cases

| TC ID | Feature | Input / Action | Expected Result | Status |
|---|---|---|---|---|
| TC-01 | Auth Redirect | Open `/` while signed out | Redirects to `/login?returnTo=%2F&from_url=%2F` | Pass |
| TC-02 | Login Flow | Submit email & password or Google button | Creates session and navigates to `/` | Pass |
| TC-03 | Empty Dashboard | Open `/` before completing profile | Shows `"Start with your profile"` & CTA | Pass |
| TC-04 | Profile Scoring | Save Bachelor's CS, Python, Linux, Cybersecurity, Bengaluru | Redirects to `/matches`; Cybersecurity Intern ranks at top | Pass |
| TC-05 | Search & Filter | Search `"Intern"`, Domain `Marketing`, Type `Remote` | Shows only matching remote marketing roles | Pass |
| TC-06 | Bookmark Sync | Click bookmark on `/internships` | Appears immediately on `/saved`; persists on reload | Pass |
| TC-07 | Apply Tracking | Click `Apply` on `/internships/:id` | Opens employer URL in new tab & logs in `/applications` | Pass |
| TC-08 | Status & Notes | Change status to `Interview` and add note | Persists in `localStorage` across page reloads | Pass |
| TC-09 | Dynamic Projects | Click `+ Add a project` and remove | Adds editable row cleanly and updates tie-breaker | Pass |
| TC-10 | Resume Upload | Select `.pdf` / `.docx` file | Displays filename chip with remove button | Pass |

---

## CHAPTER 8 — INSTALLATION, BUILD & GITHUB DEPLOYMENT

### Local Setup
```bash
npm install
npm run dev      # Starts Vite dev server
npm run build    # Produces optimized dist/ bundle
npm run preview  # Previews production build locally
```

### Pushing to GitHub
```bash
git init
git add .
git commit -m "Initial commit: InternMatch web application"
git branch -M main
git remote add origin https://github.com/<your-username>/intern-match-pro.git
git push -u origin main
```

---

## CHAPTER 9 — CONCLUSION & FUTURE ENHANCEMENTS

**InternMatch** demonstrates how explainable weighted scoring paired with a calm, focused interface solves real pain points in student internship discovery. Every recommendation clearly displays its 4-factor rationale, highlights missing skills, and integrates seamlessly with bookmarking and application tracking.

**Future Enhancements:**
1. Connect a cloud backend (e.g., PostgreSQL + Express / Supabase / Firebase) for multi-device authentication, real password hashing, and encrypted resume file storage.
2. Add resume PDF parsing to auto-populate technical and soft skills.
3. Introduce recruiter/admin portals for posting, editing, and moderating live internships.
4. Add email/push reminders for upcoming application deadlines and interview dates.
5. Visualize analytics charts (applications by status, top missing skills across saved roles).

---

## REFERENCES

1. React Documentation — https://react.dev
2. React Router v6 Documentation — https://reactrouter.com
3. Vite Build Tool Guide — https://vite.dev
4. Tailwind CSS Documentation — https://tailwindcss.com
5. Lucide Icon Library — https://lucide.dev
6. Bricolage Grotesque & Instrument Sans — Google Fonts (https://fonts.google.com)

---

## APPENDIX A — SPIRAL BINDING PRINT CHECKLIST

1. Replace bracketed placeholders on the **Cover Page**, **Certificate**, **Declaration**, and **Acknowledgement** with your details.
2. Export this Markdown document to Word (`.docx`) or PDF (via VS Code Markdown PDF, Pandoc, or Notion/Google Docs) with:
   - **Paper size:** A4 (210 × 297 mm)
   - **Margins:** Left `1.25 in` (for spiral binding clearance), Top/Bottom/Right `1 in`
   - **Body Font:** Times New Roman or Georgia `12 pt`, `1.5` line spacing
   - **Headings:** Bold, clear chapter breaks starting on new pages
3. Capture and insert printed screenshots of:
   - Login Screen (`/login`)
   - Dashboard Empty & Populated Views (`/`)
   - All Internships with Filters (`/internships`)
   - Internship Detail + Match Breakdown (`/internships/:id`)
   - Matches Ranked List (`/matches`)
   - Applications Tracker (`/applications`)
   - Profile Form (`/profile`)
4. Print on **single-sided 80 GSM A4 bond paper** with a **transparent front cover sheet** and **black/dark-green backing board** to match the InternMatch forest-green theme.
