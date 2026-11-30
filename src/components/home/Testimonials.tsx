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
            {testimonials.map((t) => (
              <TestimonialCard key={t.quote} testimonial={t} />
            ))}
            {/* Cópia para o giro contínuo, escondida de leitores de tela. */}
            {testimonials.map((t) => (
              <TestimonialCard key={`copy-${t.quote}`} testimonial={t} duplicate />
            ))}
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
