import { defineArrayMember, defineField, defineType } from "sanity";

export const menu = defineType({
  name: "menu",
  title: "Menu della Locanda",
  type: "document",
  fields: [
    defineField({ name: "titolo", title: "Titolo", type: "string", initialValue: "Il menu" }),
    defineField({ name: "nota", title: "Nota sotto il titolo", type: "text", rows: 2, description: "Es. «Il menu cambia con le stagioni. Allergie? Chiedete al personale.»" }),
    defineField({
      name: "sezioni",
      title: "Sezioni",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "sezione",
          fields: [
            defineField({ name: "titolo", title: "Titolo della sezione", type: "string", description: "Es. Antipasti, Primi…" }),
            defineField({
              name: "piatti",
              title: "Piatti",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  name: "piatto",
                  fields: [
                    defineField({ name: "nome", title: "Piatto", type: "string" }),
                    defineField({ name: "descrizione", title: "Descrizione", type: "string" }),
                    defineField({ name: "prezzo", title: "Prezzo (€)", type: "number" }),
                  ],
                  preview: { select: { title: "nome", subtitle: "prezzo" } },
                }),
              ],
            }),
          ],
          preview: { select: { title: "titolo" } },
        }),
      ],
    }),
  ],
  preview: { select: { title: "titolo" } },
});
