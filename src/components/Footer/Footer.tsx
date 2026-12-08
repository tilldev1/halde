import NextLink from "next/link";
import { getTranslations } from "next-intl/server";
import { NavList } from "@/components/NavList";
import { links } from "@/lib/site";
import styles from "./Footer.module.scss";

export async function Footer() {
  const t = await getTranslations("footer");

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.wordmark}>Halde</p>

        <nav aria-label={t("navLabel")}>
          <NavList layout="column" />
        </nav>

        <nav aria-label={t("projectLabel")}>
          <ul className={styles.list}>
            <li>
              <a href={links.github}>{t("code")}</a>
            </li>
            <li>
              <NextLink href="/system" hrefLang="en">
                {t("system")}
              </NextLink>
            </li>
            <li>
              <a href={links.designer}>{t("designer")}</a>
            </li>
          </ul>
        </nav>

        <nav aria-label={t("legalLabel")}>
          <ul className={styles.list}>
            <li>
              <a href={links.imprint} hrefLang="de">
                {t("imprint")}
              </a>
            </li>
            <li>
              <a href={links.privacy} hrefLang="de">
                {t("privacy")}
              </a>
            </li>
          </ul>
        </nav>

        <p className={styles.fiction}>
          <small>
            {t("fiction")} {t("photos")}
          </small>
        </p>
      </div>
    </footer>
  );
}
