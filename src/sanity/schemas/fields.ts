import { defineField } from "sanity";

/** Foto facoltativa: se è vuota il sito usa la foto di partenza. Il testo alternativo è obbligatorio. */
export const fotoField = (name = "foto", title = "Foto") =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    description: "Lascia vuoto per tenere la foto attuale. Carica foto grandi: il sito le riduce da solo.",
    fields: [
      defineField({
        name: "alt",
        title: "Descrizione della foto",
        type: "string",
        description: "Cosa si vede, in poche parole (serve a chi non vede le immagini e a Google).",
        validation: (r) => r.required(),
      }),
    ],
  });

/** Titolo in due parti: la seconda si vede in corsivo colorato. */
export const titoloFields = [
  defineField({ name: "titolo", title: "Titolo", type: "string" }),
  defineField({ name: "titoloCorsivo", title: "Titolo, parte in corsivo", type: "string" }),
];

export const sezione = (name: string, title: string, extra: ReturnType<typeof defineField>[] = []) =>
  defineField({
    name,
    title,
    type: "object",
    options: { collapsible: true, collapsed: true },
    fields: [
      defineField({ name: "occhiello", title: "Occhiello (la riga piccola sopra il titolo)", type: "string" }),
      ...titoloFields,
      defineField({ name: "testo", title: "Testo", type: "text", rows: 4 }),
      ...extra,
    ],
  });
