import type { ReactNode } from "react";
import styles from "./Field.module.scss";

type FieldProps = {
  id: string;
  label: string;
  optionalLabel?: string;
  error?: string;
  /** The input, select or textarea. Give it the same id, plus aria-invalid and aria-describedby from `fieldA11y`. */
  children: ReactNode;
};

/** Props an input needs so its label and error are announced together. */
export function fieldA11y(id: string, error?: string) {
  return { id, "aria-invalid": Boolean(error), "aria-describedby": error ? `${id}-error` : undefined };
}

// Label, control and error message in one place. The look of every form field comes from here.
export function Field({ id, label, optionalLabel, error, children }: FieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>
        {label} {optionalLabel && <span className={styles.optional}>{optionalLabel}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
