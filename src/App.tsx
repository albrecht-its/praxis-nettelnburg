import { type ReactNode } from 'react';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import { ErrorBoundary } from '@/components/error-boundary';
import { ReceptionProvider } from '@/components/reception';
import NotFound from '@/pages/not-found';
import Home from '@/pages/home';
import { Impressum, Datenschutz } from '@/pages/legal';

function Routes() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/impressum" component={Impressum} />
        <Route path="/datenschutz" component={Datenschutz} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Gemeinsamer Baum für Client (Hydration) und Prerendering.
 *  `ssrPath` ist nur beim statischen Rendern gesetzt. */
export function AppShell({ ssrPath }: { ssrPath?: string }) {
  return (
    <WouterRouter base={BASE} ssrPath={ssrPath}>
      <ReceptionProvider>
        <Routes />
      </ReceptionProvider>
    </WouterRouter>
  );
}

export default function App() {
  return <AppShell />;
}
