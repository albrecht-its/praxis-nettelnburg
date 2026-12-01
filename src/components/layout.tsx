import { useEffect, useState, type ReactNode } from 'react';
import { Menu, X, Phone, MonitorSmartphone } from 'lucide-react';
import { BASE, NAV, PRACTICE, img } from '@/content/practice';
import { HOURS_SHORT } from '@/lib/hours';
import { ReceptionLink } from './reception';

export function Logo({ size = 44 }: { size?: number }) {
  return (
    <picture className="shrink-0">
      <source type="image/webp" srcSet={img('logo-160.webp')} />
      <img src={img('logo-160.png')} width={size} height={size} alt="" style={{ width: size, height: size }} />
    </picture>
  );
}

function Header({ home }: { home: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('start');
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!home) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [home]);
  const href = (id: string) => (home ? `#${id}` : `${BASE}/#${id}`);
  return (
    <header className={`sticky top-0 z-40 transition-colors duration-300 ${scrolled ? 'border-b border-border bg-background/95 backdrop-blur' : 'bg-background'}`}>
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 py-3 lg:px-8">
        <a href={href('start')} className="flex items-center gap-3" data-testid="link-home">
          <Logo />
          <span className="leading-tight">
            <span className="block font-serif text-[1.05rem] font-semibold sm:text-lg">Hausarztpraxis Nettelnburg</span>
            <span className="hidden text-sm text-muted-foreground sm:block">{PRACTICE.tagline}</span>
          </span>
        </a>
        <nav aria-label="Hauptnavigation" className="ml-auto hidden xl:block">
          <ul className="flex gap-1">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={href(n.id)} aria-current={home && active === n.id ? 'true' : undefined}
                  className={`rounded-full px-3.5 py-2 text-[0.95rem] font-medium transition-colors ${home && active === n.id ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'}`}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={PRACTICE.phoneHref} className="ml-auto hidden items-center gap-2 rounded-full border-2 border-primary px-4 py-2 font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground md:inline-flex xl:ml-2">
          <Phone className="h-4 w-4" aria-hidden /> {PRACTICE.phone}
        </a>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav"
          className="ml-auto rounded-full p-3 hover:bg-secondary md:ml-0 xl:hidden" data-testid="button-menu">
          {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          <span className="sr-only">{open ? 'Menü schließen' : 'Menü öffnen'}</span>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile Navigation" className="rise border-t border-border bg-background xl:hidden">
          <ul className="mx-auto max-w-7xl px-5 py-3">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={href(n.id)} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-lg font-medium hover:bg-secondary">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

/** Zeitspannen wie "16:00–18:30 Uhr" nie mitten im Bereich umbrechen. */
function keepTimesTogether(text: string) {
  return text.split(/(\d{2}:\d{2}–\d{2}:\d{2}(?: Uhr)?)/).map((part, i) =>
    i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part,
  );
}

function Footer() {
  return (
    <footer className="bg-primary pb-28 text-primary-foreground hyphens-none md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 xl:grid-cols-[1.1fr_1fr_1.35fr_0.65fr] lg:px-8">
        <div className="flex items-start gap-4">
          <Logo size={56} />
          <div>
            <p className="font-serif text-xl font-semibold">Hausarztpraxis Nettelnburg</p>
            <p className="opacity-90">{PRACTICE.tagline}</p>
          </div>
        </div>
        <address className="space-y-1 not-italic">
          <p className="mb-2 font-semibold">Kontakt</p>
          <p>{PRACTICE.street}, <span className="whitespace-nowrap">{PRACTICE.city}</span></p>
          <p>Tel. <a className="underline underline-offset-4" href={PRACTICE.phoneHref}>{PRACTICE.phone}</a></p>
          <p>Fax {PRACTICE.fax}</p>
          <p><a className="whitespace-nowrap underline underline-offset-4" href={`mailto:${PRACTICE.email}`}>{PRACTICE.email}</a></p>
        </address>
        <div>
          <p className="mb-2 font-semibold">Sprechzeiten</p>
          <ul className="space-y-1">{HOURS_SHORT.map((h) => <li key={h}>{keepTimesTogether(h)}</li>)}</ul>
          <p className="mt-2 opacity-90">Bitte nur mit Termin.</p>
        </div>
        <nav aria-label="Rechtliches">
          <p className="mb-2 font-semibold">Rechtliches</p>
          <ul className="space-y-2">
            <li><a href={`${BASE}/impressum`} className="underline underline-offset-4" data-testid="link-impressum">Impressum</a></li>
            <li><a href={`${BASE}/datenschutz`} className="underline underline-offset-4" data-testid="link-datenschutz">Datenschutz</a></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-primary-foreground/15">
        <p className="mx-auto max-w-7xl px-5 py-5 text-sm opacity-85 lg:px-8">Entwurf von Albrecht IT Services GmbH</p>
      </div>
    </footer>
  );
}

function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }} data-testid="mobile-bar">
      <ReceptionLink className="flex items-center justify-center gap-2 rounded-2xl bg-accent px-2 py-3.5 text-[0.95rem] font-semibold leading-tight text-accent-foreground" testId="button-mobile-reception">
        <MonitorSmartphone className="h-5 w-5" aria-hidden /> Online-Rezeption
      </ReceptionLink>
      <a href={PRACTICE.phoneHref} className="flex items-center justify-center gap-2 rounded-2xl bg-primary px-3 py-3.5 font-semibold text-primary-foreground" data-testid="link-mobile-call">
        <Phone className="h-5 w-5" aria-hidden /> Anrufen
      </a>
    </div>
  );
}

export function Layout({ children, home = false }: { children: ReactNode; home?: boolean }) {
  return (
    <>
      <a href="#inhalt" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-accent focus:px-5 focus:py-3 focus:font-semibold">Zum Inhalt springen</a>
      <Header home={home} />
      <main id="inhalt" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
      <MobileBar />
    </>
  );
}
