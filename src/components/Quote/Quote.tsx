import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Section } from "@/components/Section";
import { quote } from "@/content/gym";
import { toLocale } from "@/i18n/routing";
import photo from "@/assets/photos/chalk-hands.jpg";
import styles from "./Quote.module.scss";

export async function Quote() {
  const locale = toLocale(await getLocale());
  const t = await getTranslations("quote");

  return (
    <Section id="voice" title={t("title")} tone="ink" arc>
      <div className={styles.layout}>
        <figure className={styles.figure}>
          <blockquote className={styles.text}>
            <p>{quote.text[locale]}</p>
          </blockquote>
          <figcaption>
            {quote.name}, {quote.role[locale]}
          </figcaption>
        </figure>
        <Image src={photo} alt={t("photoAlt")} placeholder="blur" sizes="(min-width: 60rem) 30vw, 100vw" className={styles.photo} />
      </div>
    </Section>
  );
}
