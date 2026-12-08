import type { Localized } from "./types";

// Facts about the gym. Source: docs/content.md. Invented, Halde does not exist.

export type OpeningHours = { days: Localized; from: string; to: string };

export const openingHours: OpeningHours[] = [
  { days: { de: "Montag bis Freitag", en: "Monday to Friday" }, from: "10:00", to: "23:00" },
  { days: { de: "Samstag und Sonntag", en: "Saturday and Sunday" }, from: "09:00", to: "22:00" },
];

export const location = {
  area: { de: "Berlin Wedding", en: "Berlin Wedding" },
  transit: {
    de: "Ein paar Minuten zu Fuß von U Leopoldplatz (U6, U9).",
    en: "A few minutes on foot from U Leopoldplatz (U6, U9).",
  },
} satisfies Record<string, Localized>;

export const quote = {
  text: {
    de: "Fast alle haben am Anfang Respekt vor dem Fallen. Deshalb üben wir das zuerst, ganz unten auf der Matte.",
    en: "Almost everyone is a bit scared of falling at first. So that is what we practice first, right at the bottom on the mat.",
  },
  name: "Mira",
  role: { de: "Coach in der Halde", en: "Coach at Halde" },
};
