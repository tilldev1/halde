import { getTranslations } from "next-intl/server";
import { Section } from "@/components/Section";
import styles from "./Faq.module.scss";

type Item = { q: string; a: string };

// Native disclosures: keyboard and screen reader support for free, no JavaScript.
export async function Faq() {
  const t = await getTranslations("faq");
  const items = t.raw("items") as Item[];

  return (
    <Section id="faq" title={t("title")} tone="chalk" arc>
      <div className={styles.list}>
        {items.map((item) => (
          <details key={item.q} className={styles.item}>
            <summary className={styles.question}>{item.q}</summary>
            <p className={styles.answer}>{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
