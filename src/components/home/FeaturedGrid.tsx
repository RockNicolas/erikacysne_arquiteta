import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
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
      {items.map((item) => (
        <Reveal key={item.slug} className={styles.cell}>
          <Link href={`/projetos/${item.slug}`} className={styles.tile}>
            <Image src={item.image} alt={item.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 980px) 50vw, 45vw" />
            <span>{item.label}</span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
