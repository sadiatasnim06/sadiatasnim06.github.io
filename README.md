# Sadia Tasnim — Portfolio

Interactive personal portfolio (Next.js, React, TypeScript, Tailwind CSS, Framer Motion). Static export for **GitHub Pages**.

## Develop

```bash
npm install
npm run dev
```

## Build (static site)

```bash
npm run build
```

Output is written to `out/`. `public/.nojekyll` is included so `_next/` assets work on GitHub Pages.

## GitHub Pages

1. Push this folder to a repository such as `username.github.io` (user site) or enable Pages on a `gh-pages` branch.
2. Set **Build and deployment → Source** to deploy the `out/` directory (GitHub Actions recommended), or upload `out/` manually.
3. For a **project site** (`username.github.io/repo-name/`), set `basePath` and `assetPrefix` in `next.config.ts` to `/repo-name`.

## Replace portrait

Swap [`public/images/profile-placeholder.svg`](public/images/profile-placeholder.svg) with your photo (keep the same path or update `portraitSrc` in [`src/data/portfolio.ts`](src/data/portfolio.ts)).

## Scripts

| Command        | Description        |
| -------------- | ------------------ |
| `npm run dev`  | Development server |
| `npm run build`| Static export      |
| `npm run lint` | ESLint             |
| `npm start`    | Serve production   |