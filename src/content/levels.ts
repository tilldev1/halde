import type { Localized } from "./types";

// Route levels. The color of a route says how hard it is, like in a real gym.

export type LevelId = 1 | 2 | 3;

export type Level = {
  id: LevelId;
  name: Localized;
  colorToken: `--color-level-${LevelId}`;
  colorName: Localized;
};

export const levels: Level[] = [
  {
    id: 1,
    name: { de: "Erste Wand", en: "First wall" },
    colorToken: "--color-level-1",
    colorName: { de: "Gelb", en: "Yellow" },
  },
  {
    id: 2,
    name: { de: "Technik", en: "Technique" },
    colorToken: "--color-level-2",
    colorName: { de: "Orange", en: "Orange" },
  },
  {
    id: 3,
    name: { de: "Nächstes Level", en: "Next level" },
    colorToken: "--color-level-3",
    colorName: { de: "Pink", en: "Pink" },
  },
];

export function getLevel(id: LevelId): Level {
  return levels.find((level) => level.id === id) ?? levels[0];
}
