import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import styles from "./ButtonLink.module.scss";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary";
};

// A link that looks like a button. Use it for actions that lead somewhere.
export function ButtonLink({ variant = "primary", className, ...props }: ButtonLinkProps) {
  return <Link {...props} className={[styles.button, styles[variant], className].filter(Boolean).join(" ")} />;
}
