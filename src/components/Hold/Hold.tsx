import type { LevelId } from "@/content/levels";
import styles from "./Hold.module.scss";

// One hold shape per level. Shape plus color plus name, never color alone.
const shapes: Record<LevelId, string> = {
  // Round jug: easy to hold, friendly.
  1: "M18 58C14 34 32 16 54 18C76 20 88 38 84 58C80 78 62 86 46 84C28 82 21 74 18 58Z",
  // Flat edge: you need technique.
  2: "M8 62C8 50 22 40 50 38C78 36 93 46 91 58C89 70 74 74 50 74C26 74 8 73 8 62Z",
  // Pinch with corners: the next level.
  3: "M20 78L34 22C36 16 44 14 50 18L82 44C88 50 86 60 78 64L30 86C24 88 18 84 20 78Z",
};

// Where the screw sits in each shape.
const bolts: Record<LevelId, [number, number]> = {
  1: [52, 51],
  2: [50, 56],
  3: [48, 54],
};

type HoldProps = {
  level: LevelId;
  size?: "s" | "m" | "l";
  /** Set a label when the hold stands alone. Leave it out when a visible text names the level. */
  label?: string;
};

export function Hold({ level, size = "m", label }: HoldProps) {
  const [cx, cy] = bolts[level];
  const a11y = label
    ? { role: "img" as const, "aria-label": label }
    : { "aria-hidden": true as const };

  return (
    <svg
      viewBox="0 0 100 100"
      className={`${styles.hold} ${styles[size]}`}
      data-level={level}
      focusable="false"
      {...a11y}
    >
      <path d={shapes[level]} className={styles.shape} vectorEffect="non-scaling-stroke" />
      <circle cx={cx} cy={cy} r="6" className={styles.bolt} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
