// Converte assets/originals/* em WebP responsivo dentro de public/images.
import { mkdir, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const input = path.join(root, "assets/originals");
const output = path.join(root, "public/images");
const widths = JSON.parse(await readFile(path.join(root, "src/lib/image-widths.json"), "utf8"));

await mkdir(output, { recursive: true });
const files = (await readdir(input)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));

for (const file of files) {
  const name = path.parse(file).name;
  const source = path.join(input, file);
  const { width: original } = await sharp(source).metadata();
  await Promise.all(
    widths.map((width) => {
      // Fotos pequenas são ampliadas no máximo 2x (Lanczos), com leve nitidez.
      const target = Math.min(width, original * 2);
      const image = sharp(source).rotate().resize({ width: target, kernel: "lanczos3" });
      if (target > original) image.sharpen({ sigma: 0.8 });
      return image
        .webp({ quality: 88, smartSubsample: true })
        .toFile(path.join(output, `${name}-${width}.webp`));
    }),
  );
}
console.log(`${files.length} imagens convertidas em ${widths.length} larguras.`);
