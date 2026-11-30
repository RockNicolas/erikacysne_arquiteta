import Image from "next/image";
import Link from "next/link";
import { hero } from "@/content/home";
import { whatsappUrl } from "@/content/site";
import { ui } from "@/content/ui";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} id="topo">
      <div className={styles.bg}>
        <Image src={hero.image} alt="" fill sizes="(max-width: 980px) 220vw, 100vw" loading="eager" fetchPriority="high" />
      </div>
      <div className={styles.shade} />
      <div className={styles.content}>
        <p className={`kicker ${styles.rise}`}>{hero.kicker}</p>
        <h1 className={styles.title}>
          <span className={styles.rise}>{hero.title}</span>
          <span className={styles.rise}>
            <em>{hero.highlight}</em>
          </span>
        </h1>
        <p className={`${styles.lead} ${styles.rise}`}>{hero.lead}</p>
        <div className={`${styles.ctas} ${styles.rise}`}>
          <Link className="btn" href="#projetos">{hero.primary}</Link>
          <a className="btn btn-ghost" href={whatsappUrl()} target="_blank" rel="noopener">{hero.secondary}</a>
        </div>
      </div>
      <div className={styles.cue} aria-hidden="true">
        <span />
        {ui.scroll}
      </div>
    </section>
  );
}
