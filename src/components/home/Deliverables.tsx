import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { deliverables } from "@/content/home";
import styles from "./Deliverables.module.css";

export function Deliverables() {
  return (
    <section className={styles.deliver}>
      <div className={styles.image}>
        <Image src={deliverables.image.src} alt={deliverables.image.alt} fill sizes="(max-width: 980px) 140vw, 70vw" />
      </div>
      <div className={styles.text}>
        <Reveal>
          <p className="kicker">{deliverables.kicker}</p>
          <h2 className="h2">
            {deliverables.title} <em>{deliverables.highlight}</em>
          </h2>
        </Reveal>
        <ul>
          {deliverables.items.map((item, i) => (
            <li key={item}>
              <Reveal from="right" delay={i * 0.08}>{item}</Reveal>
            </li>
          ))}
        </ul>
        <Reveal>
          <p className={styles.note}>{deliverables.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
