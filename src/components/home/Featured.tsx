import Link from "next/link";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { featured } from "@/content/home";
import { ui } from "@/content/ui";
import { FeaturedGrid } from "./FeaturedGrid";
import styles from "./Featured.module.css";

export function Featured() {
  const { interiors, exteriors } = featured;
  return (
    <section className={styles.work} id="projetos">
      <Heading className={styles.head} kicker={featured.kicker} title={interiors.title} highlight={interiors.highlight} />
      <FeaturedGrid items={interiors.items} variant="interiors" />
      <Heading className={`${styles.head} ${styles.second}`} title={exteriors.title} highlight={exteriors.highlight} />
      <FeaturedGrid items={exteriors.items} variant="exteriors" />
      <Reveal className={styles.all}>
        <Link className="btn btn-ghost" href="/projetos">{ui.allProjects}</Link>
      </Reveal>
    </section>
  );
}
