import type { GlobalAfterChangeHook } from "payload";

/**
 * After an edit in the admin, rebuild the static pages that show the data.
 * Skipped while seeding, which runs during the build. next/cache is imported lazily,
 * so the Payload CLI can load the config outside of Next.js.
 */
export const revalidateSite: GlobalAfterChangeHook = async ({ doc, context }) => {
  if (context.skipRevalidate) return doc;
  const { revalidatePath } = await import("next/cache");
  revalidatePath("/", "layout");
  return doc;
};
