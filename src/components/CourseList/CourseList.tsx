import { getLocale, getTranslations } from "next-intl/server";
import { LevelTag } from "@/components/LevelTag";
import { courses } from "@/content/courses";
import { toLocale } from "@/i18n/routing";
import { formatPrice, formatTime, formatWeekday } from "@/lib/format";
import styles from "./CourseList.module.scss";

// All courses as cards. Works without JavaScript; the schedule in step 4 builds on it.
export async function CourseList() {
  const locale = toLocale(await getLocale());
  const t = await getTranslations("courses");

  return (
    <ul className={styles.list}>
      {courses.map((course) => (
        <li key={course.slug} className={styles.card} data-level={course.level}>
          <LevelTag level={course.level} locale={locale} />
          <h3>{course.title[locale]}</h3>
          <p>{course.summary[locale]}</p>
          <p className={styles.when}>
            {course.slots
              .map((slot) => `${formatWeekday(slot.day, locale)} ${formatTime(slot.time, locale)}`)
              .join(", ")}
          </p>
          <p className={styles.meta}>
            {t("sessions", { count: course.sessions, minutes: course.minutes })}
            {course.maxPeople ? `, ${t("maxPeople", { count: course.maxPeople })}` : null}
          </p>
          <p className={styles.price}>
            {"amount" in course.price ? formatPrice(course.price.amount, locale) : t("included")}
          </p>
        </li>
      ))}
    </ul>
  );
}
