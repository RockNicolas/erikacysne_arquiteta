import type { Metadata } from "next";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { projectsPage } from "@/content/projects";
import { whatsappUrl } from "@/content/site";
import { ui } from "@/content/ui";
import styles from "@/components/projects/ProjectsPage.module.css";

export const metadata: Metadata = { title: projectsPage.title, description: projectsPage.intro };

export default function ProjectsPage() {
  return (
    <>
      <div className={styles.head}>
        <h1>{projectsPage.title}</h1>
        <p>{projectsPage.intro}</p>
      </div>
      <ProjectsExplorer />
      <div className={styles.cta}>
        <a className="btn btn-ghost" href={whatsappUrl()} target="_blank" rel="noopener">{ui.likeThis}</a>
      </div>
    </>
  );
}
