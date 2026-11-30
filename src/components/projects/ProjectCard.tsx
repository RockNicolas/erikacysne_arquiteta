import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { categories, type Project } from "@/content/projects";
import { ui } from "@/content/ui";
import { rememberOrigin } from "@/lib/origin";
import styles from "./ProjectsPage.module.css";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cover = project.images[0];
  return (
    <Reveal className={`${styles.card} ${index % 5 === 0 ? styles.wide : ""}`} from="zoom" delay={(index % 3) * 0.12}>
      <Link href={`/projetos/${project.slug}`} className={styles.link} onClick={() => rememberOrigin()}>
        <Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 600px) 140vw, (max-width: 980px) 80vw, 66vw" loading={index < 2 ? "eager" : "lazy"} />
        {project.images.length > 1 && <span className={styles.count}>{ui.images(project.images.length)}</span>}
        <span className={styles.info}>
          <span>
            <b>{project.title}</b>
            <small>{categories[project.category]}</small>
          </span>
          <span className={styles.more}>{ui.viewProject}</span>
        </span>
      </Link>
    </Reveal>
  );
}
