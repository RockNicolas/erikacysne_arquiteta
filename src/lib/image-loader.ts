import type { ImageLoaderProps } from "next/image";
import widths from "./image-widths.json";

/** Aponta o next/image para os arquivos WebP gerados por `npm run images`. */
export default function imageLoader({ src, width }: ImageLoaderProps): string {
  const size = widths.find((w) => w >= width) ?? widths[widths.length - 1];
  return `/images/${src}-${size}.webp`;
}
