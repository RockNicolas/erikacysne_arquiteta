"use client";

import { useState } from "react";
import { categories, projects, projectsPage, type Category } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";
import styles from "./ProjectsPage.module.css";

type Filter = Category | "todos";

const filters: { id: Filter; label: string; count: number }[] = [
  { id: "todos", label: projectsPage.all, count: projects.length },
  ...(Object.keys(categories) as Category[]).map((id) => ({
    id,
    label: categories[id],
    count: projects.filter((p) => p.category === id).length,
  })),
];

export function ProjectsExplorer() {
  const [filter, setFilter] = useState<Filter>("todos");
  const visible = filter === "todos" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className={styles.tabs} role="group" aria-label={projectsPage.filterLabel}>
        {filters.map((f) => (
          <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
            {f.label}
            <sup>{f.count}</sup>
          </button>
        ))}
      </div>
      <div className={styles.grid} key={filter}>
        {visible.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </>
  );
}
