import { useEffect, useState } from 'react';

/** Screens the app can show. Kept as a closed union so App's switch is exhaustive. */
export type Route = 'landing' | 'register';

/** Hash fragments that map to each route. Use these in links instead of raw strings. */
export const ROUTE_HASH: Record<Route, string> = {
  landing: '#/',
  register: '#/register',
};

function readRoute(hash: string): Route {
  return hash === ROUTE_HASH.register ? 'register' : 'landing';
}

/**
 * Minimal hash-based navigation. There is no router library in this project,
 * so the current screen is derived from `window.location.hash`, which keeps
 * the CTA a real link and makes the back button and deep links work with no
 * new dependency.
 */
export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => readRoute(window.location.hash));

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return route;
}
