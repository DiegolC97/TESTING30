import { ROUTE_HASH } from '../../hooks/useHashRoute';

/** Top bar of the landing page: product name plus a compact sign-up link. */
export function SiteHeader() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href={ROUTE_HASH.landing} className="text-lg font-bold tracking-tight text-gray-900">
          TEST1
        </a>
        <div className="flex items-center gap-4">
          <a
            href="#features"
            className="hidden text-sm font-medium text-gray-600 hover:text-gray-900 sm:inline"
          >
            Features
          </a>
          <a
            href={ROUTE_HASH.register}
            className="rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            Sign up
          </a>
        </div>
      </nav>
    </header>
  );
}
