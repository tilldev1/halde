import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { RequestForm, type SlotOption } from "@/components/RequestForm";
import { getCourses } from "@/content/queries";
import { toLocale, type Locale } from "@/i18n/routing";
import { formatTime, formatWeekday } from "@/lib/format";
import styles from "./page.module.scss";

export async function generateMetadata({ params }: PageProps<"/[locale]/probestunde">): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "request" });
  return {
    title: `${t("title")} · Halde`,
    alternates: { canonical: `/${locale}/probestunde`, languages: { de: "/de/probestunde", en: "/en/probestunde" } },
  };
}

function slotOptions(locale: Locale): SlotOption[] {
  return getCourses().flatMap((course) =>
    course.slots.map((slot) => ({
      value: `${course.slug}|${slot.day}|${slot.time}`,
      label: `${course.title[locale]}, ${formatWeekday(slot.day, locale)} ${formatTime(slot.time, locale)}`,
    })),
  );
}

async function Form({ locale }: { locale: Locale }) {
  const t = await getTranslations("request");
  const slots = slotOptions(locale);

  return (
    <RequestForm
      locale={locale}
      slots={slots}
      labels={{
        name: t("name"),
        email: t("email"),
        slot: t("slot"),
        slotPlaceholder: t("slotPlaceholder"),
        message: t("message"),
        optional: t("optional"),
        submit: t("submit"),
        sending: t("sending"),
        errorSummary: t("errorSummary"),
        successTitle: t("successTitle"),
        successText: t("successText"),
      }}
    />
  );
}

export default async function RequestPage({ params }: PageProps<"/[locale]/probestunde">) {
  const locale = toLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations("request");

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <h1>{t("title")}</h1>
          <p>{t("intro")}</p>
          <p className={styles.demo}>{t("demo")}</p>
        </header>
        {/* Static on purpose: content inside Suspense would stay hidden for visitors without JavaScript. */}
        <Form locale={locale} />
      </div>
    </div>
  );
}
