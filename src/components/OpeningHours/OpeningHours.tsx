import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Section } from "@/components/Section";
import { openingHours } from "@/content/gym";
import { toLocale } from "@/i18n/routing";
import { formatTime } from "@/lib/format";
import photo from "@/assets/photos/cafe-bench.jpg";
import styles from "./OpeningHours.module.scss";

export async function OpeningHours() {
  const locale = toLocale(await getLocale());
  const t = await getTranslations("hours");
  const time = (value: string) => (locale === "de" ? value.replace(/^0/, "") : formatTime(value, locale));

  return (
    <Section id="hours" title={t("title")}>
      <div className={styles.layout}>
        <div className={styles.text}>
          <dl className={styles.hours}>
            {openingHours.map((entry) => (
              <div key={entry.days.en}>
                <dt>{entry.days[locale]}</dt>
                <dd>{t("time", { from: time(entry.from), to: time(entry.to) })}</dd>
              </div>
            ))}
          </dl>
          <p>{t("cafe")}</p>
        </div>
        <Image src={photo} alt={t("photoAlt")} placeholder="blur" sizes="(min-width: 60rem) 35vw, 100vw" className={styles.photo} />
      </div>
    </Section>
  );
}
