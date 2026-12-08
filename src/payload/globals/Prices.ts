import type { GlobalConfig } from "payload";
import { revalidateSite } from "../revalidate";

// Editable prices. Same shape as src/content/prices.ts. The ids are fixed because the price finder uses them.
export const Prices: GlobalConfig = {
  slug: "prices",
  label: { de: "Preise", en: "Prices" },
  access: { read: () => true },
  hooks: { afterChange: [revalidateSite] },
  fields: [
    {
      name: "items",
      label: { de: "Preise", en: "Prices" },
      type: "array",
      minRows: 5,
      maxRows: 5,
      fields: [
        {
          name: "priceId",
          label: { de: "Art", en: "Type" },
          type: "select",
          required: true,
          options: [
            { label: { de: "Probestunde", en: "Trial session" }, value: "trial" },
            { label: { de: "Einzeleintritt", en: "Single entry" }, value: "single" },
            { label: { de: "10er-Karte", en: "10 visits" }, value: "ten" },
            { label: { de: "Monatskarte", en: "Monthly pass" }, value: "monthly" },
            { label: { de: "Leihschuhe", en: "Shoe rental" }, value: "shoes" },
          ],
        },
        { name: "label", label: { de: "Bezeichnung", en: "Label" }, type: "text", localized: true, required: true },
        {
          type: "row",
          fields: [
            { name: "amount", label: { de: "Preis in Euro", en: "Price in euros" }, type: "number", required: true, min: 0 },
            { name: "reduced", label: { de: "Ermäßigt in Euro", en: "Reduced in euros" }, type: "number", min: 0 },
          ],
        },
        { name: "note", label: { de: "Hinweis", en: "Note" }, type: "text", localized: true },
      ],
    },
  ],
};
