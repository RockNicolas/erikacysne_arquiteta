import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials, testimonialsSection as section } from "@/content/testimonials";
import { TestimonialCard } from "./TestimonialCard";
import styles from "./Testimonials.module.css";

export function Testimonials() {
  return (
    <section className={styles.section} aria-label={section.label}>
      <Heading className={styles.head} kicker={section.kicker} title={section.title} highlight={section.highlight} />
      <Reveal>
        <div className={styles.viewport} tabIndex={0}>
          <div className={styles.track}>
            {/* 4 voltas da lista: metade da faixa cobre até telas ultrawide, sem buraco no loop.
                Só a primeira é lida por leitores de tela. */}
            {[0, 1, 2, 3].map((round) =>
              testimonials.map((t) => <TestimonialCard key={`${round}-${t.quote}`} testimonial={t} duplicate={round > 0} />),
            )}
          </div>
        </div>
      </Reveal>
      <Reveal>
        <p className={styles.closing}>
          {section.closing}
          <span>{section.closingAuthor}</span>
        </p>
      </Reveal>
    </section>
  );
}
