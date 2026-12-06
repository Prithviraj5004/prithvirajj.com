# Prithviraj Salunke · Portfolio

Neo-brutalist single-page portfolio. React + Vite + TypeScript + Tailwind CSS v4, with shadcn/ui-style components.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

## Where things live

```
public/                favicon, robots.txt (served as-is)
src/
  main.tsx             entry point
  App.tsx              page order: Navbar, Hero, Projects, About, Contact, Footer
  index.css            Tailwind import, theme tokens (light/dark), all page styles
  components/          Navbar, Hero, Projects, ProjectCard, About, Contact, Footer, ThemeToggle
  components/ui/       shadcn-style primitives: Button, Card, Badge
  hooks/use-theme.ts   light/dark toggle, saved in localStorage
  data/projects.ts     your three projects (edit text, status, add href when ready)
  data/site.ts         contact links, About facts, nav links
  lib/utils.ts         cn() helper
components.json        shadcn CLI config (npx shadcn@latest add <component>)
```

## Things to fill in

- `src/data/site.ts`: add your Email, LinkedIn, X and GitHub links (empty ones show as "add link").
- `src/data/projects.ts`: add `href` to a project to turn "Link coming soon" into a real link.
- Colours: `--pink`, `--yellow`, `--mint`, `--sky` at the top of `src/index.css`.
