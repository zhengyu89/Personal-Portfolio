# Ivan Tan — Personal Portfolio

Static portfolio site built with React, TypeScript, Vite, Tailwind CSS v4, Untitled UI and Magic UI. Hosted on GitHub Pages.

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

- `site.ts` — email, links, YouTube intro video URL, Credly profile URL
- `profile.ts` — bio, experience, projects, awards
- `skills.ts` — T-shaped skills
- `credentials.ts` — certifications and badges (badge images in `public/badges/`, resized to 480px; full-size originals in `doc/badges-original/`)

## Deploying

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`).
One-time setup: in the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.

The site is served at `https://<user>.github.io/<repo>/`; the workflow passes that subpath to Vite as `BASE_PATH`.
Reference files in `public/` as `"/badges/x.png"` and render them with `assetUrl()` (`src/utils/asset-url.ts`) so
they resolve under the subpath.

## SEO

The build pre-renders each page to static HTML, so search engines and AI crawlers see the content without running
JavaScript. Titles, descriptions, canonical URLs, social tags and the schema.org `Person` data are in
`src/seo.ts`; the build also writes `sitemap.xml`.

To get indexed by Google:

1. In [Google Search Console](https://search.google.com/search-console), add a **URL prefix** property for
   `https://zhengyu89.github.io/Personal-Portfolio/`.
2. Choose the **HTML tag** verification method, paste its `content` value into `googleSiteVerification` in
   `src/content/site.ts`, push, wait for the deploy, then click **Verify**.
3. Under **Sitemaps**, submit `sitemap.xml`.
4. Under **URL Inspection**, inspect the home page and click **Request indexing**. Repeat for `/profile/`.

## Adding UI components

```bash
npx untitledui@latest add <component> -y     # Untitled UI
npx shadcn@latest add @magicui/<component>   # Magic UI
```

Don't run `shadcn init` — it overwrites the Untitled UI theme. See `CLAUDE.md` for the rules on using both libraries together.
