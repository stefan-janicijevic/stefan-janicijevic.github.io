# Tasks

See [plan.md](./plan.md) for full detail on each milestone.

- [x] 1. Scaffold & cleanup — Vite React-TS app, install deps (`zustand`, `react-rnd`, `98.css`), remove placeholder content, commit
- [x] 2. Static desktop shell — `Desktop`, `DesktopIcon` grid, static `Taskbar`, background styling
- [x] 3. Window manager core — `windowStore` (zustand), `Window` (drag/resize/focus/minimize/maximize/close), wire icons + taskbar buttons
- [x] 4. Content windows — `data/*.ts` (placeholder content), `AboutWindow`, `SkillsWindow`, `ProjectsWindow`, `ResumeWindow`
- [x] 5. Terminal app — `TerminalWindow`, `commands.ts` registry, scrollback, starter commands
- [x] 6. Start menu — `StartMenu` wired to app registry (done alongside the desktop shell milestone)
- [x] 7. Responsiveness pass — mobile breakpoint (stacked icons, auto-maximized windows, disabled drag/resize; CSS landed with the desktop shell, verified separately on a 390x844 viewport with the Start menu, terminal, and window switching)
- [x] 8. Polish — boot screen, favicon, README rewrite (sound effects and a custom cursor image were left out — no legitimate source asset for either, and both were marked optional/low-priority in plan.md)
- [x] 9. Deploy — Pages Source switched to "GitHub Actions", `.nojekyll` added (the live site was initially serving the old branch-based Jekyll deployment, which returned the raw unbuilt `/src/main.tsx` and broke module loading — a fresh push resolved it), live and verified at https://stefan-janicijevic.github.io
- [x] 10. Browser — `BrowserWindow` with tabs, a search page and `data/sites.ts`; Bee Notes lives in `public/sites/bee-notes/`. A window that starts minimized is only mounted when first opened, because react-rnd measures its position on mount and a hidden window jumped on the first click

**Follow-up (not a build blocker):** swap placeholder content in `data/profile.ts`, `data/skills.ts`, `data/projects.ts`, and `public/assets/resume.pdf` for real content.
