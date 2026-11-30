import { Reveal } from "@/components/ui/Reveal";
import { facts } from "@/content/home";
import styles from "./Facts.module.css";

export function Facts() {
  return (
    <section className={styles.facts}>
      {facts.map((fact, i) => (
        <div key={fact.value} className={styles.cell}>
          <Reveal className={styles.fact} delay={i * 0.08}>
            <b>{fact.value}</b>
            <span>
              {fact.label[0]}
              <br />
              {fact.label[1]}
            </span>
          </Reveal>
        </div>
      ))}
    </section>
  );
}
