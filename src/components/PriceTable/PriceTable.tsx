import { getLocale, getTranslations } from "next-intl/server";
import { reducedFor } from "@/content/prices";
import { getPrices } from "@/content/queries";
import { toLocale } from "@/i18n/routing";
import { formatPrice } from "@/lib/format";
import styles from "./PriceTable.module.scss";

type PriceTableProps = { labelledBy: string };

// All prices in one table. Works without JavaScript; the price finder in step 5 builds on it.
export async function PriceTable({ labelledBy }: PriceTableProps) {
  const locale = toLocale(await getLocale());
  const t = await getTranslations("prices");
  const prices = await getPrices();

  return (
    <div className={styles.wrap}>
      <table className={styles.table} aria-labelledby={labelledBy}>
        <thead>
          <tr>
            <th scope="col">{t("item")}</th>
            <th scope="col">{t("regular")}</th>
            <th scope="col">{t("reduced")}</th>
          </tr>
        </thead>
        <tbody>
          {prices.map((price) => (
            <tr key={price.id}>
              <th scope="row">
                {price.label[locale]}
                {price.note && <span className={styles.note}>{price.note[locale]}</span>}
              </th>
              <td className={styles.amount}>{formatPrice(price.amount, locale)}</td>
              <td className={styles.amount}>{price.reduced ? formatPrice(price.reduced, locale) : ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={styles.footnote}>{reducedFor[locale]}</p>
    </div>
  );
}
