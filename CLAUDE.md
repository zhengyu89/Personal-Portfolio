# Personal Portfolio

Static personal portfolio site, hosted on GitHub Pages. React 19 + TypeScript + Vite + Tailwind CSS v4.

## Site structure

- Routes (`src/main.tsx`, React Router): `/` quick overview ("T view") and `/profile` full profile (own numbered
  header, sections in `src/content/profile-sections.ts`). No blog, no backend.
- All copy lives in `src/content/` (`site.ts` links/email/video/Credly, `profile.ts`, `skills.ts`,
  `credentials.ts`), sourced from `doc/Ivan_Tan_Portfolio_Master_Content.txt`. Keep claims within that file's
  evidence notes (except the CKA: that file calls it assumed, but it is earned, Nov 2026, verified on Credly; Inistate numbers are "reported"; no invented links).
- Deploy: `.github/workflows/deploy.yml` builds on push to `main` and publishes `dist/` to GitHub Pages. The site
  lives under a subpath (`/Personal-Portfolio/`), passed to Vite as `BASE_PATH` (local dev uses `/`). So:
  React Router gets `basename={import.meta.env.BASE_URL}`; files in `public/` are written `"/badges/x.png"` and
  rendered through `assetUrl()` (`src/utils/asset-url.ts`); internal links use `Button href`, `Link`, or `useHref`,
  never a raw `href="/..."`.
- Pre-rendering (SEO): `npm run build` also builds `src/entry-server.tsx` with `--ssr` and runs
  `scripts/prerender.js`, which writes static HTML for `index.html`, `profile/index.html` and `404.html` (Pages has
  no SPA rewrites) plus `sitemap.xml`. `main.tsx` then hydrates that HTML. Routes live in `src/app.tsx`; per-page
  title, description, canonical, social tags and JSON-LD live in `src/seo.ts` (add a new route there too). Pages
  must render the same on the server as in the browser: no `window`/`document` during render, only in effects.
- Our own components are in `src/components/site/`. `credentials-social-proof.tsx` is a stand-in for an
  Untitled UI PRO component (no PRO license configured).
- Theme: light only, white base, brand = Nvidia green (scale in `src/styles/theme.css`, 500 = #76B900).

## UI libraries

- **Untitled UI** (React Aria based) lives in `src/components/base|application|foundations`.
  Add with `npx untitledui@latest add <name> -y`. Conventions: see the `untitled-ui` skill.
- **Magic UI** (shadcn registry) lives in `src/components/magicui/` (not `components/ui`, which the
  `magic-ui` skill mentions). Add with `npx shadcn@latest add @magicui/<name>`; `components.json` is
  already configured. Do not run `shadcn init` — it would overwrite the Untitled UI theme CSS.
- Skills are in `.claude/skills/` (`untitled-ui`, `magic-ui`).

## Using Untitled UI and Magic UI together

Untitled UI is the base design system; Magic UI is an accent layer. Follow these rules so they don't conflict:

1. **Roles.** Untitled UI for structure and interaction (buttons, inputs, nav, cards, forms, layout).
   Magic UI only for decorative effects (text animations, backgrounds, marquees, border beams). Don't use
   both for the same job. Use Magic UI sparingly: a few accents per page, not stacked in one viewport.
2. **Colour tokens.** Untitled UI tokens are the source of truth (`text-primary`, `bg-secondary`,
   `border-secondary`, …). Never define shadcn's `--color-primary` or `--color-secondary`: they collide with
   Untitled UI's `bg-primary` / `text-primary` utilities, which mean something different (white background /
   main text colour). Do not paste shadcn's default theme variables block into the CSS.
3. **shadcn-style tokens.** Magic UI files may use `bg-background`, `text-foreground`, `border-border`,
   `text-muted-foreground`, `bg-card`, etc. Support them only via a separate `@theme` block that aliases the
   non-colliding names to Untitled UI tokens (e.g. `--color-background: var(--color-bg-primary)`), so they
   follow brand colours and dark mode. If a Magic UI file uses `bg-primary` / `text-primary`, rewrite it to the
   Untitled UI meaning.
4. **Magic UI files are ours.** After `shadcn add`, edit the copied file to use Untitled UI tokens if the
   colours look wrong. Prefer that to adding new global CSS variables. Check the component's docs for extra
   keyframes (add to CSS) and npm dependencies.
5. **Dark mode.** One switch only: the `.dark-mode` class. Its `dark:` variant is already mapped to it. Don't
   add shadcn's `.dark` class or a second dark-mode variant.
6. **Class helpers.** `cx` from `@/utils/cx` in Untitled UI code (it knows the `display-*` text sizes);
   `cn` from `@/lib/utils` in Magic UI code.
7. **Never run** `shadcn init` or `untitledui init --overwrite` again; each rewrites the other's CSS.

## Notes

- Dark mode: Untitled UI uses a `.dark-mode` class (its `dark:` variant is mapped to it).
- Files are kebab-case. Imports from `react-aria-components` are prefixed `Aria*`.
- `npm run dev` / `npm run build` / `npm run lint`.
