import { HOURS, fmt } from '../data/gymData';

export type IstNow = { day: number; min: number };

/** Current day-of-week (0 = Sunday) and minutes since midnight in Asia/Kolkata. */
export function istNow(): IstNow {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
      .formatToParts(new Date())
      .map((x) => [x.type, x.value]),
  );
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday);
  return { day, min: (Number(parts.hour) % 24) * 60 + Number(parts.minute) };
}

export function statusText(day: number, min: number) {
  const today = HOURS.find((h) => h.d === day)!;
  const live = today.slots.find(([o, c]) => min >= o && min < c);
  if (live) return { open: true, label: 'Open now', detail: `closes ${fmt(live[1])}` };
  const later = today.slots.find(([o]) => min < o);
  if (later) return { open: false, label: 'Closed now', detail: `opens today at ${fmt(later[0])}` };
  for (let i = 1; i <= 7; i++) {
    const nd = HOURS.find((h) => h.d === (day + i) % 7)!;
    if (nd.slots.length) {
      const when = i === 1 ? 'tomorrow' : nd.day;
      return { open: false, label: 'Closed now', detail: `opens ${when} at ${fmt(nd.slots[0][0])}` };
    }
  }
  return { open: false, label: 'Closed now', detail: 'see hours' };
}
