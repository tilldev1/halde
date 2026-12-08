import type { CollectionConfig } from "payload";

// People who can log in to the admin. The first user is created on /admin.
export const Users: CollectionConfig = {
  slug: "users",
  admin: { useAsTitle: "email" },
  auth: true,
  fields: [],
};
