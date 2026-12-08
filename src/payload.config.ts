import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { buildConfig } from "payload";
import { migrations } from "./migrations";
import { Users } from "./payload/collections/Users";
import { OpeningHours } from "./payload/globals/OpeningHours";
import { Prices } from "./payload/globals/Prices";
import { seedGlobals } from "./payload/seed";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const databaseUrl = process.env.DATABASE_URL ?? "";

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: " · Halde" },
  },
  collections: [Users],
  globals: [OpeningHours, Prices],
  // Uses PAYLOAD_SECRET when set. Otherwise it is derived from the database URL, which is just as secret,
  // so the Vercel and Neon integration needs no extra key.
  secret: process.env.PAYLOAD_SECRET || createHash("sha256").update(`halde:${databaseUrl}`).digest("hex"),
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  db: postgresAdapter({
    pool: { connectionString: databaseUrl },
    // In production the schema comes from versioned migrations in src/migrations, run on start.
    prodMigrations: migrations,
  }),
  localization: {
    locales: [
      { code: "de", label: "Deutsch" },
      { code: "en", label: "English" },
    ],
    defaultLocale: "de",
    fallback: true,
  },
  i18n: { fallbackLanguage: "de" },
  onInit: async (payload) => {
    await seedGlobals(payload);
  },
});
