# InternMatch — Stage Pitch, Live Demo & Code Walkthrough Guide

Use this guide to present **InternMatch** confidently on stage in front of judges, run a smooth live demo, and answer technical questions about any file in the codebase.

---

## 1. 4-Minute Stage Presentation Script

### Slide / Opening — The Hook (0:00 – 0:30)
> "Good morning judges. Every year, students apply to dozens of internships blindly on traditional job boards. The listings are unranked, they never explain *why* a role fits you, and they don't tell you which skills you're missing. After applying, students lose track of statuses across spreadsheets and browser tabs.
>
> We built **InternMatch** — a student-focused internship discovery, **explainable matching**, and application tracking platform."

### Solution Overview (0:30 – 1:15)
> "Instead of a black-box recommendation, InternMatch scores every internship on a transparent **0 to 100%** scale using four fixed, human-readable weights:
> - **Skills — 50%** (what you can actually do)
> - **Education — 20%** (your qualification level and field of study)
> - **Interests — 20%** (your preferred domain and areas of interest)
> - **Location — 10%** (city preference, Remote, or Anywhere)
>
> Optional sections — **Experience, Projects, and Certifications** — never distort those weights. Instead, they act as a fair **tie-breaker** when two internships earn the same score."

### Live Demo Flow (1:15 – 2:45)
Follow these exact steps on stage so the demo tells a crisp story:

1. **Login Screen (`/login`)** — Click **Continue with Google** (or enter any email + password). Point out how protected routes keep student data private behind authentication.
2. **Dashboard Empty State (`/`)** — Show the calm onboarding prompt: *"Start with your profile."*
3. **Create Profile (`/profile`)** — Enter this sample profile for high-contrast results:
   - **Name:** `Akash Student` | **Email:** `akash@example.com`
   - **Qualification:** `Bachelor's` | **Course:** `Computer Science`
   - **Technical skills:** `Python`, `Linux`, `Network Security`, `SQL`, `Git` *(press Enter after each)*
   - **Soft skills:** `Problem Solving`, `Communication`
   - **Preferred domain:** `Cybersecurity` | **Interests:** `Cybersecurity`, `Software Development`
   - **Preferred location:** `Bengaluru`
   - Click **+ Add a project** → add 1 quick project (`InternMatch`, *"Weighted matching app in React"*).
   - Click **Save and see matches**.
4. **Matches Page (`/matches`)** — Point out:
   - **Cybersecurity Intern (Northline Systems)** jumps to the top (`100%` or `~95–100% Strong match`).
   - Show the **4-factor mini progress bars** (`Skills`, `Education`, `Interests`, `Location`) and green **Matched skills** vs. burnt-amber **Skills to build** pills.
5. **Explore & Filters (`/internships`)** — Type `Intern`, filter by Domain or Internship type (`Remote`), toggle a **Bookmark** icon.
6. **Detail Page (`/internships/6b33545f1cc1ed7de1ed7a1f`)** — Show the 2-column layout, right-side **Match Breakdown** card, and the dark forest-green CTA card with the lime **Apply** button.
7. **Auto-Tracking (`/applications`)** — Click **Apply** (opens the external posting in a new tab AND automatically records it in Applications). Switch to **Applications**, change status from `Applied` → `Interview`, and type a short note.
8. **Saved (`/saved`) & Dashboard (`/`)** — Briefly show the bookmarked role and the populated Dashboard KPIs (`Strong matches`, `Applications`, `Saved roles`, `Profile strength`).

### Technical Architecture (2:45 – 3:30)
> "Technically, InternMatch is a clean, standalone **React 18 + Vite + Tailwind CSS** single-page application using **React Router v6** for client-side routing and **Lucide Icons** for crisp vector UI. State and persistence are managed centrally through React Context (`AppContext.jsx`) backed by browser `localStorage`, so the entire matching engine and tracker run instantaneously in the browser with zero backend latency — and can plug cleanly into a REST API or database like PostgreSQL, Supabase, or Firebase."

### Closing (3:30 – 4:00)
> "What sets InternMatch apart isn't just finding internships — it's **explaining every match**, showing **exact skill gaps** so students know what to learn next, and keeping their entire application pipeline in one calm workspace. Thank you — we're happy to walk through any part of the code!"

---

## 2. Code Walkthrough Cheat Sheet (For Judges)

If a judge says **"Open your code and explain how it works"**, open these files in this exact order:

| Order | File | What to Say on Stage |
|---|---|---|
| **1** | `src/App.jsx` | *"This is our routing map using React Router v6. Public auth routes (`/login`, `/register`, `/forgot-password`) are open, while all 7 student workspace routes are wrapped in `ProtectedRoute` so unauthenticated users redirect cleanly back to `/login` with a `returnTo` query parameter."* |
| **2** | `src/utils/matching.js` | *"This is the heart of InternMatch — a pure, deterministic matching function (`computeMatch`). It takes a student `profile` and an `internship`, normalizes strings to lowercase, checks exact/substring skill overlap (50 pts), checks qualification rank & field alignment including `'Any level'` / `'Any field'` (20 pts), checks preferred domain & interest tags (20 pts), and checks city/Remote/Anywhere match (10 pts). Experience, projects, and certifications produce a separate `tieBreaker` integer so they break ties without changing the weights. It returns the total score, label, matched/missing skill arrays, and human-readable explanation strings."* |
| **3** | `src/context/AppContext.jsx` | *"All state — user session, student profile, bookmarked IDs, and application records — lives inside one React Context. A `useEffect` hook syncs every update automatically to `localStorage` under `internmatch_state_v1`, giving instant persistence across page reloads."* |
| **4** | `src/data/internships.js` | *"Our dataset contains 14 structured internship listings spanning 12 domains and 6 locations, each with required skills, preferred education, preferred field, work mode, description, and apply link."* |
| **5** | `src/pages/InternshipsPage.jsx` | *"Uses `useMemo` to filter all internships dynamically across search query, domain, location, skill, and work type, then sorts by `Best match`, `Newest`, or `Highest match` using our matching engine."* |
| **6** | `src/pages/InternshipDetailPage.jsx` | *"Two-column layout: left displays company, metadata, description, required skills, and the Apply CTA card. Clicking `Apply` calls `recordApplication(internship)` while opening the employer link in a new tab. The right sticky sidebar renders `MatchBreakdown` with progress bars and skill gaps."* |
| **7** | `src/pages/ProfilePage.jsx` | *"A 9-section structured form using our custom accessible `TagInput` component (HTML `<datalist>` autocomplete + `Enter` chips). Saving computes nothing manually — it writes the profile into context and navigates directly to `/matches`, where React recalculates every score live."* |
| **8** | `src/components/ScoreBadge.jsx` | *"Reusable visualization components: `ScorePill` color-codes match strength (`>=80` signal lime, `>=60` sage accent, `<60` muted), and `MatchBreakdown` renders the 4 weighted factor progress bars plus matched and missing skill badges."* |

---

## 3. Top 12 Judges Q&A (Ready Answers)

1. **Q: Why did you choose fixed weights (50 / 20 / 20 / 10) instead of AI/ML black-box ranking?**  
   *A:* Transparency and fairness. Students need to trust and *act on* a score — knowing "I scored 72% because I'm missing `Docker` and `AWS`" is far more actionable than an opaque AI score. Fixed weights are also deterministic, explainable, and require zero training data to avoid cold-start bias.

2. **Q: How does your skill matching handle slightly different text casing or phrasing?**  
   *A:* Every skill string is normalized (`trim().toLowerCase()`), and we compare both exact matches and substring containment in `src/utils/matching.js` (e.g., `"React"` matches `"react"` or `"React.js"`).

3. **Q: What is the time complexity of scoring all internships?**  
   *A:* $O(N \cdot (S_u + S_r))$ where $N$ is the number of internships, $S_u$ is user skills, and $S_r$ is required skills per listing. For 14 listings it runs in under 1 millisecond, and even for 1,000 listings it executes comfortably client-side.

4. **Q: What if two internships get the exact same total score?**  
   *A:* Our sort comparator checks `b.match.tieBreaker - a.match.tieBreaker`. Experience grants `+2`, up to 3 projects grant `+1` each, and up to 2 certifications grant `+1` each — strictly breaking ties without changing the visible 0–100% score.

5. **Q: Why are `"Any level"` and `"Any field"` handled separately in Education scoring?**  
   *A:* Some roles (like Content Marketing Intern or UI/UX Design Intern) are open to all qualifications/fields. Handling those flags explicitly ensures students aren't unfairly penalized when an internship doesn't restrict degree level or major.

6. **Q: How is data persisted? Is there a backend?**  
   *A:* For this portable hackathon/demo build, all user data is persisted locally via `localStorage` (`AppContext.jsx`) so judges can test immediately without network or database failures. In production, the exact same context methods (`saveProfile`, `toggleSaved`, `recordApplication`, `updateApplicationStatus`) swap directly to REST API calls backed by PostgreSQL / Supabase / Firebase with JWT auth and S3/cloud resume storage.

7. **Q: Is the authentication secure right now?**  
   *A:* In this standalone frontend build, authentication is a demo flow designed for local presentation and UI verification. We explicitly note on the login screen that sessions are stored locally. For production deployment, we would integrate hashed password authentication (bcrypt/Argon2) or OAuth 2.0 via a backend/managed auth provider.

8. **Q: What happens when a student uploads a resume?**  
   *A:* The file input restricts selection to `.pdf`, `.doc`, and `.docx` and stores file metadata (`name`, `size`, `type`, `uploadedAt`) in the profile object with an option to remove/replace it. In production, the binary file uploads to private cloud storage using signed URLs.

9. **Q: How does the app perform on mobile devices?**  
   *A:* Every view uses Tailwind's responsive breakpoints (`sm:`, `md:`, `lg:`). On screens below `768px`, the top navigation pills convert into a smooth horizontally scrollable row, filter dropdowns stack cleanly, and the 2-column detail/profile layouts collapse into a single column.

10. **Q: Why use React + Vite instead of plain HTML/CSS/JS?**  
    *A:* React lets us decompose the app into reusable components (`Layout`, `TagInput`, `ScoreBadge`, `EmptyState`) with reactive `useMemo` recalculation whenever filters or profile tags change. Vite delivers sub-second HMR in development and tree-shaken production builds (`dist/`).

11. **Q: How do you ensure good accessibility?**  
    *A:* Semantic HTML (`<header>`, `<nav>`, `<main>`, `<fieldset>`, `<legend>`, `<dl>`, `<dt>`, `<dd>`), explicit `aria-label` and `aria-pressed` attributes on icon buttons (bookmarks, remove buttons, search submit), keyboard-operable tag inputs (`Enter`/`,`/`Backspace`), and high-contrast forest-green ink on warm off-white backgrounds.

12. **Q: What would you build next?**  
    *A:* (1) Real backend + cloud database + OAuth, (2) automatic PDF resume parsing to pre-fill skills, (3) recruiter portal for posting listings, (4) deadline/interview reminders, and (5) visual analytics on skill gaps across a student's saved roles.

---

## 4. Quick Tips Before Stepping on Stage
- Run `npm.cmd run dev` **5 minutes before your turn** and keep the browser open at **100% zoom**.
- Clear `localStorage` once (`DevTools → Application → Local Storage → Clear`) if you want to start the demo fresh from the **Login** screen.
- Have **VS Code** open side-by-side with `src/utils/matching.js` ready — judges almost always ask to see the matching algorithm first!
