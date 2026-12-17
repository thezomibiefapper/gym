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
  if (min >= today.open && min < today.close) {
    return { open: true, label: 'Open now', detail: `closes ${fmt(today.close)}` };
  }
  if (min < today.open) {
    return { open: false, label: 'Closed now', detail: `opens today at ${fmt(today.open)}` };
  }
  const next = HOURS.find((h) => h.d === (day + 1) % 7)!;
  return { open: false, label: 'Closed now', detail: `opens tomorrow at ${fmt(next.open)}` };
}
