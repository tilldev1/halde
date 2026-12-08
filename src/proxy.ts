import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Sends "/" to "/de" or "/en" based on the browser language, and keeps the chosen language in a cookie.
export default createMiddleware(routing);

export const config = {
  // Everything except files, Next.js internals and the English-only /system page.
  matcher: ["/((?!api|_next|_vercel|system|.*\\..*).*)"],
};
