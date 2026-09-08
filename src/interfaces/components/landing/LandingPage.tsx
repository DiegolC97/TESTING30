import { SiteHeader } from './SiteHeader';
import { Hero } from './Hero';
import { Features } from './Features';
import { Footer } from './Footer';

/** Marketing entry screen shown at the app root. Purely presentational. */
export function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Features />
      </main>
      <Footer />
    </div>
  );
}
