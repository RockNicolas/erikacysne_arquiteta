import { Monogram } from "@/components/ui/Monogram";
import { site } from "@/content/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.foot}>
      <Monogram />
      <p>{site.copyright}</p>
      <p>{site.city}</p>
    </footer>
  );
}
