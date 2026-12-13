"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import type { ProjectImage } from "@/content/projects";
import { ui } from "@/content/ui";
import { Lightbox } from "./Lightbox";
import styles from "./ProjectDetail.module.css";

export function Gallery({ title, images }: { title: string; images: ProjectImage[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <div className={styles.gallery}>
        {images.map((image, i) => (
          <Reveal key={image.src} className={styles.frame} from="zoom">
          <button type="button" className={styles.shot} onClick={() => setOpen(i)} aria-label={`${ui.enlarge(i + 1)}: ${image.alt}`}>
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              // Fotos quadradas ficam inteiras, sem o corte 3:2 das demais.
              style={Math.abs(image.width - image.height) < 10 ? { aspectRatio: "1" } : undefined}
              sizes={i === 0 ? "(max-width: 1200px) 100vw, 1200px" : "(max-width: 700px) 100vw, 600px"}
              loading={i === 0 ? "eager" : "lazy"}
            />
            {image.caption && <span className={styles.caption}>{image.caption}</span>}
          </button>
          </Reveal>
        ))}
      </div>
      {open !== null && <Lightbox title={title} images={images} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
