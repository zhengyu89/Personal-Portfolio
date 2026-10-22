# Ivan Tan — Personal Portfolio

Static portfolio site built with React, TypeScript, Vite, Tailwind CSS v4, Untitled UI and Magic UI. Hosted on Vercel.

## Getting started

Requires Node.js 22 or later.

```bash
npm install      # install dependencies (first time only)
npm run dev      # start the dev server at http://localhost:5173
```

## Other commands

```bash
npm run build    # type-check and build for production into dist/
npm run preview  # serve the production build locally at http://localhost:4173
npm run lint     # run Oxlint
```

## Editing content

All copy lives in `src/content/`:

- `site.ts` — email, links, YouTube intro video URL, Credly profile URL, profile photo
- `profile.ts` — bio, experience, projects, awards
- `skills.ts` — T-shaped skills
- `credentials.ts` — certifications and badges (badge images in `public/badges/`, resized to 480px; full-size originals in `doc/badges-original/`)
- `blog/*.md` — blog posts (Markdown with frontmatter; covers go in `public/blog/`)

## Adding UI components

```bash
npx untitledui@latest add <component> -y     # Untitled UI
npx shadcn@latest add @magicui/<component>   # Magic UI
```

Don't run `shadcn init` — it overwrites the Untitled UI theme. See `CLAUDE.md` for the rules on using both libraries together.
