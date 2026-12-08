import { Hold } from "@/components/Hold";
import { getLevel, type LevelId } from "@/content/levels";
import type { Locale } from "@/i18n/routing";
import styles from "./LevelTag.module.scss";

type LevelTagProps = { level: LevelId; locale: Locale };

// Hold shape, route color and level name together. Color never stands alone.
export function LevelTag({ level, locale }: LevelTagProps) {
  return (
    <span className={styles.tag} data-level={level}>
      <Hold level={level} size="s" />
      {getLevel(level).name[locale]}
    </span>
  );
}
