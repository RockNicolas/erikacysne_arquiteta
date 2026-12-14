"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { categories, projects, projectsPage, rooms, type Category, type ProjectImage, type Room } from "@/content/projects";
import { Gallery } from "./Gallery";
import { ProjectCard } from "./ProjectCard";
import styles from "./ProjectsPage.module.css";

/** "todos": um cartão por ambiente; "destaques": apartamentos e residências completos; ou um grupo. */
type Tab = string;

interface Group {
  id: Tab;
  label: string;
  images: ProjectImage[];
}

const filters = (Object.keys(categories) as Category[]).map((id) => ({ id, label: projectsPage.tabs[id] }));

function labelOf(category: Category, room?: Room) {
  return room && (rooms[category] as Partial<Record<Room, string>>)[room];
}


const isFacade = (id: Tab) => id === "fachada" || id === "fachadas";

/** Nenhuma foto leva legenda repetida; nas fachadas, "place" separa os lugares. */
function imagesOf(category: Category, match: (image: ProjectImage) => boolean) {
  return projects
    .filter((p) => p.category === category)
    .flatMap((p) => p.images.filter(match).map((i) => ({ ...i, place: p.title, caption: undefined })));
}

/** A categoria e o ambiente ficam no endereço, para o "voltar" do celular funcionar. */
export function ProjectsExplorer() {
  return (
    <Suspense fallback={<Explorer query="" />}>
      <FromUrl />
    </Suspense>
  );
}

function FromUrl() {
  return <Explorer query={useSearchParams().toString()} />;
}

function Explorer({ query }: { query: string }) {
  const params = new URLSearchParams(query);
  const asked = params.get("tipo") ?? "";
  const filter: Category = Object.hasOwn(categories, asked) ? (asked as Category) : "residencial";
  const tab: Tab = params.get("ambiente") ?? "todos";
  const [menuOpen, setMenuOpen] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const scrollTo = useRef<number | null>(null);
  const listY = useRef<number | null>(null);

  /** Entrar em um ambiente cria um passo no histórico; as demais trocas só atualizam o endereço. */
  function go(nextFilter: Category, nextTab: Tab) {
    setMenuOpen(false);
    if (nextFilter === filter && nextTab === tab) return;
    // Voltar para "Todos" desfaz o passo criado ao entrar.
    if (nextFilter === filter && nextTab === "todos" && listY.current !== null) return window.history.back();

    const next = new URLSearchParams();
    if (nextFilter !== "residencial") next.set("tipo", nextFilter);
    if (nextTab !== "todos") next.set("ambiente", nextTab);
    const url = next.size ? `?${next}` : window.location.pathname;

    if (nextTab !== "todos" && top.current) {
      // O ambiente abre do começo, logo abaixo do topo do site.
      const start = top.current.getBoundingClientRect().top + window.scrollY - 90;
      scrollTo.current = Math.min(window.scrollY, start);
    }
    if (tab === "todos" && nextTab !== "todos") {
      listY.current = window.scrollY;
      window.history.pushState(null, "", url);
    } else {
      if (nextFilter !== filter) listY.current = null;
      window.history.replaceState(null, "", url);
    }
  }

  useEffect(() => {
    const back = () => {
      scrollTo.current = listY.current;
      listY.current = null;
      setMenuOpen(false);
    };
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);

  useLayoutEffect(() => {
    if (scrollTo.current === null) return;
    window.scrollTo({ top: scrollTo.current, behavior: "instant" });
    scrollTo.current = null;
  }, [query]);

  const inCategory = projects.filter((p) => p.category === filter);
  const highlights = inCategory.filter((p) => p.highlight);
  // Comerciais e Amostras abrem na lista de projetos; nas outras abas as fotos entram avulsas.
  const byProject = filter === "comercial" || filter === "mostras";
  const showCards = (byProject && tab === "todos") || tab === "destaques";

  const roomTabs = (Object.keys(rooms[filter]) as Room[])
    .map((id) => ({ id: id as Tab, label: labelOf(filter, id)!, images: imagesOf(filter, (i) => !!i.rooms?.includes(id)) }));
  // Fotos sem aba de ambiente (banheiro, home office...) ganham um cartão pelo nome da legenda.
  const loose = inCategory.flatMap((p) => p.images).filter((i) => !i.rooms && i.caption);
  const extras: Group[] = [...new Set(loose.map((i) => i.caption!))]
    .map((label) => ({ id: label, label, images: imagesOf(filter, (i) => !i.rooms && i.caption === label) }));
  const groups = [...roomTabs, ...extras];
  const active = groups.find((group) => group.id === tab);

  // Um cartão por ambiente; abas com exatamente as mesmas fotos aparecem uma vez só.
  const seen = new Set<string>();
  const used = new Set<string>();
  const cards = groups.flatMap((group) => {
    const key = group.images.map((i) => i.src).join();
    if (!key || seen.has(key)) return [];
    seen.add(key);
    const cover = group.images.find((i) => !used.has(i.src)) ?? group.images[0];
    used.add(cover.src);
    return [{ ...group, cover }];
  });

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
            onClick={() => go(f.id, "todos")}
          >
            {f.label}
          </button>
        ))}
      </div>
      {subTabs.length > 0 && (
        <div className={styles.rooms} ref={top}>
          {/* No celular a lista fica recolhida neste botão; no computador ela aparece sempre. */}
          <button type="button" className={styles.picker} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <small>{projectsPage.roomName}</small>
            <b>{active?.label ?? subTabs.find((t) => t.id === tab)?.label}</b>
          </button>
          <div className={`${styles.list} ${menuOpen ? styles.open : ""}`} role="group" aria-label={projectsPage.roomLabel}>
            {subTabs.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={tab === t.id}
                onClick={() => go(filter, t.id)}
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
      ) : tab === "todos" ? (
        <div className={styles.grid} key={filter}>
          {cards.map((card) => (
            <div key={card.id} className={styles.card}>
              <button type="button" className={`${styles.link} ${styles.group}`} onClick={() => go(filter, card.id)}>
                <Image src={card.cover.src} alt={card.cover.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 980px) 50vw, 33vw" />
                <span className={styles.info}>
                  <span>
                    <b>{card.label}</b>
                    <small>{card.images.length === 1 ? "1 foto" : `${card.images.length} fotos`}</small>
                  </span>
                </span>
              </button>
            </div>
          ))}
        </div>
      ) : !active || active.images.length === 0 ? (
        <p className={styles.empty}>{projectsPage.emptyRoom}</p>
      ) : (
        <div className={styles.photos} key={`${filter}-${tab}`}>
          {isFacade(active.id) ? (
            [...new Set(active.images.map((i) => (i as ProjectImage & { place: string }).place))].map((place) => (
              <section key={place}>
                <h2 className={styles.place}>{place}</h2>
                <Gallery title={place} images={active.images.filter((i) => (i as ProjectImage & { place: string }).place === place)} />
              </section>
            ))
          ) : (
            <Gallery title={active.label} images={active.images} />
          )}
        </div>
      )}
    </>
  );
}
