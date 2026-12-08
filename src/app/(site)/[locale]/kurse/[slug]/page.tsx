import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CoursePage } from "@/components/CoursePage";
import { getCourse, getCourses } from "@/content/queries";
import { routing, toLocale } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getCourses().map((course) => ({ locale, slug: course.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/kurse/[slug]">): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = toLocale(raw);
  const course = getCourse(slug);
  if (!course) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: `${course.title[locale]} · ${t("title")}`,
    description: course.summary[locale],
    alternates: {
      canonical: `/${locale}/kurse/${slug}`,
      languages: { de: `/de/kurse/${slug}`, en: `/en/kurse/${slug}` },
    },
  };
}

export default async function CourseRoute({ params }: PageProps<"/[locale]/kurse/[slug]">) {
  const { locale, slug } = await params;
  setRequestLocale(toLocale(locale));
  const course = getCourse(slug);
  if (!course) notFound();
  return <CoursePage course={course} />;
}
