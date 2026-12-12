# astro-plugin-i18n template

Minimal project template for `@gschz/astro-plugin-i18n`. See the main [README](https://github.com/gschz/astro-plugin-i18n/README.md) for full documentation.

## Quick start

```bash
cd template
bun install
bun run dev
```

## Pages

| Route                 | Content                                     |
| --------------------- | ------------------------------------------- |
| `/` (es) or `/en/`    | Home — hero section + getting started       |
| `/blog` or `/en/blog` | Blog — interpolation and pluralization demo |

All routes are dynamic with `[...lang]` prefix.

## Project structure

```
src/
  locales/
    en/     (common.json, home.json, blog.json)
    es/     (common.json, home.json, blog.json)
  layouts/
    BaseLayout.astro
  views/
    HomeView.astro
    BlogView.astro
  pages/
    index.astro
    [...lang]/
      index.astro
      blog.astro
  components/
    layout/
      Header.astro
      Footer.astro
    ui/
      HeroSection.astro
  styles/
    global.css
  types/
    i18n-types.d.ts  (auto-generated)
```

## Environment

| Variable          | Purpose                                                   |
| ----------------- | --------------------------------------------------------- |
| `PUBLIC_SITE_URL` | Canonical URL for SEO (defaults to request origin in dev) |
