import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { sections } from "@/lib/site";
import styles from "./NavList.module.scss";

type NavListProps = { layout?: "row" | "column" };

// The main links of the site. Used in the header and in the footer.
export async function NavList({ layout = "row" }: NavListProps) {
  const t = await getTranslations("nav");
  const items = [
    { key: "firstVisit", hash: sections.firstVisit },
    { key: "courses", hash: sections.courses },
    { key: "prices", hash: sections.prices },
    { key: "visit", hash: sections.visit },
  ] as const;

  return (
    <ul className={`${styles.list} ${styles[layout]}`}>
      {items.map((item) => (
        <li key={item.key}>
          <Link href={`/#${item.hash}`} className={styles.link}>
            {t(item.key)}
          </Link>
        </li>
      ))}
    </ul>
  );
}
