import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Halde",
  description:
    "Halde ist eine erfundene Boulderhalle im Wedding. Die Website entsteht gerade.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
