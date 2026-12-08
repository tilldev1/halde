import type { Payload } from "payload";
import { courses, type Course } from "./courses";
import { openingHours as staticOpeningHours, type OpeningHours } from "./gym";
import { prices as staticPrices, type Price } from "./prices";
import type { Localized } from "./types";

/*
  The only way components read content.
  Courses live in code. Opening hours and prices come from Payload when a database is configured
  (DATABASE_URL), and from src/content otherwise. Both return the same shape.
*/

export function getCourses(): Course[] {
  return courses;
}

export function getCourse(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}

async function getPayloadClient(): Promise<Payload | null> {
  if (!process.env.DATABASE_URL) return null;
  const [{ getPayload }, { default: config }] = await Promise.all([import("payload"), import("@payload-config")]);
  return getPayload({ config });
}

// With locale "all", Payload returns localized fields as { de, en }, which is our Localized shape.
function asLocalized(value: unknown): Localized {
  const record = (value ?? {}) as Partial<Localized>;
  return { de: record.de ?? "", en: record.en ?? record.de ?? "" };
}

export async function getOpeningHours(): Promise<OpeningHours[]> {
  const payload = await getPayloadClient();
  if (!payload) return staticOpeningHours;
  try {
    const global = await payload.findGlobal({ slug: "opening-hours", locale: "all" });
    const rows = (global.rows ?? []).map((row) => ({ days: asLocalized(row.days), from: row.from, to: row.to }));
    return rows.length > 0 ? rows : staticOpeningHours;
  } catch {
    return staticOpeningHours;
  }
}

export async function getPrices(): Promise<Price[]> {
  const payload = await getPayloadClient();
  if (!payload) return staticPrices;
  try {
    const global = await payload.findGlobal({ slug: "prices", locale: "all" });
    const items = (global.items ?? []).map((item) => ({
      id: item.priceId,
      label: asLocalized(item.label),
      amount: item.amount,
      reduced: item.reduced ?? undefined,
      note: item.note ? asLocalized(item.note) : undefined,
    }));
    return items.length > 0 ? items : staticPrices;
  } catch {
    return staticPrices;
  }
}

export function priceAmount(prices: Price[], id: Price["id"], reduced = false): number {
  const price = prices.find((item) => item.id === id) ?? staticPrices.find((item) => item.id === id);
  if (!price) throw new Error(`Price "${id}" is missing`);
  return reduced ? (price.reduced ?? price.amount) : price.amount;
}
