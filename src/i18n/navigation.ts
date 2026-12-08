import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Locale-aware versions of Link and the navigation hooks.
export const { Link, usePathname, getPathname } = createNavigation(routing);
