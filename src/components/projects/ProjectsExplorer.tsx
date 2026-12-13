"use client";

import { useState } from "react";
import { categories, projects, projectsPage, rooms, type Category, type ProjectImage, type Room } from "@/content/projects";
import { Gallery } from "./Gallery";
import { ProjectCard } from "./ProjectCard";
import styles from "./ProjectsPage.module.css";

/** "todos": fotos avulsas; "destaques": apartamentos e residências completos; ou um ambiente. */
type Tab = Room | "todos" | "destaques";

const filters = (Object.keys(categories) as Category[]).map((id) => ({ id, label: projectsPage.tabs[id] }));

function labelOf(category: Category, room?: Room) {
  return room && (rooms[category] as Partial<Record<Room, string>>)[room];
}

/** Nas fachadas a legenda é o nome do lugar; nas demais abas, o do ambiente, sem cliente. */
function captionOf(category: Category, place: string, image: ProjectImage, room?: Room) {
  if (room === "fachada" || room === "fachadas") return place;
  return room ? labelOf(category, room) : (image.caption ?? labelOf(category, image.rooms?.[0]));
}

function imagesOf(category: Category, room?: Room) {
  return projects
    .filter((p) => p.category === category)
    .flatMap((p) =>
      p.images
        .filter((i) => !room || i.rooms?.includes(room))
        .map((i) => ({ ...i, caption: captionOf(category, p.title, i, room) })),
    );
}

export function ProjectsExplorer() {
  const [filter, setFilter] = useState<Category>("residencial");
  const [tab, setTab] = useState<Tab>("todos");
  const [menuOpen, setMenuOpen] = useState(false);

  const inCategory = projects.filter((p) => p.category === filter);
  const highlights = inCategory.filter((p) => p.highlight);
  // Comerciais e Amostras abrem na lista de projetos; nas outras abas as fotos entram avulsas.
  const byProject = filter === "comercial" || filter === "mostras";
  const showCards = (byProject && tab === "todos") || tab === "destaques";

  const roomTabs = (Object.entries(rooms[filter]) as [Room, string][])
    .map(([id, label]) => ({ id, label, images: imagesOf(filter, id) }));
  const activeRoom = roomTabs.find((room) => room.id === tab);

  const subTabs: { id: Tab; label: string }[] = [
    { id: "todos", label: projectsPage.allRooms },
    ...(highlights.length > 0 ? [{ id: "destaques" as const, label: projectsPage.highlights }] : []),
    ...roomTabs,
  ];

  return (
    <>
      <div className={styles.tabs} role="group" aria-label={projectsPage.filterLabel}>
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => {
              setFilter(f.id);
              setTab("todos");
              setMenuOpen(false);
            }}
          >
            {f.label}
          </button>
        ))}
      </div>
      {subTabs.length > 0 && (
        <div className={styles.rooms}>
          {/* No celular a lista fica recolhida neste botão; no computador ela aparece sempre. */}
          <button type="button" className={styles.picker} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <small>{projectsPage.roomName}</small>
            <b>{subTabs.find((t) => t.id === tab)?.label}</b>
          </button>
          <div className={`${styles.list} ${menuOpen ? styles.open : ""}`} role="group" aria-label={projectsPage.roomLabel}>
            {subTabs.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={tab === t.id}
                onClick={() => {
                  setTab(t.id);
                  setMenuOpen(false);
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      )}
      {showCards ? (
        <div className={styles.grid} key={`${filter}-${tab}`}>
          {(tab === "destaques" ? highlights : inCategory).map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      ) : activeRoom && activeRoom.images.length === 0 ? (
        <p className={styles.empty}>{projectsPage.emptyRoom}</p>
      ) : (
        <div className={styles.photos} key={`${filter}-${tab}`}>
          <Gallery title={activeRoom?.label ?? projectsPage.tabs[filter]} images={activeRoom?.images ?? imagesOf(filter)} />
        </div>
      )}
    </>
  );
}
