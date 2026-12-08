import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { siteUrl } from "@/lib/site";
import { fontVariables } from "@/styles/fonts";
import "@/styles/tokens.css";
import "@/styles/base.css";

// /system is English only and lives outside the language routes.
export const metadata: Metadata = {
  metadataBase: siteUrl,
  robots: { index: false, follow: false },
};

export default function SystemLayout({ children }: { children: React.ReactNode }) {
  setRequestLocale("en");
  return (
    <html lang="en" className={fontVariables}>
      <body>
        {/* Components on /system link into the English site, so they need the English locale. */}
        <NextIntlClientProvider locale="en">{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
