import styles from "./SkipLink.module.scss";

type SkipLinkProps = { target: string; label: string };

// First element on every page. Visible only when it has keyboard focus.
export function SkipLink({ target, label }: SkipLinkProps) {
  return (
    <a href={`#${target}`} className={styles.skipLink}>
      {label}
    </a>
  );
}
