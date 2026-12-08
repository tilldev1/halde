// Route levels. The color of a route says how hard it is, like in a real gym.
// Names come from docs/content.md. English names are added with i18n in step 2.

export type LevelId = 1 | 2 | 3;

export type Level = {
  id: LevelId;
  name: string;
  colorToken: `--color-level-${LevelId}`;
  colorName: string;
};

export const levels: Level[] = [
  { id: 1, name: "Erste Wand", colorToken: "--color-level-1", colorName: "Gelb" },
  { id: 2, name: "Technik", colorToken: "--color-level-2", colorName: "Orange" },
  { id: 3, name: "Nächstes Level", colorToken: "--color-level-3", colorName: "Pink" },
];
