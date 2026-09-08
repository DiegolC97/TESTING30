# decision

A choice made and the reasoning behind it — the path taken over the alternatives.

## Navigation uses hash routes, not a router library

- **What**: Screens are selected from `window.location.hash` (`#/` landing, `#/register` registration) by the `useHashRoute` hook; `App` switches on its `Route` union. Links use the `ROUTE_HASH` map, never raw strings.
- **Why**: The app has two screens and no router dependency. A hash hook keeps the CTA a real anchor, makes back/forward and deep links work, and adds zero runtime dependencies. Add a router only if nested or parameterised routes appear.
- **Where**: `src/interfaces/hooks/useHashRoute.ts`, `src/interfaces/App.tsx`.
- **Learned**: 2026-09-08, landing page work order.
