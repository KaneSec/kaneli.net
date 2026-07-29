# kaneli.net — Agent Instructions

Personal website of Dr Kane Li. Professional site presenting Kane as a Data Science and AI leader, researcher, educator and writer.

## Stack

- **Next.js 16** (App Router) — read `node_modules/next/dist/docs/` before writing any Next.js code; this version has breaking changes from prior training data
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Node.js 24 / npm**

## Commands

```bash
npm run dev      # start dev server
npm run build    # production build
npm run lint     # ESLint
```

Always run `npm run lint && npm run build` after meaningful changes.

## Project Structure

```
src/
  app/           # App Router pages and layouts
  components/    # Reusable React components
  lib/           # Utility functions, data helpers
  content/       # Static content (CV data, blog posts, etc.)
public/          # Static assets
```

## Site Structure

| Route | Purpose |
|---|---|
| `/` | Home — hero, summary, highlights |
| `/experience` | Industry Experience (roles, projects, awards within each role) |
| `/academic` | Academic Experience (teaching, supervision, roles) |
| `/research` | Research & Publications |
| `/blog` | Blog index + posts |
| `/about` | About Kane |
| `/contact` | Contact |

## Primary Audiences

- Executives and hiring managers
- Data Science and AI professionals
- Researchers and academics
- Students and readers

## Content Rules

- Use **Australian English** (e.g. *colour*, *organisation*, *analyse*).
- **Do not invent** biographical details, metrics, publications or employment history. Use only content from the CV or explicitly provided by Kane.
- Projects and awards belong **inside** the relevant industry or academic role — no separate Projects or Awards sections.
- Keep detailed course lists **expandable or on dedicated pages** — do not overcrowd the homepage.
- Blog posts initially use **placeholder/draft content** clearly labelled as draft.

## Quality Requirements

- Professional, modern, credible visual design
- Responsive: desktop, tablet, mobile
- Accessible semantic HTML and keyboard navigation
- Strong SEO metadata (`<title>`, `<meta description>`, Open Graph)
- Reusable components and clean TypeScript
- Avoid unnecessary dependencies and excessive animation
