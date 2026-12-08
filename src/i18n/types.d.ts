import type { routing } from "./routing";
import type messages from "./messages/de.json";

// Lets TypeScript check message keys and locales.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
