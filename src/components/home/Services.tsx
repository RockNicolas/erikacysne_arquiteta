import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/content/home";
import styles from "./Services.module.css";

export function Services() {
  return (
    <section className={styles.services} id="servicos">
      <Heading className={styles.head} kicker={services.kicker} title={services.title} highlight={services.highlight} />
      <div className={styles.grid}>
        {services.cards.map((card, i) => (
          <article key={card.title} className={styles.card}>
            <Reveal delay={i * 0.08}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </Reveal>
          </article>
        ))}
      </div>
      <Reveal>
        <ul className={styles.partners} aria-label={services.partnersLabel}>
          {services.partners.map((partner) => (
            <li key={partner}>{partner}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
