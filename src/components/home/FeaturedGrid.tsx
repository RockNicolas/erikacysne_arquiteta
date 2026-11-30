"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { rememberOrigin } from "@/lib/origin";
import styles from "./Featured.module.css";

interface Item {
  slug: string;
  image: string;
  label: string;
  alt: string;
}

export function FeaturedGrid({ items, variant }: { items: Item[]; variant: "interiors" | "exteriors" }) {
  return (
    <div className={`${styles.grid} ${styles[variant]}`}>
      {items.map((item, i) => (
        <Reveal key={item.slug} className={styles.cell} from="zoom" delay={(i % 4) * 0.12}>
          <Link id={`destaque-${item.slug}`} href={`/projetos/${item.slug}`} className={styles.tile} onClick={() => rememberOrigin(item.slug)}>
            <Image src={item.image} alt={item.alt} fill sizes="(max-width: 600px) 120vw, (max-width: 980px) 70vw, 60vw" />
            <span>{item.label}</span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
