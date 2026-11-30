import { useEffect } from 'react';
import { ROUTE_META } from './meta';

/** Setzt Titel/Description bei Client-Navigation. Beim ersten Laden stehen sie
 *  schon im vorgerenderten HTML. */
export function useSeo(route: string) {
  useEffect(() => {
    const m = ROUTE_META[route] ?? ROUTE_META['/404'];
    document.title = m.title;
    document.head.querySelector('meta[name="description"]')?.setAttribute('content', m.description);
  }, [route]);
}

/** Sanftes Einblenden beim Scrollen. Ohne JS bleibt alles sichtbar
 *  (die Ausblendung greift nur unter html.js, siehe index.css). */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}
