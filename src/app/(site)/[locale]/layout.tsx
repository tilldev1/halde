import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SkipLink } from "@/components/SkipLink";
import { routing, toLocale } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";
import { fontVariables } from "@/styles/fonts";
import "@/styles/tokens.css";
import "@/styles/base.css";

// Both languages are built at build time.
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: siteUrl,
    title: t("title"),
    description: t("description"),
    openGraph: {
      siteName: "Halde",
      locale: locale === "de" ? "de_DE" : "en_US",
      type: "website",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: t("title") }],
    },
    alternates: {
      canonical: `/${locale}`,
      languages: { de: "/de", en: "/en", "x-default": "/de" },
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("header");
  // Client components get their texts as props. Only the language switch reads messages in the browser,
  // so only its namespace is sent along instead of every text of the site.
  const { languageSwitch } = await getMessages();

  return (
    <html lang={locale} className={fontVariables}>
      <body>
        <NextIntlClientProvider messages={{ languageSwitch }}>
          <SkipLink target="content" label={t("skipLink")} />
          <Header />
          <main id="content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
