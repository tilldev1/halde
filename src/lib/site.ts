// Site-wide settings that are not design tokens.

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = new URL(productionHost ? `https://${productionHost}` : "http://localhost:3000");

export const links = {
  github: "https://github.com/tilldev1/halde",
  designer: "https://gooddesignco.de",
  imprint: "https://gooddesignco.de/impressum",
  privacy: "https://gooddesignco.de/datenschutz",
};

// Section anchors on the start page. The sections arrive in step 3.
export const sections = {
  firstVisit: "first-visit",
  courses: "courses",
  prices: "prices",
  visit: "getting-here",
} as const;
