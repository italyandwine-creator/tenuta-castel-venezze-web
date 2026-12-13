import { defineField, defineType } from "sanity";

export const evento = defineType({
  name: "evento",
  title: "Eventi della Locanda",
  type: "document",
  fields: [
    defineField({ name: "titolo", title: "Titolo", type: "string", validation: (r) => r.required() }),
    defineField({ name: "data", title: "Data", type: "date", validation: (r) => r.required() }),
    defineField({ name: "prezzo", title: "Prezzo a persona", type: "string", description: "Es. «75 €». Lascia vuoto se non c'è." }),
    defineField({ name: "descrizione", title: "Descrizione", type: "text", rows: 3 }),
  ],
  description: "Sul sito compaiono solo gli eventi da oggi in poi, i primi tre.",
  orderings: [{ title: "Data", name: "data", by: [{ field: "data", direction: "asc" }] }],
  preview: { select: { title: "titolo", subtitle: "data" } },
});
