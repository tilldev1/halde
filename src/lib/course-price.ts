import type { Course } from "@/content/courses";
import type { Price } from "@/content/prices";
import { priceAmount } from "@/content/queries";
import type { Locale } from "@/i18n/routing";
import { formatPrice } from "./format";

/** The price of a course as text, or null when it is included with entry. */
export function coursePrice(course: Course, prices: Price[], locale: Locale): string | null {
  if ("amount" in course.price) return formatPrice(course.price.amount, locale);
  if ("priceId" in course.price) return formatPrice(priceAmount(prices, course.price.priceId), locale);
  return null;
}

/** Replaces {trial}, {single} and {singleReduced} in a text with the current prices. */
export function fillPrices(text: string, prices: Price[], locale: Locale): string {
  const values: Record<string, string> = {
    trial: formatPrice(priceAmount(prices, "trial"), locale),
    single: formatPrice(priceAmount(prices, "single"), locale),
    singleReduced: formatPrice(priceAmount(prices, "single", true), locale),
  };
  return text.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}
