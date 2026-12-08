import type { MetadataRoute } from "next";
import { getCourses } from "@/content/queries";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";

// Every page in both languages, with the other language as alternate.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/probestunde", ...getCourses().map((course) => `/kurse/${course.slug}`)];
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: new URL(`/${locale}${path}`, siteUrl).toString(),
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, new URL(`/${l}${path}`, siteUrl).toString()])),
      },
    })),
  );
}
