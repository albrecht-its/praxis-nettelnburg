import { Layout } from '@/components/layout';
import { BASE, PRACTICE } from '@/content/practice';
import { useSeo } from '@/lib/seo';

export default function NotFound() {
  useSeo('/404');
  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-5 py-24 md:py-32">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">Fehler 404</p>
        <h1 className="mt-3 text-4xl font-semibold md:text-5xl">Diese Seite gibt es leider nicht.</h1>
        <p className="mt-5 text-lg text-muted-foreground">Vielleicht hat sich die Adresse geändert. Auf der Startseite finden Sie Sprechzeiten, Leistungen und Kontakt – oder rufen Sie uns an: <a className="font-semibold text-foreground underline underline-offset-4" href={PRACTICE.phoneHref}>{PRACTICE.phone}</a>.</p>
        <a href={`${BASE}/`} className="mt-8 inline-flex rounded-2xl bg-primary px-6 py-4 text-lg font-semibold text-primary-foreground">Zur Startseite</a>
      </div>
    </Layout>
  );
}
