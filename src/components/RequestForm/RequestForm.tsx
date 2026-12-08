"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitRequest, type RequestState } from "@/app/(site)/[locale]/probestunde/actions";
import { Field, fieldA11y } from "@/components/Field";
import styles from "./RequestForm.module.scss";

export type SlotOption = { value: string; label: string };

type Labels = {
  name: string;
  email: string;
  slot: string;
  slotPlaceholder: string;
  message: string;
  optional: string;
  submit: string;
  sending: string;
  errorSummary: string;
  successTitle: string;
  successText: string;
};

type FieldName = "name" | "email" | "slot";

export function RequestForm({
  locale,
  slots,
  labels,
}: {
  locale: string;
  slots: SlotOption[];
  labels: Labels;
}) {
  const [state, action, pending] = useActionState<RequestState, FormData>(submitRequest, { status: "idle" });
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLSelectElement>(null);

  // A link from a course page (?kurs=slug) preselects that course's first date.
  // Read in the browser so the page itself can stay static.
  useEffect(() => {
    const course = new URLSearchParams(window.location.search).get("kurs");
    const match = course && slots.find((slot) => slot.value.startsWith(`${course}|`));
    if (match && slotRef.current && !slotRef.current.value) slotRef.current.value = match.value;
  }, [slots]);

  // Move focus to the error summary or the success message, so keyboard and screen reader users notice.
  useEffect(() => {
    if (state.status === "error") summaryRef.current?.focus();
    if (state.status === "success") successRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} className={styles.success} role="status">
        <h2>{labels.successTitle}</h2>
        <p>{labels.successText}</p>
      </div>
    );
  }

  const error = (field: FieldName) => state.errors?.[field];
  const fields: FieldName[] = ["name", "email", "slot"];

  return (
    <form action={action} className={styles.form} noValidate>
      <input type="hidden" name="locale" value={locale} />

      {state.status === "error" && (
        <div ref={summaryRef} tabIndex={-1} className={styles.summary} role="alert">
          <p>{labels.errorSummary}</p>
          <ul>
            {fields
              .filter((field) => error(field))
              .map((field) => (
                <li key={field}>
                  <a href={`#${field}`}>{error(field)}</a>
                </li>
              ))}
          </ul>
        </div>
      )}

      <Field id="name" label={labels.name} error={error("name")}>
        <input {...fieldA11y("name", error("name"))} name="name" autoComplete="name" required defaultValue={state.values?.name} />
      </Field>

      <Field id="email" label={labels.email} error={error("email")}>
        <input
          {...fieldA11y("email", error("email"))}
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state.values?.email}
        />
      </Field>

      <Field id="slot" label={labels.slot} error={error("slot")}>
        <select ref={slotRef} {...fieldA11y("slot", error("slot"))} name="slot" required defaultValue={state.values?.slot ?? ""}>
          <option value="">{labels.slotPlaceholder}</option>
          {slots.map((slot) => (
            <option key={slot.value} value={slot.value}>
              {slot.label}
            </option>
          ))}
        </select>
      </Field>

      <Field id="message" label={labels.message} optionalLabel={labels.optional}>
        <textarea id="message" name="message" rows={4} defaultValue={state.values?.message} />
      </Field>

      <button type="submit" className={styles.submit} disabled={pending}>
        {pending ? labels.sending : labels.submit}
      </button>
    </form>
  );
}
