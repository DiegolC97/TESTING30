import { ROUTE_HASH } from '../../hooks/useHashRoute';

const LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Sign up', href: ROUTE_HASH.register },
  { label: 'GitHub', href: 'https://github.com' },
];

/** Site footer: product name, tagline, basic links and copyright. */
export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-lg font-bold text-gray-900">TEST1</p>
          <p className="mt-1 text-sm text-gray-500">
            React + TypeScript + Vite + Tailwind, structured with Clean Architecture.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-gray-600 hover:text-brand-600">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-gray-200">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-gray-400 sm:px-6">
          © {new Date().getFullYear()} TEST1. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
