import { getLocale, getTranslations } from "next-intl/server";
import { getPrices } from "@/content/queries";
import { toLocale } from "@/i18n/routing";
import { fillPrices } from "@/lib/course-price";
import { Section } from "@/components/Section";
import styles from "./Faq.module.scss";

type Item = { q: string; a: string };

// Native disclosures: keyboard and screen reader support for free, no JavaScript.
export async function Faq() {
  const t = await getTranslations("faq");
  const locale = toLocale(await getLocale());
  const prices = await getPrices();
  const items = (t.raw("items") as Item[]).map((item) => ({ ...item, a: fillPrices(item.a, prices, locale) }));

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
