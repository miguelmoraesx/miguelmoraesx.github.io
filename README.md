# Miguel Moraes — Portfolio

A clean, single-page professional portfolio presenting my work across software engineering, Android system security, cybersecurity, and artificial intelligence research.

The project is built with Next.js, React, TypeScript, and Tailwind CSS. Its public content is kept in one typed data file, the homepage is statically rendered, and no database or CMS is required.

## Highlights

- responsive editorial layout for mobile, tablet, and desktop;
- light and dark themes with system preference detection;
- manual theme selection persisted in `localStorage` without an initial color flash;
- accessible navigation, keyboard interactions, focus states, and semantic sections;
- compact sections for experience, selected work, education, activities, awards, skills, and contact;
- generated Open Graph image and metadata;
- canonical URL, sitemap, robots, web manifest, and JSON-LD;
- direct public PDF resume.

## Technology

- [Next.js 16](https://nextjs.org/) with the App Router
- [React 19](https://react.dev/)
- [TypeScript 6](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- Geist typography through `next/font`

## Getting started

Requirements:

- Node.js 20.9 or newer
- npm 10 or newer

Install the dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Validate TypeScript without emitting files |
| `npm run build` | Create the optimized production build |
| `npm start` | Serve the production build |

Before publishing changes, run:

```bash
npm run lint
npm run typecheck
npm run build
```

## Project structure

```text
public/
  cv/Resume.pdf             Public resume
src/
  app/                      Page, metadata routes, global styles, and theme bootstrap
  components/               Header, sections, project list, and footer
  data/portfolio.ts         Typed portfolio content and external links
  lib/                      Site URL and Open Graph helpers
```

## Updating the portfolio

All public copy, profile information, experience, projects, education, awards, skills, contact details, and external links live in [`src/data/portfolio.ts`](src/data/portfolio.ts).

The resume is served from [`public/cv/Resume.pdf`](public/cv/Resume.pdf). Replace that file while preserving its path to publish a new version without changing the components.

Global color tokens and responsive styling are defined in [`src/app/globals.css`](src/app/globals.css). Theme initialization happens before the page is painted in [`src/app/layout.tsx`](src/app/layout.tsx), while the accessible toggle behavior lives in [`src/components/header.tsx`](src/components/header.tsx).

## Environment

Copy the example environment file if you need a production canonical URL:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

`NEXT_PUBLIC_SITE_URL` is used for canonical URLs, Open Graph metadata, `robots.txt`, and `sitemap.xml`. Vercel deployments can also resolve the production origin from `VERCEL_PROJECT_PRODUCTION_URL`.

## Deployment

The application can be deployed to Vercel or any Node.js host with Next.js support. For Vercel, import this repository, set `NEXT_PUBLIC_SITE_URL` to the final domain, and deploy using the default Next.js configuration.

No application secrets, database, CMS, or external runtime services are required.
