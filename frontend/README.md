# MindPulse AI frontend

Vite + React + TypeScript app with Material UI. Light mode only.

## Run

```bash
cd frontend
npm install
npm run dev
```

Open the URL that Vite prints, usually http://127.0.0.1:5173.

## Scripts

- `npm run dev` - start the dev server.
- `npm run build` - typecheck and build to `dist/`.
- `npm run typecheck` - run `tsc --noEmit`.
- `npm run preview` - serve the built files.

## Layout

- `src/theme.ts` - colours, radii and type scale. `tokens` exports the raw values.
- `src/components/AppShell.tsx` - top bar, mobile bottom nav, page container.
- `src/components/ui/` - `PageTitle`, `SurfaceCard`, `EmptyState`, `DisclaimerLine`.
- `src/pages/` - one placeholder file per route.
- `src/types.ts` - shared data types.
- `src/mock/` - sample data. No network calls.
