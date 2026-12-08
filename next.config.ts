import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // Lets every SCSS file write @use "mixins" without relative paths.
  sassOptions: {
    loadPaths: ["src/styles"],
  },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withPayload(withNextIntl(nextConfig), { devBundleServerPackages: false });
