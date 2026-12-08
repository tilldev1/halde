import { getLocale, getTranslations } from "next-intl/server";
import { LevelTag } from "@/components/LevelTag";
import { getCourses, getPrices } from "@/content/queries";
import { Link } from "@/i18n/navigation";
import { toLocale } from "@/i18n/routing";
import { coursePrice } from "@/lib/course-price";
import { formatTime, formatWeekday } from "@/lib/format";
import styles from "./CourseList.module.scss";

// All courses as cards. Works without JavaScript; the schedule in step 4 builds on it.
export async function CourseList() {
  const locale = toLocale(await getLocale());
  const t = await getTranslations("courses");
  const prices = await getPrices();

  return (
    <ul className={styles.list}>
      {getCourses().map((course) => (
        <li key={course.slug} className={styles.card} data-level={course.level}>
          <LevelTag level={course.level} locale={locale} />
          <h3>
            <Link href={`/kurse/${course.slug}`} className={styles.titleLink}>
              {course.title[locale]}
            </Link>
          </h3>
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
            {coursePrice(course, prices, locale) ?? t("included")}
          </p>
        </li>
      ))}
    </ul>
  );
}
