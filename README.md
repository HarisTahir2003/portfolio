# Portfolio

Personal site for Haris Tahir Rana, software & AI engineer: experience, projects, skills,
education and a downloadable résumé on a single page.

Live: <https://portfolio-wheat-sigma-73.vercel.app>

## Sections

The home page scrolls through About, Experience, Education, Projects, Skills and Contact.
`/about`, `/experience`, `/projects`, `/skills` and `/contact` redirect to those anchors.
Each project opens a detail view with screenshots, reports and links.

## Stack

Next.js App Router and TypeScript, styled with Tailwind. The background scene runs on Three.js
through React Three Fiber and Drei, with Framer Motion for transitions and Simple Icons for the
tech marquee. All content lives in `src/data/portfolio.ts`. Project reports and the résumés are
served as PDFs from `public/`. Deployed on Vercel.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```
