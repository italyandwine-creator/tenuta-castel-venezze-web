import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

export const client = createClient({ projectId, dataset, apiVersion, useCdn: true, perspective: "published" });

type SanityImage = { asset?: { _ref?: string }; alt?: string } | null | undefined;

/** Indirizzo di un'immagine Sanity, già in WebP e alla larghezza chiesta. */
export function sanityImageUrl(image: SanityImage, width: number): string | null {
  const ref = image?.asset?._ref;
  const m = ref?.match(/^image-([a-f0-9]+)-(\d+x\d+)-(\w+)$/);
  if (!m) return null;
  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${m[1]}-${m[2]}.${m[3]}?w=${width}&fm=webp&q=78&fit=max`;
}

export function sanityImageSize(image: SanityImage): { width: number; height: number } | null {
  const m = image?.asset?._ref?.match(/-(\d+)x(\d+)-\w+$/);
  return m ? { width: Number(m[1]), height: Number(m[2]) } : null;
}
