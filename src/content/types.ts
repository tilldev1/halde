import type { Locale } from "@/i18n/routing";

// Text that exists in every language. Payload's localized fields return the same shape.
export type Localized<T = string> = Record<Locale, T>;

export type Weekday = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
