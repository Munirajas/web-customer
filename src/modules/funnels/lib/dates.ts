/** Calendar date as YYYY-MM-DD in the user's local timezone. */
export type VisitDate = string;

export function startOfDay(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addDays(date: Date, days: number) {
  const next = startOfDay(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function formatVisitDate(date: Date): VisitDate {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseVisitDate(value: VisitDate) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function addVisitDays(value: VisitDate, days: number): VisitDate {
  return formatVisitDate(addDays(parseVisitDate(value), days));
}

export function toVisitDate(value: Date | VisitDate): VisitDate {
  return typeof value === 'string' ? value : formatVisitDate(startOfDay(value));
}

export function formatTime(value: string, tz?: string | undefined) {
  const dt = new Date(value);
  return `${dt.toLocaleTimeString('en-US', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: true })}`;
}
