import { renderToString } from 'react-dom/server';
import { AppShell } from './App';
import { ErrorBoundary } from '@/components/error-boundary';

/** Rendert die App für einen Pfad zu statischem HTML (nur fürs Prerendering).
 *  Gleicher Baum wie in main.tsx, damit die Hydration exakt passt. */
export function render(path: string): string {
  return renderToString(
    <ErrorBoundary>
      <AppShell ssrPath={path} />
    </ErrorBoundary>,
  );
}

// Für scripts/prerender.mjs: Titel, Texte und Kontaktdaten aus EINER Quelle.
export { ROUTE_META, PRERENDER_ROUTES } from './lib/meta';
export { SITE_URL, DRAFT_MODE } from './config';
export { PRACTICE, DOCTORS } from './content/practice';
export { HOURS } from './lib/hours';
