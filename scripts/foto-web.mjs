// Converte le foto originali in WebP per il web, senza toccare gli originali.
// Uso: node scripts/foto-web.mjs <cartella-originali> [cartella-uscita]
// Per ogni foto crea tre misure: 2000 px (schermi grandi), 1200 px (tablet) e 640 px (telefono).
import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const [src, out = "public/foto"] = process.argv.slice(2);
if (!src) {
  console.error("Uso: node scripts/foto-web.mjs <cartella-originali> [cartella-uscita]");
  process.exit(1);
}
const WIDTHS = [2000, 1200, 640];
const EXT = /\.(jpe?g|png|tiff?|webp|heic)$/i;

const slug = (name) =>
  name
    .replace(EXT, "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

await mkdir(out, { recursive: true });
let count = 0;
for (const file of await readdir(src)) {
  if (!EXT.test(file) || file.startsWith(".")) continue;
  const input = path.join(src, file);
  if (!(await stat(input)).isFile()) continue;
  const base = slug(file);
  const { width = 0 } = await sharp(input).metadata();
  for (const w of WIDTHS) {
    if (w !== WIDTHS[0] && w !== WIDTHS[WIDTHS.length - 1] && width && width <= w) continue;
    const name = w === WIDTHS[0] ? `${base}.webp` : `${base}-${w}.webp`;
    await sharp(input)
      .rotate()
      .resize({ width: Math.min(w, width || w), withoutEnlargement: true })
      .webp({ quality: 78, effort: 5 })
      .toFile(path.join(out, name));
  }
  count++;
  console.log("ok", file, "→", base);
}
console.log(`${count} foto convertite in ${out}`);

// Elenco delle misure disponibili per ogni foto, letto dal sito per il srcset.
const sizes = {};
for (const file of (await readdir(out)).sort()) {
  if (!file.endsWith(".webp")) continue;
  const m = file.match(/^(.*?)(?:-(\d+))?\.webp$/);
  const { width = 0, height = 0 } = await sharp(path.join(out, file)).metadata();
  const entry = (sizes[m[1]] ??= { widths: [], width: 0, height: 0 });
  entry.widths.push(width);
  if (!m[2]) Object.assign(entry, { width, height });
}
for (const e of Object.values(sizes)) e.widths = [...new Set(e.widths)].sort((a, b) => a - b);
const { writeFile } = await import("node:fs/promises");
await writeFile("src/content/foto-misure.json", JSON.stringify(sizes, null, 1) + "\n");
console.log("misure scritte in src/content/foto-misure.json");
