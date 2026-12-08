import { getTranslations, setRequestLocale } from "next-intl/server";
import { toLocale } from "@/i18n/routing";
import styles from "./page.module.scss";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  setRequestLocale(toLocale((await params).locale));
  const t = await getTranslations("home");

  return (
    <section className={styles.placeholder}>
      <h1>{t("title")}</h1>
      <p>{t("intro")}</p>
    </section>
  );
}
