# gotcha

A non-obvious pitfall or trap, learned the hard way.

## `color-scheme: light dark` makes unstyled surfaces and inputs go dark

- **What**: `index.css` declares `color-scheme: light dark`, so with the OS in dark mode the body canvas and native inputs render dark while text classes like `text-gray-900` stay dark too, giving invisible text and black input fields inside white cards.
- **Why**: The UA stylesheet applies dark defaults to anything without an explicit Tailwind background/text color. Page roots must set `bg-white text-gray-900`, and inputs must set `bg-white text-gray-900`, or the page breaks for dark-mode users.
- **Where**: `src/interfaces/index.css`, `LandingPage.tsx`, `RegisterPage.tsx`, `RegisterUserForm.tsx`.
- **Learned**: 2026-09-08, caught in headless Chrome screenshots during the landing page work order.

## `npm run build` needs `@types/node` for vite.config.ts

- **What**: `tsc -b` also type-checks `vite.config.ts` via `tsconfig.node.json`; without `@types/node` it fails on `node:url` and `import.meta.url`.
- **Why**: The config uses Node URL helpers for path aliases, but the original boilerplate never declared the types. `@types/node` is now a devDependency; do not remove it.
- **Where**: `vite.config.ts`, `tsconfig.node.json`, `package.json`.
- **Learned**: 2026-09-08, baseline build was red before the landing page work.
