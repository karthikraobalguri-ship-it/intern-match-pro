# InternMatch

**Live Source Repository:** [https://github.com/karthikraobalguri-ship-it/intern-match-pro](https://github.com/karthikraobalguri-ship-it/intern-match-pro)

A student-focused internship discovery, matching, and application tracking web application built with **React**, **Vite**, **Tailwind CSS**, and **Lucide Icons**.

This standalone repository faithfully reproduces the UI, color palette, typography, navigation, 14 internship listings, profile schema, and 4-factor weighted matching model of **InternMatch**, storing user state locally in `localStorage` so it runs cleanly anywhere with zero external backend dependencies.

---

## Features

- **Authentication Flow**: Login (`/login`), Registration (`/register`), and Password Reset (`/forgot-password`) screens with protected route redirection.
- **Dashboard (`/`)**: Clean onboarding empty state before profile creation; KPI summary row, profile strength meter, top 5 matches, and recent applications once completed.
- **Explore All Internships (`/internships`)**: Live search across title/company/domain plus 5 filters (Domain, Location, Skill, Internship Type, Sort By) and one-click bookmarking.
- **Internship Detail View (`/internships/:id`)**: Two-column layout showing company, location, work mode, domain, preferred education/field, full description, required skills, dark forest-green CTA card with external `Apply` link, and live 4-factor match breakdown.
- **Matches (`/matches`)**: Ranked recommendations scored transparently across 4 weighted factors:
  - **Skills** — `50%`
  - **Education** — `20%`
  - **Interests** — `20%`
  - **Location** — `10%`
  - *Experience, projects, and certifications serve purely as tie-breakers between equal scores.*
- **Applications Tracker (`/applications`)**: Automatic recording when clicking `Apply`, editable status dropdown (`Applied`, `Under review`, `Interview`, `Offer`, `Rejected`), inline notes, external link, and removal.
- **Saved Internships (`/saved`)**: Bookmarked roles list with instant toggle.
- **Student Profile (`/profile`)**: 9-section structured form with tag/chip inputs (`datalist` autocomplete), dynamic project rows (`+ Add a project`), certifications, and resume file selection (`.pdf`, `.doc`, `.docx`).

---

## Design System

- **Typography**: `Bricolage Grotesque` (headings/display) & `Instrument Sans` (body)
- **Color Palette**:
  - Background: `#F7F9F5` (`hsl(100 22% 97%)`)
  - Primary (Forest Green): `#123528` (`hsl(158 48% 14%)`)
  - Signal Accent (Electric Lime): `#C7F14C` (`hsl(74 86% 62%)`)
  - Gap / Missing Skill (Amber): `#9F4613` (`hsl(24 78% 35%)`)
  - Border: `#DCE3DF` (`hsl(140 12% 88%)`)

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Pushing to GitHub

1. Create a new empty repository on [GitHub](https://github.com/new) (e.g., `intern-match-pro`).
2. Run the following commands inside this folder (requires [Git for Windows](https://git-scm.com/download/win)):

```bash
git init
git add .
git commit -m "Initial commit: InternMatch web application"
git branch -M main
git remote add origin https://github.com/<your-username>/intern-match-pro.git
git push -u origin main
```

---

## Project Documentation

A print-ready academic project report formatted for spiral binding is available in [`docs/PROJECT_DOCUMENTATION.md`](docs/PROJECT_DOCUMENTATION.md).
