import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Bricolage_Grotesque } from "next/font/google";
import "@/styles/tokens.css";
import "@/styles/base.css";

// Fonts are downloaded at build time and served from this site. No requests to Google.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const text = Atkinson_Hyperlegible_Next({
  subsets: ["latin", "latin-ext"],
  variable: "--font-atkinson",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Halde",
  description:
    "Halde ist eine erfundene Boulderhalle im Wedding. Die Website entsteht gerade.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
