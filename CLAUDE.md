# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build Commands

```bash
npm install          # Install dependencies
npm start            # Start dev server (localhost:3000)
npm run build        # Production build
npm run deploy       # Build and deploy to GitHub Pages
npm run resume:build # Compile resume/Resume.tex into the website PDF
npm run optimize-images  # Run image optimization script
```

## Architecture Overview

Personal portfolio site for Will Hunt, built with React 19 (Create React App) and Framer Motion. Live at `wunt.dev`.

`npm run deploy` builds and pushes `build/` to the `gh-pages` branch, which is what GitHub Pages serves. Merging to `main` does not deploy.

### Routing

Uses **BrowserRouter**. Routes are in `src/App.js`. GitHub Pages needs a real file for every address, so `scripts/build-pages.js` writes a static HTML page per route after the build. **A new page needs both** a route in `src/App.js` and an entry in `src/data/site.js` (title, description, redirects, link previews). Projects are added to `site.js` automatically.

- `/` - `Home.js`
- `/projects`, `/projects/:id` - `Projects.js`
- `/writing`, `/writing/<slug>` - `Thoughts.js` and one component per essay, using `ThoughtPage`
- `/favorites`, `/favorites/:year` - `Favorites.js`, `FavoritesYear.js`
- `/projects/bingo/` is a standalone game in `public/projects/bingo/`. Its project page is `/projects/bingo-card`; never give a project the id `bingo`.

### Projects

- `src/data/projects.js` - every project: id, title, line, colors, picture sizes, links. Order is the order in the wheel.
- `src/projects/writing/<id>.js` - longer writing for one project (small markdown subset, documented in `index.js` there). No file means the page shows just its picture, line and links.
- `public/assets/projects/art/<id>.webp` - the picture.
- `src/projects/engine.js` - the wheel, pages and scroll. Plain DOM on purpose: the scroll is driven frame by frame. `Projects.js` mounts it and connects it to the router. Numbers that decide how it feels are in `FEEL`.

How the scroll must behave: a soft scroll at either end gives a little and springs back; a hard one brings in the next or previous project. One swipe never moves more than one project, and there are no timed cooldowns. Check changes in Safari as well as Chrome.

### Data shared with Node scripts

`src/data/site.js` and `src/data/projects.js` are CommonJS because the build scripts read them too. Don't use object spread in either: the dev server accepts it, but the production build fails.

### Styling

- Plain CSS, one file per page or component. Prefer this over Tailwind utilities.
- Design tokens are in `src/index.css` under `:root`; use them with `var(--token-name)`.

### Fonts

- **Clash Display** (`--font-display`) - header and display text
- **Archivo** (`--font-body`) - body
- **Newsreader** (`--font-serif`) - essays and project writing

### Assets

- `public/generated/` is gitignored. `scripts/optimize-images.js` creates it before start and build: resized photos, icons and link preview cards.
- The resume source is `resume/Resume.tex`. The generated (gitignored) PDF is `src/assets/Resume.pdf`; it is compiled automatically before start/build/deploy.
