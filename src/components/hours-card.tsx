import { Clock, CalendarCheck } from 'lucide-react';
import { HOURS, usePracticeStatus } from '@/lib/hours';

export function HoursCard({ className = '', id = 'hours' }: { className?: string; id?: string }) {
  const status = usePracticeStatus();
  return (
    <section aria-labelledby={`${id}-title`} className={`rounded-3xl border border-card-border bg-card p-6 shadow-[0_20px_50px_-25px_hsl(54_46%_22%/0.35)] sm:p-8 ${className}`} data-testid="card-hours">
      <div className="flex items-center gap-3">
        <Clock className="h-6 w-6 text-primary" aria-hidden />
        <h2 id={`${id}-title`} className="text-2xl font-semibold">Sprechzeiten</h2>
      </div>
      <div role="status" aria-live="polite" className="mt-4 min-h-[3.25rem]">
        {status ? (
          <p className={`inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full px-4 py-2 font-semibold ${status.open ? 'bg-[hsl(140_40%_90%)] text-[hsl(140_45%_20%)]' : 'bg-muted text-foreground'}`}>
            <span className={`h-2.5 w-2.5 rounded-full ${status.open ? 'pulse-dot bg-[hsl(140_50%_32%)]' : 'bg-[hsl(28_60%_44%)]'}`} aria-hidden />
            {status.open ? 'Heute geöffnet' : 'Jetzt geschlossen'}
            {status.text && <span className="font-normal">· {status.text}</span>}
          </p>
        ) : <span className="block h-10 w-64 max-w-full animate-pulse rounded-full bg-muted" />}
      </div>
      <table className="mt-5 w-full text-left">
        <caption className="sr-only">Reguläre Sprechzeiten</caption>
        <tbody>
          {HOURS.map((d, i) => {
            const today = status?.dayIndex === i;
            return (
              <tr key={d.day} className={`border-t border-border ${today ? 'bg-accent/35' : ''}`} aria-current={today ? 'date' : undefined}>
                <th scope="row" className="py-2.5 pl-2 pr-3 align-top font-semibold">
                  {d.day}{today && <span className="ml-2 text-sm font-normal text-muted-foreground">(heute)</span>}
                </th>
                <td className="py-2.5 pr-2 text-right tabular-nums">
                  {d.slots.length ? d.slots.map(([a, b]) => <span key={a} className="block">{a}–{b} Uhr</span>) : <span className="text-muted-foreground">geschlossen</span>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-4 text-sm text-muted-foreground">Reguläre Sprechzeiten nach Ortszeit Hamburg. Feiertage, Urlaub und Sonderschließungen sind nicht berücksichtigt.</p>
      <p className="mt-4 flex items-start gap-2 rounded-2xl bg-primary px-4 py-3 font-semibold text-primary-foreground">
        <CalendarCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden /> Bitte nur mit Termin in die Praxis kommen.
      </p>
    </section>
  );
}
