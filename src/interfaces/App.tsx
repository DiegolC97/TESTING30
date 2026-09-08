import { useHashRoute } from './hooks/useHashRoute';
import { LandingPage } from './components/landing/LandingPage';
import { RegisterPage } from './components/RegisterPage';

/**
 * Root UI controller. Picks the screen to show from the URL hash and renders
 * it. Contains NO business logic — that lives in the application/domain layers.
 */
export default function App() {
  const route = useHashRoute();

  switch (route) {
    case 'register':
      return <RegisterPage />;
    case 'landing':
      return <LandingPage />;
  }
}
