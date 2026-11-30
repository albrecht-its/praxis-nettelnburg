import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogClose } from '@/components/ui/dialog';
import { PHOTOS } from '@/content/practice';
import { Picture } from './picture';

/** Galerie mit Lightbox: Pfeiltasten blättern, Esc schließt, Fokus bleibt im Dialog. */
export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const n = PHOTOS.length;
  const go = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + n) % n)), [n]);
  useEffect(() => {
    if (index === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [index, go]);
  const cur = index !== null ? PHOTOS[index] : null;
  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-4 md:columns-3 [&>li]:mb-3 sm:[&>li]:mb-4">
        {PHOTOS.map((p, i) => (
          <li key={p.name} className="reveal break-inside-avoid" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
            <button type="button" onClick={() => setIndex(i)} className="group block w-full overflow-hidden rounded-2xl bg-muted" aria-label={`Bild vergrößern: ${p.alt}`} data-testid={`button-photo-${i}`}>
              <Picture photo={p} sizes="(min-width: 768px) 30vw, 48vw" className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </button>
          </li>
        ))}
      </ul>
      <Dialog open={index !== null} onOpenChange={(o) => !o && setIndex(null)}>
        <DialogContent className="max-w-5xl rounded-3xl bg-[hsl(50_30%_10%)] p-3 text-[hsl(48_60%_96%)] sm:p-5" data-testid="dialog-lightbox">
          {cur && (
            <>
              <DialogTitle className="sr-only">Praxis-Einblick {index! + 1} von {n}</DialogTitle>
              <Picture photo={cur} sizes="(min-width: 1024px) 64rem, 100vw" eager className="mx-auto max-h-[72dvh] w-auto rounded-xl object-contain" />
              <div className="mt-3 flex items-center gap-3">
                <button type="button" onClick={() => go(-1)} className="rounded-full bg-white/10 p-3 hover:bg-white/20" aria-label="Vorheriges Bild"><ChevronLeft className="h-6 w-6" aria-hidden /></button>
                <DialogDescription className="flex-1 text-center text-[0.95rem] text-[hsl(48_40%_88%)]">{cur.alt} <span className="whitespace-nowrap">({index! + 1}/{n})</span></DialogDescription>
                <button type="button" onClick={() => go(1)} className="rounded-full bg-white/10 p-3 hover:bg-white/20" aria-label="Nächstes Bild"><ChevronRight className="h-6 w-6" aria-hidden /></button>
                <DialogClose className="rounded-full bg-accent p-3 text-accent-foreground" aria-label="Schließen"><X className="h-6 w-6" aria-hidden /></DialogClose>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
