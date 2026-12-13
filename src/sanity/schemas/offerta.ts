import { defineField, defineType } from "sanity";
import { fotoField } from "./fields";

export const offerta = defineType({
  name: "offerta",
  title: "Offerte",
  type: "document",
  fields: [
    defineField({ name: "titolo", title: "Titolo", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Indirizzo della pagina",
      type: "slug",
      options: { source: "titolo", maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "categoria",
      title: "Per",
      type: "string",
      options: {
        list: [
          { title: "Camere e cottage", value: "soggiorno" },
          { title: "Ristorante", value: "ristorante" },
          { title: "Corsi di cucina", value: "corso" },
        ],
        layout: "radio",
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: "sottotitolo", title: "Sottotitolo (in corsivo)", type: "string" }),
    defineField({ name: "prezzo", title: "Prezzo", type: "string", description: "Es. «75 € a persona». Vuoto = prezzo su richiesta." }),
    defineField({ name: "periodo", title: "Quando vale", type: "string", description: "Es. «Da aprile a settembre, il fine settimana»." }),
    defineField({
      name: "al",
      title: "Togli dal sito dopo il",
      type: "date",
      description: "Il giorno dopo questa data l'offerta sparisce da sola. Vuoto = resta sempre.",
    }),
    defineField({ name: "inEvidenza", title: "Mostra in prima pagina", type: "boolean", initialValue: false }),
    fotoField(),
    defineField({ name: "testo", title: "Testo", type: "text", rows: 8, description: "Lascia una riga vuota tra un paragrafo e l'altro." }),
    defineField({ name: "incluso", title: "Cosa comprende", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "ordine", title: "Ordine", type: "number" }),
  ],
  orderings: [{ title: "Ordine", name: "ordine", by: [{ field: "ordine", direction: "asc" }] }],
  preview: { select: { title: "titolo", subtitle: "categoria", media: "foto" } },
});
