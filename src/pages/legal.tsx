import { type ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Layout } from '@/components/layout';
import { BASE } from '@/content/practice';
import { useSeo } from '@/lib/seo';

function LegalShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
        <a href={`${BASE}/`} className="inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline"><ArrowLeft className="h-5 w-5" aria-hidden />Zur Startseite</a>
        <h1 className="mt-6 text-4xl font-semibold md:text-5xl">{title}</h1>
        <div className="mt-10 space-y-8 text-lg [&_h2]:mb-2 [&_h2]:font-sans [&_h2]:text-xl [&_h2]:font-semibold">{children}</div>
      </div>
    </Layout>
  );
}

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a className="underline underline-offset-4" href={href} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> (externe Seite, neues Fenster)</span></a>
);

export function Impressum() {
  useSeo('/impressum');
  return (
    <LegalShell title="Impressum">
      <section><h2>Verantwortlich</h2>
        <p>Dr. med. Frank Stüven<br />Dr. med. Anne-Marie Stüven<br />Andrea Lutter (angestellte Ärztin)</p>
        <p className="mt-2">Ameisweg 6<br />21035 Hamburg</p>
        <p className="mt-2">Tel. <a className="underline underline-offset-4" href="tel:+49407355566">040 / 735 55 66</a><br />Fax 040 / 735 98 775<br /><a className="underline underline-offset-4" href="mailto:info@praxis-nettelnburg.de">info@praxis-nettelnburg.de</a></p>
      </section>
      <section><h2>Berufsbezeichnung</h2><p>Facharzt/Fachärztin für Allgemeinmedizin (verliehen in der Bundesrepublik Deutschland)</p></section>
      <section><h2>Zuständige Kammer</h2><p>Ärztekammer Hamburg<br />Weidestraße 122 b<br />22083 Hamburg<br /><Ext href="https://www.aerztekammer-hamburg.org">www.aerztekammer-hamburg.org</Ext></p></section>
      <section><h2>Zuständige Kassenärztliche Vereinigung</h2><p>Kassenärztliche Vereinigung Hamburg<br />Humboldtstraße 56<br />22083 Hamburg<br /><Ext href="https://www.kvhh.de">www.kvhh.de</Ext></p></section>
      <section><h2>Berufsrecht</h2><p>Berufsordnung der Ärztekammer Hamburg<br />Hamburgisches Kammergesetz für die Heilberufe (HmbKGH)</p></section>
    </LegalShell>
  );
}

export function Datenschutz() {
  useSeo('/datenschutz');
  return (
    <LegalShell title="Datenschutz">
      <p className="rounded-3xl border-2 border-dashed border-primary/40 bg-card p-7" data-testid="text-privacy-placeholder">
        Die Datenschutzerklärung <strong>wird von der Praxis ergänzt</strong>.
      </p>
      <p className="text-muted-foreground">Hinweis zu diesem Entwurf: Die Seite setzt keine Cookies und lädt keine externen Schriften, Karten oder Tracking-Dienste. Externe Angebote (Google Maps, HVV, Newsletter) werden erst geöffnet, wenn Sie den jeweiligen Link selbst anklicken.</p>
    </LegalShell>
  );
}
