/** Plain-language timing: "about 2 months and 10 days", and an approximate calendar window from a start date. */
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function part(n: number, unit: string): string | null {
  return n > 0 ? `${n} ${unit}${n === 1 ? "" : "s"}` : null;
}

export function plainTiming(t: { years: number; months: number; days: number }): string {
  const parts = [part(t.years, "year"), part(t.months, "month"), part(t.days, "day")].filter((p): p is string => p !== null);
  if (parts.length === 0) return "right away (within the day)";
  if (parts.length === 1) return `about ${parts[0]}`;
  return `about ${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
}

/** Start date + the timing, as "around 12 March 2027". Fixed English format regardless of browser locale. */
export function approxDate(t: { years: number; months: number; days: number }, from: Date = new Date()): string {
  const d = new Date(from.getTime());
  d.setDate(1);
  d.setFullYear(d.getFullYear() + t.years);
  d.setMonth(d.getMonth() + t.months);
  const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  d.setDate(Math.min(from.getDate(), lastDay));
  d.setDate(d.getDate() + t.days);
  return `around ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}
