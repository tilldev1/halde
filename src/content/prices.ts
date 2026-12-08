import type { Localized } from "./types";

// Prices in euros. Source: docs/content.md. Invented, Halde does not exist.

export type Price = {
  id: "trial" | "single" | "ten" | "monthly" | "shoes";
  label: Localized;
  amount: number;
  reduced?: number;
  note?: Localized;
};

export const prices: Price[] = [
  {
    id: "trial",
    label: { de: "Probestunde", en: "Trial session" },
    amount: 19,
    note: { de: "90 Minuten, Schuhe und Einweisung inklusive", en: "90 minutes, shoes and introduction included" },
  },
  { id: "single", label: { de: "Einzeleintritt", en: "Single entry" }, amount: 13, reduced: 10.5 },
  { id: "ten", label: { de: "10er-Karte", en: "10 visits" }, amount: 115, reduced: 95 },
  {
    id: "monthly",
    label: { de: "Monatskarte", en: "Monthly pass" },
    amount: 59,
    reduced: 49,
    note: { de: "monatlich kündbar", en: "cancel any month" },
  },
  { id: "shoes", label: { de: "Leihschuhe", en: "Shoe rental" }, amount: 4 },
];

export const reducedFor: Localized = {
  de: "Ermäßigt: Studierende, Azubis und Menschen im Freiwilligendienst.",
  en: "Reduced: students, trainees and people in voluntary service.",
};
