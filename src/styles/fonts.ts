import { Atkinson_Hyperlegible_Next, Bricolage_Grotesque } from "next/font/google";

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

export const fontVariables = `${display.variable} ${text.variable}`;
