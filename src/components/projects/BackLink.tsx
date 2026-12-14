"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ui } from "@/content/ui";
import { readOrigin } from "@/lib/origin";
import styles from "./ProjectDetail.module.css";

const subscribe = () => () => {};

/** Volta para a mesma categoria do projeto. */
export function BackLink({ category }: { category: string }) {
  const homeSlug = useSyncExternalStore(subscribe, readOrigin, () => "");
  return (
    <Link href={homeSlug ? `/#destaque-${homeSlug}` : category === "residencial" ? "/projetos" : `/projetos?tipo=${category}`} className={styles.back}>
      {homeSlug ? ui.backToHome : ui.backToProjects}
    </Link>
  );
}
