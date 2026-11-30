import { useEffect, useState } from 'react';

export type Slot = [string, string];
// index 0 = Montag
export const HOURS: { day: string; short: string; en: string; slots: Slot[] }[] = [
  { day: 'Montag', short: 'Mo', en: 'Monday', slots: [['08:00', '12:00'], ['16:00', '18:30']] },
  { day: 'Dienstag', short: 'Di', en: 'Tuesday', slots: [['08:00', '12:00'], ['16:00', '18:30']] },
  { day: 'Mittwoch', short: 'Mi', en: 'Wednesday', slots: [['08:00', '12:00']] },
  { day: 'Donnerstag', short: 'Do', en: 'Thursday', slots: [['08:00', '12:00'], ['16:00', '18:30']] },
  { day: 'Freitag', short: 'Fr', en: 'Friday', slots: [['08:00', '12:00'], ['13:30', '15:30']] },
  { day: 'Samstag', short: 'Sa', en: 'Saturday', slots: [] },
  { day: 'Sonntag', short: 'So', en: 'Sunday', slots: [] },
];

/** Kurzform für den Footer. */
export const HOURS_SHORT = [
  'Mo, Di, Do: 08:00–12:00 und 16:00–18:30 Uhr',
  'Mi: 08:00–12:00 Uhr',
  'Fr: 08:00–12:00 und 13:30–15:30 Uhr',
];

const toMin = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function berlinNow(d = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Berlin', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return { dayIndex: WD.indexOf(get('weekday')), minutes: (Number(get('hour')) % 24) * 60 + Number(get('minute')) };
}

export type Status = { open: boolean; dayIndex: number; text: string };

export function computeStatus(d = new Date()): Status {
  const { dayIndex, minutes } = berlinNow(d);
  const today = HOURS[dayIndex];
  for (const [a, b] of today.slots) {
    if (minutes >= toMin(a) && minutes < toMin(b)) return { open: true, dayIndex, text: `bis ${b} Uhr` };
  }
  const later = today.slots.find(([a]) => toMin(a) > minutes);
  if (later) return { open: false, dayIndex, text: `heute wieder ab ${later[0]} Uhr` };
  for (let i = 1; i <= 7; i++) {
    const idx = (dayIndex + i) % 7;
    const s = HOURS[idx].slots[0];
    if (s) return { open: false, dayIndex, text: `wieder ${i === 1 ? 'morgen' : `am ${HOURS[idx].day}`} ab ${s[0]} Uhr` };
  }
  return { open: false, dayIndex, text: '' };
}

export function usePracticeStatus() {
  const [status, setStatus] = useState<Status | null>(null);
  useEffect(() => {
    const tick = () => setStatus(computeStatus());
    tick();
    const id = window.setInterval(tick, 30_000);
    const vis = () => document.visibilityState === 'visible' && tick();
    document.addEventListener('visibilitychange', vis);
    return () => { window.clearInterval(id); document.removeEventListener('visibilitychange', vis); };
  }, []);
  return status;
}
