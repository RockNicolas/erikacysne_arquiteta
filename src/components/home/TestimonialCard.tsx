import type { Testimonial } from "@/content/testimonials";
import styles from "./Testimonials.module.css";

export function TestimonialCard({ testimonial, duplicate }: { testimonial: Testimonial; duplicate?: boolean }) {
  return (
    <figure className={`${styles.card} ${duplicate ? styles.duplicate : ""}`} aria-hidden={duplicate || undefined}>
      <span className={styles.mark} aria-hidden="true">“</span>
      <blockquote>{testimonial.quote}</blockquote>
      <figcaption>
        <b>{testimonial.author}</b>
        <span>{testimonial.context}</span>
      </figcaption>
    </figure>
  );
}
