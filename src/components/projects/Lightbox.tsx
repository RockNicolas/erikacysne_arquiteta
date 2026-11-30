"use client";

import Image from "next/image";
import { useEffect, useRef, type KeyboardEvent, type TouchEvent } from "react";
import type { ProjectImage } from "@/content/projects";
import { ui } from "@/content/ui";
import styles from "./Lightbox.module.css";

interface LightboxProps {
  title: string;
  images: ProjectImage[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

/** Usa <dialog> nativo: foco preso e tecla Esc sem biblioteca extra. */
export function Lightbox({ title, images, index, onChange, onClose }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const image = images[index];
  const many = images.length > 1;
  const move = (step: number) => onChange((index + step + images.length) % images.length);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, []);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") move(1);
    if (e.key === "ArrowLeft") move(-1);
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (many && Math.abs(delta) > 40) move(delta < 0 ? 1 : -1);
  };

  return (
    <dialog ref={ref} className={styles.box} aria-label={ui.gallery(title)} onClose={onClose} onKeyDown={onKeyDown}>
      <div className={styles.top}>
        <b>{title}</b>
        <button type="button" className={styles.icon} onClick={onClose} aria-label={ui.close}>✕</button>
      </div>
      <div className={styles.main} onTouchStart={(e) => (touchX.current = e.touches[0].clientX)} onTouchEnd={onTouchEnd}>
        {many && <button type="button" className={`${styles.icon} ${styles.arrow}`} onClick={() => move(-1)} aria-label={ui.previousImage}>‹</button>}
        <div className={styles.picture}>
          <Image key={image.src} src={image.src} alt={image.alt} fill sizes="100vw" />
        </div>
        {many && <button type="button" className={`${styles.icon} ${styles.arrow}`} onClick={() => move(1)} aria-label={ui.nextImage}>›</button>}
      </div>
      {many && (
        <div className={styles.thumbs}>
          {images.map((thumb, i) => (
            <button key={thumb.src} type="button" aria-current={i === index} aria-label={ui.image(i + 1)} onClick={() => onChange(i)}>
              <Image src={thumb.src} alt="" width={96} height={62} />
            </button>
          ))}
        </div>
      )}
    </dialog>
  );
}
