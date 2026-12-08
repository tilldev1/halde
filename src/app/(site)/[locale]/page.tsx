import { getTranslations, setRequestLocale } from "next-intl/server";
import { CourseList } from "@/components/CourseList";
import { Faq } from "@/components/Faq";
import { FirstVisit } from "@/components/FirstVisit";
import { Hero } from "@/components/Hero";
import { OpeningHours } from "@/components/OpeningHours";
import { PriceFinder } from "@/components/PriceFinder";
import { PriceTable } from "@/components/PriceTable";
import { Quote } from "@/components/Quote";
import { Schedule } from "@/components/Schedule";
import { Section } from "@/components/Section";
import { Visit } from "@/components/Visit";
import { toLocale } from "@/i18n/routing";
import { sections } from "@/lib/site";

// The start page follows the questions a first-timer asks, in that order.
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  setRequestLocale(toLocale((await params).locale));
  const tCourses = await getTranslations("courses");
  const tPrices = await getTranslations("prices");

  return (
    <>
      <Hero />
      <FirstVisit />
      <Section id={sections.courses} title={tCourses("title")} intro={tCourses("intro")}>
        <Schedule />
        <CourseList />
      </Section>
      <Section id={sections.prices} title={tPrices("title")} tone="chalk" arc>
        <PriceFinder />
        <PriceTable labelledBy={`${sections.prices}-title`} />
      </Section>
      <Quote />
      <OpeningHours />
      <Visit />
      <Faq />
    </>
  );
}
