# convention

A rule the codebase follows — naming, patterns, and where things live.

## Landing-page presentation components (SiteHeader, Hero, Features, Footer, LandingPage) li…

What: Landing-page presentation components (SiteHeader, Hero, Features, Footer, LandingPage) live under src/interfaces/components/landing/ · Why: keeps the new marketing surface grouped and separate from existing form/list components while staying inside the presentation layer with no imports from @domain or @infrastructure · Where: src/interfaces/components/landing/ <!-- id: 65ee5075-89e0-42cf-acd6-5e5dd9403cbd-1 -->

## The registration UI was extracted from App.tsx into its own src/interfaces/components/Reg…

What: The registration UI was extracted from App.tsx into its own src/interfaces/components/RegisterPage.tsx (with a 'Back to home' link), leaving App.tsx as a thin switch that renders LandingPage or RegisterPage based on the hash route · Why: — · Where: src/interfaces/App.tsx, src/interfaces/components/RegisterPage.tsx <!-- id: 65ee5075-89e0-42cf-acd6-5e5dd9403cbd-2 -->

## New UI must reuse the existing design tokens exactly: the `brand` indigo Tailwind scale (…

What: New UI must reuse the existing design tokens exactly: the `brand` indigo Tailwind scale (e.g. bg-brand-600) for accents/primary buttons, the system-ui font stack from index.css, and the rounded-lg / border-gray-200 style already used by existing components like RegisterUserForm · Why: keeps new marketing surfaces visually consistent with the existing form/list UI without introducing new design tokens or inline styles · Where: tailwind.config.js, src/interfaces/index.css, src/interfaces/components/RegisterUserForm.tsx <!-- id: 65ee5075-89e0-42cf-acd6-5e5dd9403cbd-6 -->
