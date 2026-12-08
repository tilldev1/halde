import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ButtonLink";
import { LevelTag } from "@/components/LevelTag";
import type { Course } from "@/content/courses";
import { getCourses, getPrices } from "@/content/queries";
import { Link } from "@/i18n/navigation";
import { toLocale } from "@/i18n/routing";
import { coursePrice } from "@/lib/course-price";
import { formatTime, formatWeekday } from "@/lib/format";
import { sections } from "@/lib/site";
import photo from "@/assets/photos/group-at-wall.jpg";
import styles from "./CoursePage.module.scss";

export async function CoursePage({ course }: { course: Course }) {
  const locale = toLocale(await getLocale());
  const t = await getTranslations("coursePage");
  const tCourses = await getTranslations("courses");
  const prices = await getPrices();
  const others = getCourses().filter((item) => item.slug !== course.slug);

  return (
    <article className={styles.page} data-level={course.level}>
      <div className={styles.inner}>
        <Link href={`/#${sections.courses}`} className={styles.back}>
          {t("back")}
        </Link>

        <header className={styles.header}>
          <LevelTag level={course.level} locale={locale} />
          <h1>{course.title[locale]}</h1>
          <p className={styles.lead}>{course.summary[locale]}</p>
        </header>

        <div className={styles.layout}>
          <div className={styles.facts}>
            <dl>
              <div>
                <dt>{t("when")}</dt>
                <dd>
                  <ul>
                    {course.slots.map((slot) => (
                      <li key={`${slot.day}-${slot.time}`}>
                        {formatWeekday(slot.day, locale)}, {formatTime(slot.time, locale)}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt>{t("length")}</dt>
                <dd>{tCourses("sessions", { count: course.sessions, minutes: course.minutes })}</dd>
              </div>
              {course.maxPeople && (
                <div>
                  <dt>{t("group")}</dt>
                  <dd>{tCourses("maxPeople", { count: course.maxPeople })}</dd>
                </div>
              )}
              <div>
                <dt>{t("price")}</dt>
                <dd className={styles.price}>
                  {coursePrice(course, prices, locale) ?? tCourses("included")}
                </dd>
              </div>
            </dl>
            <ButtonLink href={{ pathname: "/probestunde", query: { kurs: course.slug } }}>{t("request")}</ButtonLink>
          </div>
          <Image src={photo} alt={t("photoAlt")} placeholder="blur" sizes="(min-width: 60rem) 45vw, 100vw" className={styles.photo} />
        </div>

        <nav aria-labelledby="other-courses" className={styles.others}>
          <h2 id="other-courses">{t("others")}</h2>
          <ul>
            {others.map((item) => (
              <li key={item.slug}>
                <Link href={`/kurse/${item.slug}`} className={styles.otherLink}>
                  <LevelTag level={item.level} locale={locale} />
                  <span>{item.title[locale]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </article>
  );
}
