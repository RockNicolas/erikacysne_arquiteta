import type { Testimonial } from "@/content/testimonials";
import { Stars } from "@/components/ui/Stars";
import styles from "./Testimonials.module.css";

export function TestimonialCard({ testimonial, duplicate }: { testimonial: Testimonial; duplicate?: boolean }) {
  return (
    <figure className={styles.card} aria-hidden={duplicate || undefined}>
      <Stars />
      <blockquote>{testimonial.quote}</blockquote>
      <figcaption>
        <b>{testimonial.author}</b>
        <span>{testimonial.context}</span>
      </figcaption>
    </figure>
  );
}
