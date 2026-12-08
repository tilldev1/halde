import type { Locale } from "@/i18n/routing";
import type { Weekday } from "@/content/types";

export function formatPrice(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "de" ? "de-DE" : "en-US", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}

// 2024-01-01 was a Monday. Used only to get localized day names.
const weekdayDates: Record<Weekday, string> = {
  mon: "2024-01-01",
  tue: "2024-01-02",
  wed: "2024-01-03",
  thu: "2024-01-04",
  fri: "2024-01-05",
  sat: "2024-01-06",
  sun: "2024-01-07",
};

export const weekdays: Weekday[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

export function formatWeekday(day: Weekday, locale: Locale, style: "long" | "short" = "long"): string {
  return new Intl.DateTimeFormat(locale, { weekday: style, timeZone: "UTC" }).format(
    new Date(`${weekdayDates[day]}T12:00:00Z`),
  );
}

export function formatTime(time: string, locale: Locale): string {
  const [hours, minutes] = time.split(":").map(Number);
  if (locale === "de") return `${hours}:${String(minutes).padStart(2, "0")} Uhr`;
  const suffix = hours >= 12 ? "pm" : "am";
  const h = hours % 12 === 0 ? 12 : hours % 12;
  return minutes === 0 ? `${h} ${suffix}` : `${h}:${String(minutes).padStart(2, "0")} ${suffix}`;
}
