import { getLocale, getTranslations } from "next-intl/server";
import { getCourses } from "@/content/queries";
import { getLevel } from "@/content/levels";
import { toLocale } from "@/i18n/routing";
import { formatTime, formatWeekday, weekdays } from "@/lib/format";
import { ScheduleView, type ScheduleDay } from "./ScheduleView";

// Prepares the week on the server. The client part only switches days and filters.
export async function Schedule() {
  const locale = toLocale(await getLocale());
  const t = await getTranslations("schedule");

  const days: ScheduleDay[] = weekdays.map((day) => ({
    id: day,
    label: formatWeekday(day, locale),
    short: formatWeekday(day, locale, "short"),
    entries: getCourses()
      .flatMap((course) =>
        course.slots
          .filter((slot) => slot.day === day)
          .map((slot) => ({
            key: `${course.slug}-${slot.day}-${slot.time}`,
            time: slot.time,
            timeLabel: formatTime(slot.time, locale),
            title: course.title[locale],
            level: course.level,
            levelName: getLevel(course.level).name[locale],
          })),
      )
      .sort((a, b) => a.time.localeCompare(b.time)),
  }));

  return (
    <ScheduleView
      days={days}
      labels={{
        title: t("title"),
        filter: t("filter"),
        empty: t("empty"),
        emptyFiltered: t("emptyFiltered"),
        today: t("today"),
        tablist: t("tablist"),
      }}
    />
  );
}
