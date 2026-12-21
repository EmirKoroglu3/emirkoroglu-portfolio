# emirkoroglu.com

Personal portfolio of Emir Köroğlu, Software Developer.

**Live:** [emirkoroglu.com](https://emirkoroglu.com)

## Features

- Turkish and English versions with locale-based routing
- Light and dark theme
- Projects, experience, certifications and tech stack sections
- GitHub stats loaded through a rate-limited API route
- Contact form that sends email with Resend
- SEO: per-locale metadata, Open Graph images, sitemap and robots.txt
- Downloadable CV in both languages

## Tech stack

Next.js (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, Resend, Vercel Analytics. Hosted on Vercel.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

Content lives in the `data/` folder (profile, projects, experience, skills, certifications).

## Project structure

```
app/          Routes, layouts, API routes, SEO files
components/   Shared UI components
sections/     Page sections (Hero, About, Projects, Experience, ...)
data/         Site content
lib/          i18n, theme, SEO and GitHub helpers
public/       Images and CV files
```
