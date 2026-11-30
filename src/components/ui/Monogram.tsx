import { site } from "@/content/site";
import styles from "./Monogram.module.css";

export function Monogram() {
  return (
    <span className={styles.mono} aria-hidden="true">
      <span>{site.monogram}</span>
    </span>
  );
}
