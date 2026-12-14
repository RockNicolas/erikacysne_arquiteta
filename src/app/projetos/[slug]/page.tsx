import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/projects/BackLink";
import { Gallery } from "@/components/projects/Gallery";
import { ProjectPager } from "@/components/projects/ProjectPager";
import { categories, getProject, projects } from "@/content/projects";
import { whatsappUrl } from "@/content/site";
import { ui } from "@/content/ui";
import styles from "@/components/projects/ProjectDetail.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return { title: project.title, description: project.images[0].alt };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <article className={styles.page}>
      <header className={styles.head}>
        <BackLink category={project.category} />
        <p className="kicker">{categories[project.category]}</p>
        <h1>{project.title}</h1>
        {project.description && <p className={styles.count}>{project.description}</p>}
        <p className={styles.count}>{ui.images(project.images.length)}</p>
      </header>
      <Gallery title={project.title} images={project.images} />
      <div className={styles.cta}>
        <a className="btn" href={whatsappUrl(ui.message(project.title))} target="_blank" rel="noopener">{ui.likeThis}</a>
      </div>
      <ProjectPager slug={project.slug} />
    </article>
  );
}
