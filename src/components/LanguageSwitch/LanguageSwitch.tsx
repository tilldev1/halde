"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import styles from "./LanguageSwitch.module.scss";

// Links to the same page in the other language.
export function LanguageSwitch() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("languageSwitch");
  const other = locale === "de" ? "en" : "de";

  return (
    <Link href={pathname} locale={other} hrefLang={other} lang={other} className={styles.link}>
      {t("other")}
    </Link>
  );
}
