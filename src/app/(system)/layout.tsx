import type { Metadata } from "next";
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
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
