import { ROUTE_HASH } from '../../hooks/useHashRoute';

/** Above-the-fold pitch: what TEST1 is, one supporting line, and the primary CTA. */
export function Hero() {
  return (
    <section className="bg-gradient-to-b from-brand-50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <span className="inline-block rounded-full border border-brand-100 bg-white px-3 py-1 text-xs font-medium text-brand-700">
          React · TypeScript · Clean Architecture
        </span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
          User registration, <span className="text-brand-600">done right</span>.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          TEST1 is a production-ready starting point for apps that onboard users. Register people in
          seconds with validated emails and clear error messages, on a codebase that keeps business
          rules separate from the UI.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={ROUTE_HASH.register}
            className="w-full rounded-md bg-brand-600 px-6 py-3 text-center font-medium text-white shadow-sm hover:bg-brand-700 sm:w-auto"
          >
            Get started for free
          </a>
          <a
            href="#features"
            className="w-full rounded-md border border-gray-200 bg-white px-6 py-3 text-center font-medium text-gray-700 hover:bg-gray-50 sm:w-auto"
          >
            See what it does
          </a>
        </div>
      </div>
    </section>
  );
}
