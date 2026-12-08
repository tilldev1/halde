import { getLocale, getTranslations } from "next-intl/server";
import { Section } from "@/components/Section";
import { location } from "@/content/gym";
import { toLocale } from "@/i18n/routing";
import { sections } from "@/lib/site";
import styles from "./Visit.module.scss";

export async function Visit() {
  const locale = toLocale(await getLocale());
  const t = await getTranslations("visit");

  return (
    <Section id={sections.visit} title={t("title")}>
      <p className={styles.text}>
        <strong>Halde, {location.area[locale]}.</strong> {location.transit[locale]}
      </p>
    </Section>
  );
}
