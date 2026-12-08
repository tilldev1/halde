import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Section } from "@/components/Section";
import { getPrices } from "@/content/queries";
import { toLocale } from "@/i18n/routing";
import { fillPrices } from "@/lib/course-price";
import { sections } from "@/lib/site";
import photo from "@/assets/photos/group-at-wall.jpg";
import styles from "./FirstVisit.module.scss";

type Step = { title: string; text: string };

export async function FirstVisit() {
  const t = await getTranslations("firstVisit");
  const locale = toLocale(await getLocale());
  const prices = await getPrices();
  const steps = (t.raw("steps") as Step[]).map((step) => ({ ...step, text: fillPrices(step.text, prices, locale) }));

  return (
    <Section id={sections.firstVisit} title={t("title")} tone="chalk" arc>
      <div className={styles.layout}>
        <ol className={styles.steps}>
          {steps.map((step) => (
            <li key={step.title} className={styles.step}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <Image
          src={photo}
          alt={t("photoAlt")}
          placeholder="blur"
          sizes="(min-width: 60rem) 45vw, 100vw"
          className={styles.photo}
        />
      </div>
    </Section>
  );
}
