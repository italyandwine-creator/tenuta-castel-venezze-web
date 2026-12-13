import { defineField, defineType } from "sanity";
import { fotoField } from "./fields";

export const sistemazione = defineType({
  name: "sistemazione",
  title: "Camere e cottage",
  type: "document",
  fields: [
    defineField({ name: "nome", title: "Nome", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "gruppo",
      title: "Tipo",
      type: "string",
      options: { list: [{ title: "Camera in villa", value: "camera" }, { title: "Cottage nel parco", value: "cottage" }], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "dettagli", title: "Riga dei dettagli", type: "string", description: "Es. «2 persone · colazione inclusa»" }),
    defineField({ name: "testo", title: "Descrizione breve", type: "text", rows: 3 }),
    defineField({ name: "prezzoDa", title: "Prezzo da, a notte (€)", type: "number", description: "Il prezzo più basso della stagione." }),
    defineField({
      name: "simplebookingId",
      title: "Numero della sistemazione in Simplebooking",
      type: "number",
      description: "Serve al pulsante Prenota. Non cambiarlo se non sai a cosa corrisponde.",
    }),
    defineField({ name: "ordine", title: "Ordine in pagina", type: "number" }),
    defineField({ name: "nascosta", title: "Nascondi dal sito", type: "boolean", initialValue: false }),
    fotoField(),
  ],
  orderings: [{ title: "Ordine in pagina", name: "ordine", by: [{ field: "ordine", direction: "asc" }] }],
  preview: { select: { title: "nome", subtitle: "dettagli", media: "foto" } },
});
