# Miguel Moraes — Portfolio

Bilingual, statically generated portfolio for software engineering, cybersecurity, systems security, AI security, and applied research. The site is published at [miguelmoraesx.github.io](https://miguelmoraesx.github.io).

## What is included

- English and Brazilian Portuguese routes;
- a dedicated PonderSec technical and research case study;
- editorial experience, project, research, and domain sections driven by typed bilingual content;
- dark and light themes with reduced-motion support;
- semantic HTML, keyboard focus states, JSON-LD, Open Graph metadata, sitemap, robots, and a custom 404;
- static export with no backend, analytics, paid service, or runtime secret;
- automated validation and GitHub Pages deployment.

## Stack

- Next.js static export
- React and TypeScript
- Tailwind CSS
- GitHub Actions and GitHub Pages
- Node's built-in test runner

## Local development

Requirements: Node.js 22 and npm 10 or newer.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Validation

```bash
npm run check
```

This runs lint, TypeScript checks, the production static build, and exported-page tests.

## Content maintenance

Public profile content is centralized in `src/data/content.ts`. Update both `en` and `pt` objects together. Experience, project, and skill rendering is split into focused components; the PonderSec case study copy and architecture live in `src/components/case-study.tsx`.

The site deliberately avoids unsupported claims. Keep implemented work, proposals, research plans, presentations, workshops, and measured results distinct. Do not add confidential employer information, private repository findings, or unverified metrics.

## Deployment

Pushes to `main` run `.github/workflows/deploy-pages.yml`. The workflow installs locked dependencies, lints, type-checks, builds, tests the exported routes, and deploys the `out` directory using GitHub's official Pages actions.

No environment variable is required in production. `NEXT_PUBLIC_SITE_URL` is set in CI only to make the canonical origin explicit.
