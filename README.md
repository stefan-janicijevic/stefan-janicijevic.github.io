# stefan-janicijevic.github.io

A personal portfolio site styled as a Windows 98 desktop — draggable/resizable
windows, a Start menu, a taskbar, and a terminal easter egg — built with React,
TypeScript, and Vite. Hosted on GitHub Pages.

See [plan.md](./plan.md) for the design/architecture plan and [TASKS.md](./TASKS.md)
for build progress.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy

Pushes to `main` deploy automatically via `.github/workflows/deploy.yml` to
GitHub Pages (Settings → Pages → Source: GitHub Actions).

## Websites in the browser

The desktop has an old-style browser. It starts open and minimized, with the tabs
listed in `startTabs`, and its search page finds every site in `src/data/sites.ts`.

To add a website:

1. Copy its built files to `public/sites/<id>/`. Links between its files must be relative.
2. Add an entry to `src/data/sites.ts`.
3. Optional: add its id to `startTabs` to have it open from the start.

## Wallpaper

The wallpaper follows the visitor's clock: sunrise, noon, sunset and night. Change
the start hours in `src/desktop/wallpapers.ts`.

Click the taskbar clock to try another time. It resets when the page is refreshed.

## Content

Placeholder bio, skills, and project content live in `src/data/*.ts`; a real
resume PDF and project screenshots go in `public/assets/`. Replace these
before treating the site as launch-ready — see the follow-up note in
[TASKS.md](./TASKS.md).
