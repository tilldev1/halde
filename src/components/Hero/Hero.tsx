import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ButtonLink";
import { Hold } from "@/components/Hold";
import { getPrices } from "@/content/queries";
import { toLocale } from "@/i18n/routing";
import { fillPrices } from "@/lib/course-price";
import { sections } from "@/lib/site";
import photo from "@/assets/photos/high-five.jpg";
import styles from "./Hero.module.scss";

// First screen: where you are, who it is for, what to do next.
export async function Hero() {
  const t = await getTranslations("hero");
  const locale = toLocale(await getLocale());
  const prices = await getPrices();
  const facts = (t.raw("facts") as string[]).map((fact) => fillPrices(fact, prices, locale));
  const holds = [1, 2, 3] as const;

  return (
    <div className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <h1 className={styles.title}>{t("title")}</h1>
          <p className={styles.lead}>{t("lead")}</p>
          <div className={styles.actions}>
            <ButtonLink href="/probestunde">{t("cta")}</ButtonLink>
            <ButtonLink href={`/#${sections.courses}`} variant="secondary">
              {t("secondary")}
            </ButtonLink>
          </div>
          <ul className={styles.facts}>
            {facts.map((fact, index) => (
              <li key={fact}>
                <Hold level={holds[index % holds.length]} size="s" />
                {fact}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.media}>
          <Image
            src={photo}
            alt={t("photoAlt")}
            priority
            placeholder="blur"
            sizes="(min-width: 60rem) 40vw, 100vw"
            className={styles.photo}
          />
        </div>
      </div>
    </div>
  );
}
