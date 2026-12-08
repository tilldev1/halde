import { getLocale, getTranslations } from "next-intl/server";
import type { Price } from "@/content/prices";
import { getPrices, priceAmount } from "@/content/queries";
import { toLocale } from "@/i18n/routing";
import { formatPrice } from "@/lib/format";
import { PriceFinderForm, type FinderPrices } from "./PriceFinderForm";

// Passes the prices and the formatted texts to the small client form.
export async function PriceFinder() {
  const locale = toLocale(await getLocale());
  const t = await getTranslations("priceFinder");
  const tOptions = await getTranslations("priceFinder.frequencyOptions");
  const tResults = await getTranslations("priceFinder.results");
  const prices = await getPrices();
  const amountOf = (id: Price["id"], reduced = false) => priceAmount(prices, id, reduced);

  const finderPrices: FinderPrices = {
    trial: amountOf("trial"),
    single: { regular: amountOf("single"), reduced: amountOf("single", true) },
    ten: { regular: amountOf("ten"), reduced: amountOf("ten", true) },
    monthly: { regular: amountOf("monthly"), reduced: amountOf("monthly", true) },
    shoes: amountOf("shoes"),
  };

  // Every price as text in this language, so the client does not need number formatting rules.
  const formatted: Record<string, string> = {};
  for (const value of [
    finderPrices.trial,
    finderPrices.shoes,
    ...Object.values(finderPrices.single),
    ...Object.values(finderPrices.ten),
    ...Object.values(finderPrices.monthly),
    finderPrices.ten.regular / 10,
    finderPrices.ten.reduced / 10,
  ]) {
    formatted[String(value)] = formatPrice(value, locale);
  }

  return (
    <PriceFinderForm
      prices={finderPrices}
      formatted={formatted}
      labels={{
        title: t("title"),
        frequency: t("frequency"),
        frequencyOptions: { try: tOptions("try"), sometimes: tOptions("sometimes"), weekly: tOptions("weekly") },
        shoes: t("shoes"),
        reduced: t("reduced"),
        yes: t("yes"),
        no: t("no"),
        resultLabel: t("resultLabel"),
        // Raw templates: the client fills in {price} and friends after the visitor answers.
        templates: {
          empty: tResults("empty"),
          try: tResults.raw("try"),
          sometimes: tResults.raw("sometimes"),
          weekly: tResults.raw("weekly"),
          shoes: tResults.raw("shoes"),
        },
      }}
    />
  );
}
