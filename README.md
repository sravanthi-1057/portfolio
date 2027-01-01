# Sravanthi's Portfolio

An interactive, scrapbook-inspired personal portfolio website built with **React**, **Vite**, **GSAP** (`ScrollTrigger` + `Draggable`), **Lenis** smooth scrolling, and custom inline **SVG** illustrations.

## Getting Started

1. Move into the `portfolio` directory and install dependencies (if not already installed):

```bash
cd portfolio
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the local URL shown in your terminal (typically `http://localhost:5173`) to preview your portfolio live.

## Personalizing Your Content & Images

All placeholder text, links, projects, journey milestones, skills, achievements, and contact details live in one central file:

- `src/data/portfolioData.js`

### Adding Your Own Photos & Cut-Out Portrait

1. For the **initial loading screen photo**: save your portrait inside `src/assets/` (for example `src/assets/profile.jpg`), import it in `src/data/portfolioData.js`, and set `preloader.avatarUrl` to that imported image (or put it in `public/images/profile.jpg` and set `avatarUrl: "/images/profile.jpg"`).
2. For the **Hero cut-out & portfolio cards**: create `public/images/` inside `portfolio/`, save your transparent-background portrait as `public/images/portrait.png` (and optional project/polaroid/certificate images), and update `hero.portraitUrl` or `imageUrl` in `src/data/portfolioData.js`.

## Intro Preloader Behavior

The full-screen intro animation (`src/components/Preloader.jsx`) plays once per browser session (tracked via `sessionStorage` key `sravanthi_portfolio_intro_seen`). To replay it in the same tab during development, clear `sessionStorage` in browser DevTools or open a fresh tab.

## Useful Scripts

- `npm run dev` — Run the local Vite dev server with hot reload.
- `npm run lint` — Run `oxlint` to catch React or JavaScript issues.
- `npm run build` — Build an optimized production bundle into `dist/`.
- `npm run preview` — Preview the production build locally.
