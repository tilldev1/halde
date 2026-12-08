"use server";

import { getTranslations } from "next-intl/server";
import { toLocale } from "@/i18n/routing";

export type RequestState = {
  status: "idle" | "error" | "success";
  errors?: Partial<Record<"name" | "email" | "slot", string>>;
  values?: { name: string; email: string; slot: string; message: string };
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Checks the request on the server. This is a demo: nothing is sent and nothing is stored.
 * It runs as a Server Action, so the form also works without JavaScript.
 */
export async function submitRequest(_previous: RequestState, formData: FormData): Promise<RequestState> {
  const locale = toLocale(String(formData.get("locale") ?? ""));
  const t = await getTranslations({ locale, namespace: "request.errors" });

  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    slot: String(formData.get("slot") ?? ""),
    message: String(formData.get("message") ?? "").trim(),
  };

  const errors: RequestState["errors"] = {};
  if (!values.name) errors.name = t("name");
  if (!emailPattern.test(values.email)) errors.email = t("email");
  if (!values.slot) errors.slot = t("slot");

  if (Object.keys(errors).length > 0) return { status: "error", errors, values };
  return { status: "success" };
}
