import type { Payload } from "payload";
import { openingHours } from "@/content/gym";
import { prices } from "@/content/prices";

/**
 * Fills the editable globals with the content from src/content the first time the database is empty.
 * German first, then English on the same rows, so both languages share one row id.
 */
export async function seedGlobals(payload: Payload) {
  const hours = await payload.findGlobal({ slug: "opening-hours", locale: "de" });
  if (!hours.rows?.length) {
    const saved = await payload.updateGlobal({
      slug: "opening-hours",
      locale: "de",
      context: { skipRevalidate: true },
      data: { rows: openingHours.map((row) => ({ days: row.days.de, from: row.from, to: row.to })) },
    });
    await payload.updateGlobal({
      slug: "opening-hours",
      locale: "en",
      context: { skipRevalidate: true },
      data: { rows: (saved.rows ?? []).map((row, index) => ({ ...row, days: openingHours[index].days.en })) },
    });
    payload.logger.info("Seeded opening hours");
  }

  const priceGlobal = await payload.findGlobal({ slug: "prices", locale: "de" });
  if (!priceGlobal.items?.length) {
    const saved = await payload.updateGlobal({
      slug: "prices",
      locale: "de",
      context: { skipRevalidate: true },
      data: {
        items: prices.map((price) => ({
          priceId: price.id,
          label: price.label.de,
          amount: price.amount,
          reduced: price.reduced,
          note: price.note?.de,
        })),
      },
    });
    await payload.updateGlobal({
      slug: "prices",
      locale: "en",
      context: { skipRevalidate: true },
      data: {
        items: (saved.items ?? []).map((item, index) => ({
          ...item,
          label: prices[index].label.en,
          note: prices[index].note?.en,
        })),
      },
    });
    payload.logger.info("Seeded prices");
  }
}
