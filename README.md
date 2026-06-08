# TEST1

A production-ready boilerplate built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Node.js**, organized using **Clean Architecture**.

The codebase is split into four concentric layers with a strict, inward-only dependency rule, so business logic stays isolated from frameworks, UI, and I/O.

## Tech Stack

- **React 18** + **TypeScript** — UI and type safety
- **Vite** — dev server and build tooling
- **Tailwind CSS** — utility-first styling
- **Node.js** — runtime/tooling
- **ESLint + Prettier** — linting and formatting (with custom layer-boundary rules)

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Setup

```bash
# 1. Install dependencies
npm install

# 2. (Optional) configure environment
cp .env.example .env

# 3. Start the dev server
npm run dev
```

The app runs at http://localhost:5173.

### Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint (enforces layer boundaries) |
| `npm run lint:fix` | Auto-fix lint issues |
| `npm run format` | Format with Prettier |
| `npm run typecheck` | Type-check without emitting |

## Clean Architecture

Dependencies point **only inward**:

```
interfaces ──▶ application ──▶ domain
infrastructure ──▶ application ──▶ domain
```

`domain` imports nothing from outside itself.

### Layers

| Layer | Path | Responsibility | May import |
| --- | --- | --- | --- |
| **Domain** | `src/domain/` | Entities, value objects, domain services, repository interfaces, domain errors. Pure business rules, zero outside knowledge. | only `domain` |
| **Application** | `src/application/` | Use cases (`execute(dto)`), DTOs, mappers, ports. Orchestrates the domain. | `domain` |
| **Infrastructure** | `src/infrastructure/` | Repository implementations, external clients, config (`process.env`/`import.meta.env`), composition root. All I/O lives here. | `domain`, `application` |
| **Interfaces** | `src/interfaces/` | React components/controllers, entry point. Translates user input into use case calls and renders results. | `application` |

### How the layers connect (this project)

1. **Domain** defines `User`, the `Email` value object, the `UserRepository` interface, the `IdGenerator` abstraction, and the `UserRegistrationPolicy` domain service.
2. **Application** defines use cases like `RegisterUser`, `ListUsers`, and `GetUser`. Each has an `execute(...)` method, receives dependencies via its constructor, and returns DTOs (never entities).
3. **Infrastructure** provides `InMemoryUserRepository` (implements the domain port), `UuidIdGenerator`, `SystemClock`, and the **composition root** (`composition/container.ts`) that wires concrete implementations into use cases.
4. **Interfaces** (React) consumes use cases through `UseCasesContext`. Components stay thin — they call `useCase.execute(...)` and render the returned DTOs. The composition root is injected at the single bootstrap edge, `src/interfaces/main.tsx`.

### Enforced boundaries

Layer boundaries are enforced automatically by ESLint via `no-restricted-imports` (see `.eslintrc.cjs`). For example, importing `@infrastructure/*` from a domain or application file fails linting. The only intentional exception is the composition entry point (`main.tsx`), which wires the container.

### Path aliases

| Alias | Maps to |
| --- | --- |
| `@domain/*` | `src/domain/*` |
| `@application/*` | `src/application/*` |
| `@infrastructure/*` | `src/infrastructure/*` |
| `@interfaces/*` | `src/interfaces/*` |

### Extending the project

- **New business rule?** → `src/domain/`
- **New operation/workflow?** → new use case in `src/application/use-cases/`
- **Real database / external API?** → new implementation in `src/infrastructure/` of an existing domain/application interface, then wire it in the composition root
- **New screen or endpoint?** → `src/interfaces/`

> The `CLAUDE.md` files in the root and each `src/*` folder define the architectural contract. Read them before adding code.
