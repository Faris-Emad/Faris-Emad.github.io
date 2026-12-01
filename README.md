# faris-emad.github.io

Personal site of Faris ImadElden. React 18, TypeScript, Tailwind CSS v4 and Vite, laid out the
shadcn way (`components.json`, `@/` alias, primitives in `src/components/ui`).

```
src/
  components/
    ui/halftone-nebula.tsx   WebGL2 halftone night sky (hero background)
    sections/                hero, about, stack, work, contact
  lib/site.ts                all copy that changes: name, links, stack, projects
  lib/utils.ts               shadcn `cn()` helper
  index.css                  Tailwind import + brand tokens
```

## Develop

```bash
npm install
npm run dev
```

## Deploy

`.github/workflows/deploy.yml` builds and publishes `dist/` on every push to `main`.
One-time setup: repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Adding a project

Append an entry to `projects` in `src/lib/site.ts`.

## Adding shadcn components

`components.json` is already configured, so `npx shadcn@latest add button` drops new
primitives into `src/components/ui`.
