"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ui } from "@/content/ui";
import { readOrigin } from "@/lib/origin";
import styles from "./ProjectDetail.module.css";

const subscribe = () => () => {};

export function BackLink() {
  const homeSlug = useSyncExternalStore(subscribe, readOrigin, () => "");
  return (
    <Link href={homeSlug ? `/#destaque-${homeSlug}` : "/projetos"} className={styles.back}>
      {homeSlug ? ui.backToHome : ui.backToProjects}
    </Link>
  );
}
