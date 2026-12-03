/**
 * Date presentation for the admin: dd/mm/aaaa, 24 h clock and lowercase
 * Spanish names ("martes 13 de octubre de 2026, 17:15").
 */
export const ARGENTINA_TIME_ZONE = "America/Argentina/Buenos_Aires";

export interface DateFormatOptions {
  /** IANA time zone; defaults to the runtime zone when omitted. */
  readonly timeZone?: string;
}

function toDate(value: string | Date): Date | null {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function partsOf(date: Date, options: Intl.DateTimeFormatOptions): Record<string, string> {
  return Object.fromEntries(
    new Intl.DateTimeFormat("es-AR", options)
      .formatToParts(date)
      .map((part) => [part.type, part.value]),
  );
}

/** "13/10/2026" */
export function formatDate(value: string | Date, { timeZone }: DateFormatOptions = {}): string {
  const date = toDate(value);
  if (!date) return String(value);
  const { day, month, year } = partsOf(date, { day: "2-digit", month: "2-digit", year: "numeric", timeZone });
  return `${day}/${month}/${year}`;
}

/** "17:15" */
export function formatTime(value: string | Date, { timeZone }: DateFormatOptions = {}): string {
  const date = toDate(value);
  if (!date) return String(value);
  const { hour, minute } = partsOf(date, { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone });
  return `${hour}:${minute}`;
}

/** "13/10/2026 17:15" */
export function formatDateTime(value: string | Date, options: DateFormatOptions = {}): string {
  const date = toDate(value);
  if (!date) return String(value);
  return `${formatDate(date, options)} ${formatTime(date, options)}`;
}

/** "martes 13 de octubre de 2026, 17:15" */
export function formatLongDateTime(value: string | Date, options: DateFormatOptions = {}): string {
  const date = toDate(value);
  if (!date) return String(value);
  const { weekday, day, month, year } = partsOf(date, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: options.timeZone,
  });
  return `${weekday.toLowerCase()} ${day} de ${month.toLowerCase()} de ${year}, ${formatTime(date, options)}`;
}
