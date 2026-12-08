import type { GlobalConfig } from "payload";
import { revalidateSite } from "../revalidate";

// Editable opening hours. Same shape as src/content/gym.ts.
export const OpeningHours: GlobalConfig = {
  slug: "opening-hours",
  label: { de: "Öffnungszeiten", en: "Opening hours" },
  access: { read: () => true },
  hooks: { afterChange: [revalidateSite] },
  fields: [
    {
      name: "rows",
      label: { de: "Zeilen", en: "Rows" },
      type: "array",
      minRows: 1,
      fields: [
        { name: "days", label: { de: "Tage", en: "Days" }, type: "text", localized: true, required: true },
        {
          type: "row",
          fields: [
            { name: "from", label: { de: "Von", en: "From" }, type: "text", required: true, admin: { placeholder: "10:00" } },
            { name: "to", label: { de: "Bis", en: "To" }, type: "text", required: true, admin: { placeholder: "23:00" } },
          ],
        },
      ],
    },
  ],
};
