# Milos Mirkovic Portfolio

Personal portfolio of Milos Mirkovic, Data Analyst and Analytics Engineer (Power BI, SQL, Python, Microsoft Fabric), based in Ketsch, Germany.

Live site: https://milosmirkovic.dev (English at `/`, German at `/de`).

## Features

- Bilingual routes (`/` for English, `/de` for German) backed by a single translations file
- Hero project switcher with KPIs for Warehouse Control Tower, Traffic Accidents Germany, and ATP Big 3 Era
- Featured project modal with multi-image slideshow and keyboard navigation (Left/Right arrows, Esc)
- Certificate viewer modal with links to Microsoft Learn and DataCamp verification pages
- Direct CV downloads in English and German
- Responsive layout with mobile navigation drawer, desktop social sidebar, and Vercel Analytics

## Tech Stack

| Area      | Technology               |
| --------- | ------------------------ |
| Framework | Next.js 15 (App Router)  |
| UI        | React 18, Tailwind CSS 3 |
| Animation | Framer Motion            |
| Scrolling | react-scroll             |
| Icons     | react-icons              |
| Analytics | `@vercel/analytics`      |
| Hosting   | Vercel                   |

## Getting Started

Requires Node.js 18+ and npm.

```bash
git clone https://github.com/Milos191405/portfolio-next.git
cd portfolio-next
npm install
npm run dev
```

Open `http://localhost:3000` (or `http://localhost:3000/de` for German).

### Scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the local development server   |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build locally   |
| `npm run lint`  | Run ESLint                           |

## Project Structure

```text
portfolio-next/
├── public/
│   ├── projects/                # Gallery screenshots per project
│   └── *.pdf / *.jpg / *.png    # CVs, certificates, and icons
├── src/
│   ├── app/
│   │   ├── layout.jsx           # Root metadata, JSON-LD, Vercel Analytics
│   │   ├── page.jsx             # English route (/)
│   │   └── de/page.jsx          # German route (/de)
│   ├── components/
│   │   ├── PortfolioPage.jsx    # Main page layout
│   │   ├── Navbar.jsx           # Navigation, language toggle, CV download
│   │   ├── Home.jsx             # Hero section, certifications, KPI switcher
│   │   ├── Work.jsx             # 4 featured projects + 2 secondary projects
│   │   ├── ProjectModal.jsx     # Project details and image slideshow
│   │   ├── Skills.jsx           # Tech stack groups
│   │   ├── About.jsx            # Background and career timeline
│   │   ├── Contact.jsx          # Availability, contact links, footer
│   │   ├── SocialSidebar.jsx    # Fixed desktop social links
│   │   ├── CertificateModal.jsx # Certificate preview modal
│   │   └── FadeIn.jsx           # Scroll reveal wrapper
│   ├── data/
│   │   ├── translations.js      # All EN and DE copy
│   │   └── certificates.js      # Certificate files and verification URLs
│   ├── hooks/
│   │   └── useScrollLock.js
│   └── index.css
├── next.config.mjs
├── tailwind.config.js
└── package.json
```

## Updating Content

All site text lives in [src/data/translations.js](src/data/translations.js) under `en` and `de`:

- Projects: `work.featuredProjects` and `work.otherProjects`
- Skills: `skills.categories`
- Timeline: `about.journey`
- Certifications: `home.certifications` (files and verify links in [src/data/certificates.js](src/data/certificates.js))
- CVs: `nav.cvFile` (PDFs stored in `public/`)

Modal gallery images are mapped by project `id` in `PROJECT_GALLERIES` inside [src/components/Work.jsx](src/components/Work.jsx). Update both `en` and `de` when editing copy.

## Deployment

Deployed on Vercel directly from the `main` branch (`npm run build`).

## Contact

- Email: [milos.mirkovic7@gmail.com](mailto:milos.mirkovic7@gmail.com)
- LinkedIn: [milos-mirkovic](https://www.linkedin.com/in/milos-mirkovic-7976726b/)
- GitHub: [Milos191405](https://github.com/Milos191405)
