import Image from "next/image";
import { marquee } from "@/content/home";
import styles from "./Marquee.module.css";

export function Marquee() {
  return (
    <section className={styles.marquee} aria-label={marquee.label}>
      <div className={styles.track}>
        {[0, 1, 2, 3].flatMap(() => marquee.images).map((src, i) => (
          <div key={`${src}-${i}`} className={styles.item}>
            <Image src={src} alt="" fill sizes="(max-width: 600px) 384px, 640px" />
          </div>
        ))}
      </div>
    </section>
  );
}
