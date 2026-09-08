# decision

A choice made and the reasoning behind it — the path taken over the alternatives.

## Navigation between the landing page and registration screen uses a custom hash-route hook…

What: Navigation between the landing page and registration screen uses a custom hash-route hook (`window.location.hash` mapped to 'landing'/'register', re-rendering on `hashchange`) instead of installing a router library · Why: keeps the CTA a real link (back button and deep links work) while adding zero new runtime dependencies, satisfying the acceptance criterion that no new runtime dependency appear beyond what navigation requires · Where: src/interfaces/hooks/useHashRoute.ts, consumed by src/interfaces/App.tsx as a thin switch on the route <!-- id: 65ee5075-89e0-42cf-acd6-5e5dd9403cbd-0 -->
