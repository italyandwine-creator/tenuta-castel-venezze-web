import { cacheLife, cacheTag } from "next/cache";
import { client, sanityImageSize, sanityImageUrl } from "@/sanity/client";
import { defaultContent } from "./default";
import { defaultNews, defaultOfferte } from "./extra";
import misure from "./foto-misure.json";
import type { Evento, Foto, Menu, News, Offerta, SiteContent, Unit } from "./types";

type Misure = Record<string, { widths: number[]; width: number; height: number }>;
type SanityFoto = { asset?: { _ref?: string }; alt?: string } | null;

/** Aggiunge alla foto le misure WebP pronte (telefono, tablet, schermo grande). */
export function withSizes(f: Foto): Foto {
  const m = f.src.match(/^\/foto\/(.+)\.webp$/);
  const info = m ? (misure as Misure)[m[1]] : undefined;
  if (!m || !info) return f;
  const srcSet = info.widths
    .map((w) => `/foto/${m[1]}${w === info.width ? "" : `-${w}`}.webp ${w}w`)
    .join(", ");
  return { ...f, srcSet, width: info.width, height: info.height };
}

function fromSanity(img: SanityFoto, fallback: Foto): Foto {
  const size = sanityImageSize(img);
  const src = sanityImageUrl(img, 2000);
  if (!img || !size || !src) return withSizes(fallback);
  const widths = [640, 1200, 2000].filter((w) => w <= size.width);
  if (!widths.length) widths.push(size.width);
  return {
    src,
    alt: img.alt || fallback.alt,
    srcSet: widths.map((w) => `${sanityImageUrl(img, w)} ${w}w`).join(", "),
    width: Math.min(size.width, 2000),
    height: Math.round((Math.min(size.width, 2000) * size.height) / size.width),
  };
}

/** Prende i valori di Sanity solo quando ci sono; altrimenti tiene i testi di partenza. */
function pick<T extends object>(base: T, over: Partial<Record<keyof T, unknown>> | null | undefined): T {
  if (!over) return base;
  const out = { ...base };
  for (const k of Object.keys(base) as (keyof T)[]) {
    const v = over[k];
    if (v === null || v === undefined || v === "" || typeof v === "object") continue;
    out[k] = v as T[keyof T];
  }
  return out;
}

const SITO_QUERY = `*[_id == "sito"][0]`;
const UNITA_QUERY = `*[_type == "sistemazione" && nascosta != true] | order(ordine asc){
  "id": coalesce(_id, ""), nome, gruppo, dettagli, testo, prezzoDa, simplebookingId, foto
}`;
const EVENTI_QUERY = `*[_type == "evento" && data >= $oggi] | order(data asc)[0...3]{ titolo, data, prezzo }`;

type SanitySito = Record<string, (Record<string, unknown> & { foto?: SanityFoto; orari?: string[] }) | string | null>;

export async function getContent(): Promise<SiteContent> {
  "use cache";
  cacheLife("minutes");
  cacheTag("contenuti");

  const d = defaultContent;
  const oggi = new Date().toISOString().slice(0, 10);
  let sito: SanitySito | null = null;
  let unitaSanity: (Omit<Unit, "foto"> & { foto: SanityFoto })[] = [];
  let eventi: Evento[] | null = null;
  try {
    [sito, unitaSanity, eventi] = await Promise.all([
      client.fetch<SanitySito | null>(SITO_QUERY),
      client.fetch(UNITA_QUERY),
      client.fetch<Evento[]>(EVENTI_QUERY, { oggi }),
    ]);
  } catch (err) {
    // Se Sanity non risponde il sito resta online con i testi di partenza.
    console.error("sanity.fetch_failed", err instanceof Error ? err.message : err);
  }

  const sez = <K extends keyof SiteContent>(k: K) =>
    (sito && typeof sito[k] === "object" ? (sito[k] as Record<string, unknown>) : null);
  const foto = (k: keyof SiteContent) => (sez(k)?.foto as SanityFoto) ?? null;

  const unita: Unit[] = unitaSanity?.length
    ? unitaSanity.map((u, i) => {
        const base = d.unita.find((x) => x.nome === u.nome) ?? d.unita[i % d.unita.length];
        return { ...pick(base, u), id: u.id || base.id, foto: fromSanity(u.foto, base.foto) };
      })
    : d.unita.map((u) => ({ ...u, foto: withSizes(u.foto) }));

  const orari = sez("locanda")?.orari as string[] | undefined;
  return {
    ...pick(d, sito as Partial<Record<keyof SiteContent, unknown>>),
    hero: { ...pick(d.hero, sez("hero")), foto: fromSanity(foto("hero"), d.hero.foto) },
    dormire: pick(d.dormire, sez("dormire")),
    unita,
    locanda: {
      ...pick(d.locanda, sez("locanda")),
      orari: orari?.length ? orari : d.locanda.orari,
      eventi: (eventi ?? d.locanda.eventi).filter((e) => e.data >= oggi),
      foto: d.locanda.foto.map(withSizes),
    },
    parco: { ...pick(d.parco, sez("parco")), foto: d.parco.foto.map(withSizes) },
    matrimoni: { ...pick(d.matrimoni, sez("matrimoni")), foto: fromSanity(foto("matrimoni"), d.matrimoni.foto) },
    corsi: { ...pick(d.corsi, sez("corsi")), foto: fromSanity(foto("corsi"), d.corsi.foto) },
    storia: { ...pick(d.storia, sez("storia")), foto: fromSanity(foto("storia"), d.storia.foto) },
  };
}

export async function getMenu(): Promise<Menu | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("contenuti");
  try {
    const m = await client.fetch<Menu | null>(`*[_id == "menu"][0]{ titolo, nota, sezioni[]{ titolo, piatti[]{ nome, descrizione, prezzo } } }`);
    return m?.sezioni?.some((s) => s.piatti?.length) ? m : null;
  } catch (err) {
    console.error("sanity.menu_fetch_failed", err instanceof Error ? err.message : err);
    return null;
  }
}

// ---------- Offerte e news ----------

const paragrafi = (t: unknown): string[] | null =>
  typeof t === "string" && t.trim() ? t.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean) : null;

type SanityOfferta = Omit<Offerta, "foto" | "testo"> & { foto: SanityFoto; testo?: string };
type SanityNews = Omit<News, "foto" | "testo" | "galleria"> & { foto: SanityFoto; testo?: string; galleria?: SanityFoto[] };

const OFFERTE_QUERY = `*[_type == "offerta" && defined(slug.current)] | order(coalesce(ordine, 99) asc, _createdAt asc){
  "slug": slug.current, titolo, categoria, sottotitolo, prezzo, periodo, al, inEvidenza, foto, testo, incluso
}`;
const NEWS_QUERY = `*[_type == "news" && defined(slug.current)] | order(data desc){
  "slug": slug.current, titolo, categoria, data, estratto, luogo, dal, al, link, linkTesto, foto, testo, galleria, crediti, video
}`;

const oggiISO = () => new Date().toISOString().slice(0, 10);

/** Offerte ancora valide. Se su Sanity non ce n'è nessuna, quelle di partenza. */
export async function getOfferte(): Promise<Offerta[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("contenuti");
  let lista: SanityOfferta[] = [];
  try {
    lista = (await client.fetch<SanityOfferta[]>(OFFERTE_QUERY)) ?? [];
  } catch (err) {
    console.error("sanity.offerte_fetch_failed", err instanceof Error ? err.message : err);
  }
  const fallbackFoto = defaultOfferte[0].foto;
  const tutte: Offerta[] = lista.length
    ? lista.map((o) => ({
        ...o,
        sottotitolo: o.sottotitolo ?? "",
        incluso: o.incluso ?? [],
        testo: paragrafi(o.testo) ?? [],
        foto: fromSanity(o.foto, defaultOfferte.find((d) => d.categoria === o.categoria)?.foto ?? fallbackFoto),
      }))
    : defaultOfferte.map((o) => ({ ...o, foto: withSizes(o.foto) }));
  const oggi = oggiISO();
  return tutte.filter((o) => !o.al || o.al >= oggi);
}

/** News dalla più recente. Se su Sanity non ce n'è nessuna, quelle di partenza. */
export async function getNews(): Promise<News[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("contenuti");
  let lista: SanityNews[] = [];
  try {
    lista = (await client.fetch<SanityNews[]>(NEWS_QUERY)) ?? [];
  } catch (err) {
    console.error("sanity.news_fetch_failed", err instanceof Error ? err.message : err);
  }
  if (!lista.length)
    return [...defaultNews]
      .sort((a, b) => b.data.localeCompare(a.data))
      .map((n) => ({ ...n, foto: withSizes(n.foto), galleria: n.galleria?.map(withSizes) }));
  return lista.map((n) => {
    const base = defaultNews.find((d) => d.slug === n.slug);
    const galleria = n.galleria?.length
      ? n.galleria.map((g) => fromSanity(g, base?.foto ?? defaultNews[0].foto))
      : base?.galleria?.map(withSizes);
    return {
      ...n,
      estratto: n.estratto ?? "",
      testo: paragrafi(n.testo) ?? [],
      foto: fromSanity(n.foto, base?.foto ?? defaultNews[0].foto),
      galleria,
      crediti: n.crediti ?? base?.crediti,
    };
  });
}
