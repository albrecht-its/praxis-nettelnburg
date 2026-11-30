import { createRoot, hydrateRoot } from 'react-dom/client';

import App from './App';
import { ErrorBoundary } from '@/components/error-boundary';

import './index.css';

const container = document.getElementById('root')!;

const tree = (
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);

// Vorgerenderte Seiten enthalten bereits Markup → hydratisieren.
// Im Dev-Modus ist #root leer → normal rendern.
if (container.hasChildNodes()) {
  hydrateRoot(container, tree);
} else {
  createRoot(container).render(tree);
}
