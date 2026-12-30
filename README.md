# Zing Gardens Bombolulu | Timeless Homes & Garden Sanctuary by Bamba Holdings

This is the website for Zing Gardens Apartments in Bombolulu, Mombasa.


To create a production build and preview it locally:

```sh
npm run build
npm run preview

```

To run type checking:

```sh
npm run typecheck

```

## Project Structure

```
src/
  routes/             Route modules: one `index.tsx` per URL (its title and description: `<PageHead>`)
  views/              Pages (2): `home.tsx` with its `home.module.css`
  layouts/            Layout templates (1): the navigation and footer around pages
  components/         Components (10), in the folders of the design project
  icons/              Vector graphics (1)
  styles/             Site-wide styles
    tokens.ts         Colour styles as CSS variables (`--token-…`)
    text/             Shared text and link styles (5): `<style>.css` classes, `<style>.ts` exports them
    fonts/            `@font-face` rules, one stylesheet per family
  code/               The site's own code components and overrides (3)
  vendor/             Third-party components and shared modules
  site/               Site tables: `routes.ts` (routes, locales, page transitions)
  lib/deframer/       Runtime kit (`@/deframer`)
  main.tsx            Browser entry point (React Router hydration)
  root.tsx            Root route (styles, layout wrapper, 404 fallback)
  routes.tsx          Route definitions loaded on demand
  entry-server.tsx    Server-side HTML entry for build-time prerendering
scripts/
  prerender.ts        Prerenders every page into `dist/` at build time (`404.html`, etc.)
  typecheck.ts        Type checking script
public/               Static files served as they are
index.html            Base HTML document
vercel.json           Vercel clean URLs and 404 configuration
netlify.toml          Netlify 404 configuration

```

Every file and folder name is kebab-case. Imports use the `@/` alias for `src/` (e.g., `@/components/header/logo`), and `@/deframer` points to `src/lib/deframer`.


## Routes

| URL | Route file |
| --- | --- |
| `/` | `src/routes/index.tsx` |
| `/404` | `src/routes/404/index.tsx` |


## Ownership 

All site content, design, media, and custom code (`src/code`) belong to Bamba Holdings Limited. 