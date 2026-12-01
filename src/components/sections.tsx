import { type ReactNode } from 'react';
import { Phone, MonitorSmartphone, CalendarDays, FileText, ClipboardList, MapPin, Bus, ExternalLink, Mail, Printer, Bike, Car, Newspaper } from 'lucide-react';
import { DOCTORS, HERO, PRACTICE, img } from '@/content/practice';
import { FOCUS, SERVICE_GROUPS, SUSTAINABILITY, type Item } from '@/content/services';
import { HoursCard } from './hours-card';
import { Gallery } from './gallery';
import { Picture } from './picture';
import { ReceptionLink } from './reception';

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[hsl(48_40%_26%)]"><span className="h-2 w-2 rounded-full bg-accent ring-2 ring-primary/30" aria-hidden />{children}</p>;
}

function Section({ id, title, eyebrow, intro, children, tone = '' }: { id: string; title: string; eyebrow: string; intro?: ReactNode; children: ReactNode; tone?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-24 py-20 md:py-28 ${tone}`}>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="reveal max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id={`${id}-title`} className="text-4xl font-semibold leading-tight md:text-5xl">{title}</h2>
          {intro && <div className="mt-5 text-lg text-muted-foreground">{intro}</div>}
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

function IconCard({ item, i, id }: { item: Item; i: number; id: string }) {
  const Icon = item.icon;
  return (
    <li className="reveal flex gap-4 rounded-3xl border border-card-border bg-card p-6" style={{ transitionDelay: `${(i % 4) * 70}ms` }} data-testid={`card-${id}-${i}`}>
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent/70 text-primary"><Icon className="h-6 w-6" aria-hidden /></span>
      <div className="min-w-0">
        <h4 className="font-sans text-lg font-semibold leading-snug">{item.title}</h4>
        <p className="mt-1 text-muted-foreground">{item.text}</p>
      </div>
    </li>
  );
}

export function Hero() {
  return (
    <section id="start" aria-labelledby="hero-title" className="relative scroll-mt-24 overflow-hidden">
      <img src={img('logo-560.webp')} alt="" aria-hidden width={560} height={560} loading="lazy" className="petal-spin pointer-events-none absolute -right-40 -top-40 hidden w-[34rem] opacity-[0.12] lg:block" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pb-16 pt-8 lg:grid-cols-12 lg:px-8 lg:pb-24 lg:pt-14">
        <div className="lg:col-span-7">
          <div className="rise relative overflow-hidden rounded-[2rem] bg-muted">
            <Picture photo={HERO} eager sizes="(min-width: 1280px) 46rem, (min-width: 1024px) 58vw, 100vw" className="aspect-[3/2] w-full object-cover sm:aspect-[2/1]" />
          </div>
          <figure className="rise relative -mt-8 ml-4 mr-4 rounded-3xl bg-primary p-6 sm:-mt-14 sm:p-7 text-primary-foreground shadow-xl sm:ml-10 sm:mr-auto sm:max-w-xl md:p-9" style={{ animationDelay: '150ms' }}>
            <span className="absolute -top-5 left-6 font-serif text-6xl sm:left-7 sm:text-7xl leading-none text-accent" aria-hidden>“</span>
            <blockquote>
              <p className="font-serif text-xl leading-snug sm:text-2xl xl:text-[1.6rem]" data-testid="text-quote">{PRACTICE.quote}</p>
            </blockquote>
            <figcaption className="mt-4 text-primary-foreground/90">– Unser Leitbild</figcaption>
          </figure>
        </div>
        <div className="lg:col-span-5 lg:pt-4">
          <div className="rise" style={{ animationDelay: '80ms' }}>
            <Eyebrow>Hamburg-Nettelnburg · Ameisweg 6</Eyebrow>
            <h1 id="hero-title" className="text-4xl font-semibold leading-[1.1] md:text-5xl xl:text-[3.25rem]">Hausarztpraxis Nettelnburg</h1>
            <p className="mt-5 text-lg text-muted-foreground">Fachärzte für Allgemeinmedizin – Ihre Hausarztpraxis in der Nachbarschaft. Schön, dass Sie da sind.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ReceptionLink className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-accent px-6 py-4 sm:flex-auto text-lg font-semibold text-accent-foreground ring-1 ring-primary/20 transition-transform hover:-translate-y-0.5" testId="button-hero-reception">
                <MonitorSmartphone className="h-5 w-5" aria-hidden /> Online-Rezeption
              </ReceptionLink>
              <a href={PRACTICE.phoneHref} className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-primary px-6 py-4 text-lg font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 sm:flex-auto" data-testid="link-hero-call">
                <Phone className="h-5 w-5" aria-hidden /> Anrufen: {PRACTICE.phone}
              </a>
            </div>
          </div>
          <HoursCard className="rise mt-8" id="hero-hours" />
        </div>
      </div>
    </section>
  );
}

export function ReceptionInfo() {
  const steps = [
    { icon: CalendarDays, t: 'Termine', d: 'Vereinbaren Sie Ihren Termin – bitte kommen Sie nur mit Termin in die Praxis.' },
    { icon: FileText, t: 'Rezepte', d: 'Rezepte bequem anfragen, ohne Wartezeit am Telefon.' },
    { icon: ClipboardList, t: 'AU-Bescheinigungen', d: 'Arbeitsunfähigkeitsbescheinigungen anfragen.' },
  ];
  return (
    <section aria-labelledby="rezeption-title" className="bg-accent/60 py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 md:grid-cols-12 lg:px-8">
        <div className="reveal md:col-span-5">
          <h2 id="rezeption-title" className="text-3xl font-semibold md:text-4xl">Bitte nur mit Termin in die Praxis</h2>
          <p className="mt-4 text-lg">Termine, Rezepte und AU-Bescheinigungen laufen über unsere Online-Rezeption. So bleibt das Telefon frei für alle, die dringend Hilfe brauchen.</p>
          <ReceptionLink className="mt-6 inline-flex items-center gap-2.5 rounded-2xl bg-primary px-6 py-4 text-lg font-semibold text-primary-foreground" testId="button-section-reception">
            <MonitorSmartphone className="h-5 w-5" aria-hidden /> Zur Online-Rezeption
          </ReceptionLink>
        </div>
        <ul className="grid grid-cols-1 gap-4 md:col-span-7">
          {steps.map((s, i) => (
            <li key={s.t} className="reveal flex items-start gap-4 rounded-3xl bg-background/90 p-6" style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><s.icon className="h-6 w-6" aria-hidden /></span>
              <div className="min-w-0"><h3 className="font-sans text-xl font-semibold">{s.t}</h3><p className="text-muted-foreground">{s.d}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Team() {
  return (
    <Section id="praxis" eyebrow="Praxis & Team" title="Menschen, die Sie kennen" intro={<p>Unser Team aus Ärztinnen und Ärzten, Medizinischen Fachangestellten und Auszubildenden ist für Sie da.</p>}>
      <h3 className="sr-only">Ärztinnen und Ärzte</h3>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {DOCTORS.map((d, i) => (
          <li key={d.name} className="reveal rounded-3xl border border-card-border bg-card p-7" style={{ transitionDelay: `${i * 90}ms` }} data-testid={`card-doctor-${i}`}>
            <span className="grid h-16 w-16 place-items-center rounded-full bg-primary font-serif text-xl font-semibold text-accent" aria-hidden>{d.initials}</span>
            <p className="mt-5 font-serif text-2xl font-semibold">{d.name}</p>
            <p className="text-muted-foreground">{d.role}</p>
            {d.note && <p className="mt-3 inline-block rounded-full bg-secondary px-3 py-1 text-sm font-medium">{d.note}</p>}
          </li>
        ))}
      </ul>
      <p className="reveal mt-4 rounded-3xl bg-secondary p-6 text-lg">Unterstützt von unserem Team aus <strong>Medizinischen Fachangestellten (MFA) und Auszubildenden</strong>.</p>
      <h3 className="mt-20 text-3xl font-semibold">Schwerpunkte</h3>
      <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {FOCUS.map((f, i) => <IconCard key={f.title} item={f} i={i} id="focus" />)}
      </ul>
      <h3 className="mt-20 text-3xl font-semibold">Praxis-Einblicke</h3>
      <p className="mb-8 mt-2 text-muted-foreground">Ein Blick in unsere Räume und unseren Alltag. Zum Vergrößern ein Bild auswählen.</p>
      <Gallery />
    </Section>
  );
}

export function Services() {
  return (
    <Section id="leistungen" eyebrow="Leistungen" title="Was wir für Sie tun" tone="bg-secondary/50" intro={<p>Von der Vorsorge bis zum Hausbesuch – das Spektrum unserer Hausarztpraxis.</p>}>
      <div className="space-y-14">
        {SERVICE_GROUPS.map((g, gi) => (
          <div key={g.title}>
            <h3 className="reveal text-2xl font-semibold">{g.title}</h3>
            <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {g.items.map((it, i) => <IconCard key={it.title} item={it} i={i} id={`service-${gi}`} />)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Sustainability() {
  return (
    <Section id="nachhaltigkeit" eyebrow="Nachhaltigkeit" title="Gesund für Sie. Gut für morgen." intro={<p>Unser Ziel: den CO₂-Fußabdruck der Praxis zu senken. Vieles, was gesund ist – Gehen, Radfahren, eine pflanzenbetonte Ernährung –, nützt oft auch dem Klima.</p>}>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {SUSTAINABILITY.map((s, i) => (
          <li key={s.title} className={`reveal rounded-3xl p-6 ${i === 0 ? 'bg-primary text-primary-foreground md:col-span-2' : 'border border-card-border bg-card'}`} style={{ transitionDelay: `${(i % 4) * 70}ms` }} data-testid={`card-sustain-${i}`}>
            <s.icon className={`h-7 w-7 ${i === 0 ? 'text-accent' : 'text-[hsl(140_35%_30%)]'}`} aria-hidden />
            <h3 className="mt-4 font-sans text-lg font-semibold">{s.title}</h3>
            <p className={i === 0 ? 'mt-1 text-primary-foreground/90' : 'mt-1 text-muted-foreground'}>{s.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-2xl border-2 border-primary px-5 py-3 font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
      {children} <ExternalLink className="h-4 w-4" aria-hidden /><span className="sr-only">(öffnet externe Seite in neuem Fenster)</span>
    </a>
  );
}

export function News() {
  const drafts = ['Grippeschutzimpfung', 'Hinweise zu Praxisschließungen', 'Neues aus dem Team'];
  return (
    <Section id="aktuelles" eyebrow="Aktuelles" title="Neues aus der Praxis" tone="bg-secondary/50" intro={<p>Hier informiert die Praxis über Impfaktionen, Urlaubszeiten und Neuigkeiten.</p>}>
      <p className="mb-6 inline-block rounded-full border-2 border-dashed border-primary/40 px-4 py-1.5 font-semibold">Entwurfsbeispiele – noch keine echten Meldungen</p>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {drafts.map((d, i) => (
          <li key={d} className="reveal rounded-3xl border border-dashed border-input bg-card p-6" style={{ transitionDelay: `${i * 80}ms` }} data-testid={`card-news-${i}`}>
            <Newspaper className="h-6 w-6 text-primary" aria-hidden />
            <p className="mt-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Platzhalter</p>
            <h3 className="mt-1 font-sans text-xl font-semibold">{d}</h3>
            <p className="mt-2 text-muted-foreground">Inhalt und Datum werden von der Praxis ergänzt.</p>
          </li>
        ))}
      </ul>
      <div className="reveal mt-8 flex flex-col gap-4 rounded-3xl bg-card p-6 md:flex-row md:items-center md:gap-6">
        <Mail className="h-7 w-7 shrink-0 text-primary" aria-hidden />
        <p className="flex-1"><strong>Praxis-Newsletter:</strong> Neuigkeiten aus der Praxis gibt es auch als Newsletter.</p>
        <ExtLink href={PRACTICE.newsletter}>Zum Newsletter</ExtLink>
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="kontakt" eyebrow="Kontakt & Anfahrt" title="So finden Sie zu uns">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="reveal space-y-6 lg:col-span-5">
          <address className="rounded-3xl border border-card-border bg-card p-7 text-lg not-italic">
            <p className="font-serif text-2xl font-semibold">Hausarztpraxis Nettelnburg</p>
            <p className="mt-2 flex gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden /><span>{PRACTICE.street}<br />{PRACTICE.city}</span></p>
            <ul className="mt-5 space-y-3">
              <li><a href={PRACTICE.phoneHref} className="flex items-center gap-3 font-semibold underline-offset-4 hover:underline" data-testid="link-contact-phone"><Phone className="h-5 w-5 text-primary" aria-hidden />Tel. {PRACTICE.phone}</a></li>
              <li className="flex items-center gap-3"><Printer className="h-5 w-5 text-primary" aria-hidden />Fax {PRACTICE.fax}</li>
              <li><a href={`mailto:${PRACTICE.email}`} className="flex items-center gap-3 underline underline-offset-4" data-testid="link-contact-email"><Mail className="h-5 w-5 text-primary" aria-hidden />{PRACTICE.email}</a></li>
            </ul>
          </address>
          <HoursCard id="contact-hours" />
        </div>
        <div className="reveal space-y-6 lg:col-span-7">
          <div className="relative flex min-h-[20rem] flex-col items-center justify-center overflow-hidden rounded-3xl bg-primary p-8 text-center text-primary-foreground">
            <div aria-hidden className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: 'linear-gradient(hsl(52 96% 54%) 1px, transparent 1px), linear-gradient(90deg, hsl(52 96% 54%) 1px, transparent 1px)', backgroundSize: '44px 44px' }} />
            <MapPin className="relative h-12 w-12 text-accent" aria-hidden />
            <p className="relative mt-4 font-serif text-2xl">Ameisweg 6, 21035 Hamburg</p>
            <p className="relative mt-2 max-w-md text-primary-foreground/90">Zum Schutz Ihrer Daten ist hier keine Karte eingebettet. Erst nach Ihrem Klick wird Google Maps in einem neuen Fenster geöffnet.</p>
            <a href={PRACTICE.maps} target="_blank" rel="noopener noreferrer" className="relative mt-6 inline-flex items-center gap-2 rounded-2xl bg-accent px-6 py-3.5 font-semibold text-accent-foreground" data-testid="link-maps">
              In Google Maps öffnen <ExternalLink className="h-4 w-4" aria-hidden /><span className="sr-only">(externe Seite, neues Fenster)</span>
            </a>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-card-border bg-card p-6">
              <Bus className="h-7 w-7 text-primary" aria-hidden />
              <h3 className="mt-3 font-sans text-xl font-semibold">Mit dem Bus</h3>
              <p className="mt-1 text-muted-foreground">Buslinie 335 (HVV) hält in der Nähe der Praxis.</p>
              <div className="mt-4"><ExtLink href={PRACTICE.hvv}>Verbindung bei HVV</ExtLink></div>
            </div>
            <div className="rounded-3xl border border-card-border bg-card p-6">
              <Bike className="h-7 w-7 text-[hsl(140_35%_30%)]" aria-hidden />
              <h3 className="mt-3 font-sans text-xl font-semibold">Zu Fuß oder mit dem Rad</h3>
              <p className="mt-1 text-muted-foreground">Unsere Empfehlung – gut für Sie und die Umwelt.</p>
              <p className="mt-4 flex gap-2 text-muted-foreground"><Car className="mt-1 h-5 w-5 shrink-0" aria-hidden />Vor der Praxis gibt es nur wenige Parkplätze. Bitte kommen Sie möglichst zu Fuß, mit dem Rad oder mit dem Bus.</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
