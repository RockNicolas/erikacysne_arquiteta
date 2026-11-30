import { DrawLine } from "@/components/ui/DrawLine";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { process } from "@/content/home";
import styles from "./Process.module.css";

export function Process() {
  return (
    <section className={styles.process} id="processo">
      <Heading className={styles.head} kicker={process.kicker} title={process.title} highlight={process.highlight} />
      <ol className={styles.steps}>
        <DrawLine className={styles.line} />
        {process.steps.map((step, i) => (
          <li key={step.title}>
            <Reveal className={styles.step} delay={i * 0.12}>
              <span className={styles.dot} />
              <h3>{step.title}</h3>
              <span className={styles.duration}>{step.duration}</span>
              <p>{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
