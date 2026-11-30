import Link from "next/link";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import styles from "./ProjectDetail.module.css";

export function ProjectPager({ slug }: { slug: string }) {
  const i = projects.findIndex((p) => p.slug === slug);
  const previous = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  return (
    <nav className={styles.pager}>
      <Link href={`/projetos/${previous.slug}`}>
        <small>{ui.previousProject}</small>
        {previous.title}
      </Link>
      <Link href={`/projetos/${next.slug}`}>
        <small>{ui.nextProject}</small>
        {next.title}
      </Link>
    </nav>
  );
}
