import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { about } from "@/content/home";
import styles from "./About.module.css";

export function About() {
  return (
    <section className={styles.about} id="sobre">
      <Reveal className={styles.photo} from="left">
        <Image src={about.image.src} alt={about.image.alt} width={about.image.width} height={about.image.height} sizes="(max-width: 980px) 380px, 460px" />
        <div className={styles.frame} aria-hidden="true" />
      </Reveal>
      <div className={styles.text}>
        <Reveal>
          <p className="kicker">{about.kicker}</p>
          <h2 className="h2">
            {about.title} <em>{about.highlight}</em>
          </h2>
        </Reveal>
        {about.paragraphs.map((p) => (
          <Reveal key={p} from="right">
            <p>{p}</p>
          </Reveal>
        ))}
        <Reveal>
          <p className={styles.sign}>{about.signature}</p>
        </Reveal>
      </div>
    </section>
  );
}
