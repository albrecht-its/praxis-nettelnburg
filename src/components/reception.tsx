import { createContext, useContext, useState, type ReactNode } from 'react';
import { Phone, Info, X } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogClose } from '@/components/ui/dialog';
import { PRACTICE } from '@/content/practice';
import { ONLINE_REZEPTION_URL } from '@/config';

const Ctx = createContext<() => void>(() => {});

/** Stellt den Hinweisdialog bereit, solange ONLINE_REZEPTION_URL leer ist. */
export function ReceptionProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <Ctx.Provider value={() => setOpen(true)}>
      {children}
      {!ONLINE_REZEPTION_URL && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="max-w-lg rounded-3xl border-2 border-primary/15 bg-card p-0" data-testid="dialog-reception">
            <div className="flex items-center gap-3 rounded-t-3xl bg-accent/80 px-7 py-5">
              <Info className="h-6 w-6 text-primary" aria-hidden />
              <DialogTitle className="text-2xl font-semibold text-foreground">Online-Rezeption</DialogTitle>
              <DialogClose className="ml-auto rounded-full p-2 hover:bg-primary/10" aria-label="Dialog schließen">
                <X className="h-5 w-5" aria-hidden />
              </DialogClose>
            </div>
            <div className="space-y-4 px-7 pb-7 pt-4">
              <DialogDescription className="leading-relaxed text-foreground">
                Über die Online-Rezeption können Sie Termine vereinbaren sowie Rezepte und AU-Bescheinigungen anfragen.
              </DialogDescription>
              <p className="rounded-xl bg-muted p-4 text-muted-foreground">
                <strong className="text-foreground">Hinweis zum Entwurf:</strong> Der Link zur Online-Rezeption wird nach Rücksprache mit der Praxis eingetragen. Hier werden keine Daten gesendet.
              </p>
              <p>Bitte rufen Sie uns in der Zwischenzeit während der Sprechzeiten an:</p>
              <a href={PRACTICE.phoneHref} className="flex items-center justify-center gap-3 rounded-2xl bg-primary px-6 py-4 text-lg font-semibold text-primary-foreground transition-opacity hover:opacity-90">
                <Phone className="h-5 w-5" aria-hidden /> {PRACTICE.phone}
              </a>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </Ctx.Provider>
  );
}

/** „Online-Rezeption“-Schaltfläche: Link, wenn konfiguriert, sonst Hinweisdialog. */
export function ReceptionLink({ className, children, testId }: { className: string; children: ReactNode; testId?: string }) {
  const open = useContext(Ctx);
  if (ONLINE_REZEPTION_URL) {
    return (
      <a href={ONLINE_REZEPTION_URL} target="_blank" rel="noopener noreferrer" className={className} data-testid={testId}>
        {children}<span className="sr-only"> (öffnet in neuem Fenster)</span>
      </a>
    );
  }
  return <button type="button" onClick={open} aria-haspopup="dialog" className={className} data-testid={testId}>{children}</button>;
}
