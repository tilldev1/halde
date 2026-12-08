import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ButtonLink";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { NavList } from "@/components/NavList";
import { Link } from "@/i18n/navigation";
import { sections } from "@/lib/site";
import styles from "./Header.module.scss";

export async function Header() {
  const t = await getTranslations("header");
  const cta = (
    <ButtonLink href={`/#${sections.firstVisit}`} className={styles.cta}>
      {t("cta")}
    </ButtonLink>
  );

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.wordmark} aria-label={t("home")}>
          Halde
        </Link>

        {/* Wide screens: links in one row. */}
        <nav aria-label={t("navLabel")} className={styles.desktopNav}>
          <NavList />
          <LanguageSwitch />
          {cta}
        </nav>

        {/* Small screens: a native disclosure. It works without JavaScript. */}
        <details className={styles.mobileMenu}>
          <summary className={styles.menuButton}>{t("menu")}</summary>
          <nav aria-label={t("navLabel")} className={styles.panel}>
            <NavList layout="column" />
            <LanguageSwitch />
            {cta}
          </nav>
        </details>
      </div>
    </header>
  );
}
