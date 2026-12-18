// Casting-day notice (notes 1.1.2, boundary 5: "Avoid casting charts on Amavasya (New Moon), Purnima (Full Moon), and
// Tuesdays (especially in early practice)"). Owner ruling 2026-12-18: do not block, only show a message.
//
// The lunar day (tithi) comes from the Moon's elongation from the Sun (tithi n covers 12(n-1)..12n degrees; 15 =
// Purnima, 30 = Amavasya). Longitudes use the standard low-precision series (Sun: equation of centre; Moon: the main
// periodic terms), accurate to well under a degree, so a tithi edge can be off by an hour or so.

const RAD = Math.PI / 180;
const norm = (x: number) => ((x % 360) + 360) % 360;

/** Days since J2000.0 (2000-01-01 12:00 TT, taken as UTC here). */
function daysSinceJ2000(date: Date): number {
  return date.getTime() / 86400000 - 10957.5;
}
function sunLongitude(d: number): number {
  const g = norm(357.529 + 0.98560028 * d) * RAD;
  const q = norm(280.459 + 0.98564736 * d);
  return norm(q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g));
}
function moonLongitude(d: number): number {
  const L = norm(218.316 + 13.176396 * d);
  const M = norm(134.963 + 13.064993 * d) * RAD; // Moon's mean anomaly
  const Ms = norm(357.529 + 0.98560028 * d) * RAD; // Sun's mean anomaly
  const D = norm(297.85 + 12.190749 * d) * RAD; // mean elongation
  const F = norm(93.272 + 13.22935 * d) * RAD;
  return norm(
    L +
      6.289 * Math.sin(M) +
      1.274 * Math.sin(2 * D - M) +
      0.658 * Math.sin(2 * D) +
      0.214 * Math.sin(2 * M) -
      0.186 * Math.sin(Ms) -
      0.114 * Math.sin(2 * F) +
      0.059 * Math.sin(2 * D - 2 * M) +
      0.057 * Math.sin(2 * D - Ms - M) +
      0.053 * Math.sin(2 * D + M) +
      0.046 * Math.sin(2 * D - Ms) -
      0.041 * Math.sin(Ms - M) -
      0.035 * Math.sin(D) -
      0.031 * Math.sin(M + Ms)
  );
}
/** Lunar day 1-30 at an instant (1-15 waxing, Shukla Paksha; 16-30 waning, Krishna Paksha). */
export function tithi(date: Date): number {
  const d = daysSinceJ2000(date);
  const elong = norm(moonLongitude(d) - sunLongitude(d));
  return Math.floor(elong / 12) + 1;
}

export interface CastingDayNotice {
  weekday: string;
  tithi: number;
  messages: string[];
}
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export function castingDayNotice(date: Date): CastingDayNotice {
  const t = tithi(date);
  const weekday = WEEKDAYS[date.getDay()];
  const messages: string[] = [];
  if (t === 30) messages.push("It is Amavasya (new moon) now. The notes advise against casting on Amavasya: extreme lunar tides agitate mental focus.");
  if (t === 15) messages.push("It is Purnima (full moon) now. The notes advise against casting on Purnima: extreme lunar tides agitate mental focus.");
  if (weekday === "Tuesday") messages.push("Today is Tuesday. The notes advise avoiding casting on Tuesdays, especially in early practice.");
  return { weekday, tithi: t, messages };
}
