interface Feature {
  title: string;
  description: string;
  /** Short glyph rendered inside the accent tile. */
  glyph: string;
}

const FEATURES: Feature[] = [
  {
    title: 'Instant registration',
    description:
      'Add a user with a name and email and see them in the list immediately. No page reloads, no waiting.',
    glyph: '⚡',
  },
  {
    title: 'Validated by the domain',
    description:
      'Email format and registration rules are enforced once, in one place, so every entry point behaves the same.',
    glyph: '✓',
  },
  {
    title: 'Clear error messages',
    description:
      'When something is wrong, the form tells you exactly what and lets you fix it without losing your input.',
    glyph: '💬',
  },
  {
    title: 'Clean Architecture',
    description:
      'Domain, application, infrastructure and interfaces stay separate, so the UI never knows about storage.',
    glyph: '◫',
  },
  {
    title: 'Type-safe end to end',
    description:
      'Strict TypeScript from the entities to the components catches mistakes before they reach a user.',
    glyph: 'TS',
  },
  {
    title: 'Swappable storage',
    description:
      'Ships with an in-memory repository. Replace it with a database by implementing one interface.',
    glyph: '⇄',
  },
];

/** Capabilities of the product presented as a responsive grid of simple cards. */
export function Features() {
  return (
    <section id="features" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Everything you need to onboard users
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Small on the surface, solid underneath. Each capability is built to be extended.
          </p>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <li
              key={feature.title}
              className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-base font-semibold text-brand-600"
              >
                {feature.glyph}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{feature.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
