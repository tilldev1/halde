import type { ReactNode } from "react";
import styles from "./Section.module.scss";

type SectionProps = {
  id: string;
  title: string;
  intro?: string;
  tone?: "plywood" | "chalk" | "ink";
  /** Let the section grow into the one above with a soft arc. */
  arc?: boolean;
  children: ReactNode;
};

// A page section with its headline. One h2 per section.
export function Section({ id, title, intro, tone = "plywood", arc = false, children }: SectionProps) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className={styles.section} data-tone={tone} data-arc={arc || undefined}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 id={titleId}>{title}</h2>
          {intro && <p>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
