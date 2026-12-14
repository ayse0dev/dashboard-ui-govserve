# Health and Sanitation — admin dashboard

## Run it

Needs Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3100.

## Files

- `src/nav.ts`: sidebar modules and their tabs
- `src/pages/Dashboard.tsx`: dashboard
- `src/lib/demoData.ts`: dashboard numbers (demo data)
- `src/shell/`: sidebar, top bar, tabs, mobile navigation
- `src/styles/`: GOVSERVE styles, loaded in the order shown in `src/main.tsx`

To use it in the real system, copy `src/styles/`, `src/shell/`, `src/nav.ts`, `src/lib/` and `src/pages/Dashboard.tsx`, then wrap the admin routes in `<PortalShell />`.
