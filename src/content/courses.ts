import type { LevelId } from "./levels";
import type { Localized, Weekday } from "./types";

// Courses. Source: docs/content.md. Invented, Halde does not exist.

export type CourseSlot = { day: Weekday; time: string };

export type Course = {
  slug: string;
  level: LevelId;
  title: Localized;
  summary: Localized;
  sessions: number;
  minutes: number;
  maxPeople?: number;
  /** A fixed amount, included with entry, or the same as one of the prices (kept in sync with Payload). */
  price: { amount: number } | { includedWithEntry: true } | { priceId: "trial" };
  slots: CourseSlot[];
};

export const courses: Course[] = [
  {
    slug: "erste-wand",
    level: 1,
    title: { de: "Erste Wand", en: "First wall" },
    summary: {
      de: "Die Probestunde. Ein Coach zeigt dir die Halle, wie du sicher fällst und deine ersten Routen.",
      en: "The trial session. A coach shows you the gym, how to fall safely and your first routes.",
    },
    sessions: 1,
    minutes: 90,
    maxPeople: 8,
    price: { priceId: "trial" },
    slots: [
      { day: "tue", time: "18:00" },
      { day: "thu", time: "18:00" },
      { day: "sat", time: "11:00" },
      { day: "sun", time: "11:00" },
    ],
  },
  {
    slug: "einsteiger-treff",
    level: 1,
    title: { de: "Offener Treff für Einsteiger:innen", en: "Open beginners meetup" },
    summary: {
      de: "Nach der Probestunde einfach wiederkommen. Ein Coach ist da und hilft, wenn du fragst.",
      en: "Come back after your trial session. A coach is around and helps when you ask.",
    },
    sessions: 1,
    minutes: 90,
    price: { includedWithEntry: true },
    slots: [{ day: "wed", time: "19:00" }],
  },
  {
    slug: "technik-basics",
    level: 2,
    title: { de: "Technik-Basics", en: "Technique basics" },
    summary: {
      de: "Füße, Hüfte, Gleichgewicht. Vier Abende, nach denen du mit weniger Kraft weiter kommst.",
      en: "Feet, hips, balance. Four evenings that get you further with less strength.",
    },
    sessions: 4,
    minutes: 90,
    price: { amount: 89 },
    slots: [{ day: "mon", time: "19:00" }],
  },
  {
    slug: "naechstes-level",
    level: 3,
    title: { de: "Nächstes Level", en: "Next level" },
    summary: {
      de: "Für alle, die die gelben und orangen Routen sicher schaffen und mehr wollen.",
      en: "For everyone who climbs the yellow and orange routes with confidence and wants more.",
    },
    sessions: 4,
    minutes: 90,
    price: { amount: 99 },
    slots: [{ day: "thu", time: "20:00" }],
  },
];
