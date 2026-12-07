# Shruti Rai — Portfolio

Professional portfolio for Shruti Rai, Graphic & Web Designer (Bengaluru, India).

Built with React 19, TypeScript, Vite, and Tailwind CSS v4.

## Features

- Dark, editorial design with scroll-reveal animations
- Filterable project gallery (UX/UI, Branding, Web, Social Media, Video, Print)
- **Live Behance sync** — the "Fresh off the canvas" section automatically pulls
  the latest uploads from [behance.net/shrutirai7](https://www.behance.net/shrutirai7)
  via the public Behance RSS feed (through rss2json, cached for 1 hour).
  New Behance uploads appear on the site with no code changes.
- Experience timeline, education, skills, and contact sections

## Development

```bash
npm install
npm run dev     # start dev server at http://localhost:5173
npm run build   # production build into dist/
npm run preview # preview the production build
```

## Updating content

All text content lives in `src/data/content.ts` (projects, experience,
education, skills, contact details). Images live in `public/assets/`.

The Behance username is set in `src/data/content.ts` (`site.behanceUsername`).
