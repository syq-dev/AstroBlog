# heyitsmeseej.com

Source for my personal site. Blog, projects, and whatever else I'm working on.

## Running it

```bash
npm install
npm run dev      # localhost:4321
npm run build    # static output to dist/
npm run preview
```

## Layout

```
src/
  components/    Header, Footer, PostRow, Link
  content/       blog, projects, musings, art (markdown)
  layouts/       PageLayout
  pages/         routes
  styles/        global.css
```

Posts live in `src/content/<collection>/`. Frontmatter needs `title`,
`description`, and `date`; `draft: true` keeps a post out of the build.
Projects also take optional `demoURL` and `repoURL`.

## Stack

Astro, Tailwind, TypeScript. Inter and Lora via Fontsource. Deployed on Vercel.

Built on [Astro Nano](https://github.com/markhorn-dev/astro-nano) by Mark Horn.
