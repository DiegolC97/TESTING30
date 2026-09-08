# convention

A rule the codebase follows — naming, patterns, and where things live.

## Marketing UI lives under components/landing; screens are *Page components

- **What**: Purely presentational landing sections (`SiteHeader`, `Hero`, `Features`, `Footer`) live in `src/interfaces/components/landing/` and are composed by `LandingPage`. Screens that orchestrate use cases are `*Page.tsx` in `src/interfaces/components/` (e.g. `RegisterPage`). `App` only picks a page.
- **Why**: Keeps `App` a thin route switch and separates zero-logic marketing UI from use-case-driven screens, matching the "controllers are thin" rule for the interfaces layer.
- **Where**: `src/interfaces/components/landing/`, `src/interfaces/components/RegisterPage.tsx`.
- **Learned**: 2026-09-08, landing page work order.

## Design tokens for UI: brand indigo, rounded-lg/gray-200, Tailwind only

- **What**: Accents and primary buttons use the `brand` scale (`bg-brand-600 hover:bg-brand-700`, `bg-brand-50` tiles, `text-brand-600`). Cards use `rounded-lg border border-gray-200 bg-white shadow-sm`. No inline `style=` and no new global CSS beyond `index.css`.
- **Why**: The `brand` palette in `tailwind.config.js` only defines 50/100/500/600/700, and the existing form already uses this border language; staying inside it keeps the app visually consistent without extra CSS.
- **Where**: `tailwind.config.js`, `src/interfaces/components/**`.
- **Learned**: 2026-09-08, landing page work order.
