# Ananya Kannan — Portfolio v2

Personal portfolio website built with Next.js 16, showcasing projects, internships, leadership roles, and hackathon participation.

**Live:** [ananyakannan.vercel.app](https://ananyakannan.vercel.app)

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.3 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Fonts | Geist Sans, Geist Mono, Instrument Serif |
| Deployment | Vercel |

---

## Sections

- **Hero** — Interactive dot-grid background, availability status, CTAs
- **Work** — Flagship projects with live GitHub data (star count, homepage) via GitHub API, revalidated every hour
- **Internships** — Internship timeline (HCLTech, Future Interns, 3Skill)
- **Leadership & Impact** — FORESE Executive Director timeline with animated scroll progress, Know-I Marketing, Class Representative
- **Hackathons** — Horizontal scroll carousel (SIH 2026, Blueprints 2026, HEATCODE 2025, A December of Algorithms 2025)

---

## Project Structure

```
src/
├── app/
│   ├── globals.css        # Design tokens, Tailwind theme, utilities
│   ├── layout.tsx         # Root layout, fonts, SEO/OG metadata
│   └── page.tsx           # Page composition
├── components/
│   ├── ui/
│   │   ├── AnimatedCounter.tsx    # Scroll-triggered number animation
│   │   ├── FeaturedInitiative.tsx # Expandable hover card
│   │   ├── SectionHeader.tsx      # Pill + title block (light/dark aware)
│   │   └── SubTimelineDot.tsx     # Animated timeline dot
│   ├── Cursor.tsx          # Custom cursor
│   ├── Experience.tsx      # Leadership & Impact section
│   ├── Hackathons.tsx      # Horizontal scroll carousel
│   ├── Hero.tsx            # Landing section
│   ├── InteractiveGrid.tsx # Canvas dot grid with mouse repulsion
│   ├── Internships.tsx     # Internship timeline
│   ├── Navigation.tsx      # Sticky nav pill + mobile hamburger menu
│   ├── PageLoader.tsx      # Page loading animation
│   ├── ProjectRow.tsx      # Single project row component
│   └── Projects.tsx        # Projects section (async, fetches GitHub data)
├── data/
│   └── portfolio.ts       # All content data (projects, internships, hackathons)
└── lib/
    └── constants.ts       # Shared colour tokens, nav links, social links
```

---

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No environment variables required — the GitHub API is called unauthenticated with a 1-hour revalidation cache.

---

## Updating Content

All site content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts). Edit the exported arrays to update projects, internships, or hackathons — no other files need to change.

---

## Deployment

Deployed on Vercel. Push to `main` to trigger a new deployment.

> **Note:** Add `/public/og-image.png` (1200×630px) for Open Graph / Twitter card previews on social shares.