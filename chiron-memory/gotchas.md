# gotcha

A non-obvious pitfall or trap, learned the hard way.

## index.css declares `color-scheme: light dark`, which under a dark OS theme renders form i…

What: index.css declares `color-scheme: light dark`, which under a dark OS theme renders form inputs (and any unstyled surface) black-on-black · Why: this is invisible unless tested with a dark system theme, and broke the registration form inputs · Where: src/interfaces/index.css, src/interfaces/components/RegisterUserForm.tsx · Learned: give inputs and page roots explicit `bg-white text-gray-900` (or equivalent) Tailwind classes rather than relying on the browser default color-scheme <!-- id: 65ee5075-89e0-42cf-acd6-5e5dd9403cbd-3 -->

## `npm run build` runs `tsc -b`, which type-checks vite.config.ts; that file imports `node:…

What: `npm run build` runs `tsc -b`, which type-checks vite.config.ts; that file imports `node:url` and uses `import.meta.url` but the project had no Node type definitions installed, so the build failed with 'Cannot find module node:url' · Why: this predated the landing-page work and was blocking a green baseline required before starting feature work · Where: vite.config.ts, package.json · Learned: `@types/node` must be kept as a dev dependency for the build to pass; it is dev-only so it doesn't count against the 'no new runtime dependency' constraint <!-- id: 65ee5075-89e0-42cf-acd6-5e5dd9403cbd-4 -->

## src/interfaces/providers/UseCasesContext.tsx exports both a React component and the `useU…

What: src/interfaces/providers/UseCasesContext.tsx exports both a React component and the `useUseCases` hook from the same file, which trips the react-refresh 'only export components' ESLint rule; since lint runs with `--max-warnings 0` this alone fails the lint gate · Why: — · Where: src/interfaces/providers/UseCasesContext.tsx · Learned: resolved with a documented eslint-disable comment on the hook export, following the precedent already used in main.tsx for its infrastructure import, rather than splitting the file <!-- id: 65ee5075-89e0-42cf-acd6-5e5dd9403cbd-5 -->

## `npm run format:check` (Prettier) fails on `src/interfaces/index.css`

What: `npm run format:check` (Prettier) fails on `src/interfaces/index.css` · Why: this predates the landing-page work, was not fixed since it isn't part of the required gates (only lint/typecheck/build are, per acceptance criterion 4), so it was deliberately left red · Where: src/interfaces/index.css <!-- id: 65ee5075-89e0-42cf-acd6-5e5dd9403cbd-9 -->
