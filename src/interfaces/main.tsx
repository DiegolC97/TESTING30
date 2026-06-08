import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { UseCasesProvider } from './providers/UseCasesContext';
import './index.css';

/**
 * Application bootstrap (composition entry point).
 *
 * This file is the single outermost edge of the app. It pulls the assembled
 * use cases from the infrastructure composition root and injects them into the
 * UI tree. The rest of the interfaces layer remains ignorant of concrete
 * implementations and depends only on application use case types.
 *
 * The import below is intentionally exempt from the "interfaces must not import
 * infrastructure" rule because wiring the container is, by definition, the job
 * of the composition root.
 */
// eslint-disable-next-line no-restricted-imports
import { getContainer } from '@infrastructure/composition/container';

const useCases = getContainer();

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element #root not found in index.html');
}

createRoot(rootElement).render(
  <StrictMode>
    <UseCasesProvider useCases={useCases}>
      <App />
    </UseCasesProvider>
  </StrictMode>,
);
