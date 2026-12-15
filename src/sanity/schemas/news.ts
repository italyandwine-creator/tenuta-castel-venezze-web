import { defineField, defineType } from "sanity";
import { fotoField } from "./fields";

export const news = defineType({
  name: "news",
  title: "News ed eventi",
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
      title: "Tipo",
      type: "string",
      options: {
        list: [
          { title: "Novità della tenuta", value: "tenuta" },
          { title: "Eventi e mostre nel territorio", value: "territorio" },
        ],
        layout: "radio",
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: "data", title: "Data di pubblicazione", type: "date", validation: (r) => r.required() }),
    defineField({ name: "estratto", title: "Riassunto (due righe)", type: "text", rows: 2 }),
    defineField({ name: "luogo", title: "Dove", type: "string", description: "Es. «Palazzo Roverella, Rovigo»." }),
    defineField({ name: "dal", title: "Mostra o evento: dal", type: "date" }),
    defineField({ name: "al", title: "Mostra o evento: al", type: "date" }),
    defineField({ name: "link", title: "Link per saperne di più", type: "url" }),
    defineField({ name: "linkTesto", title: "Testo del link", type: "string" }),
    fotoField(),
    defineField({ name: "testo", title: "Testo", type: "text", rows: 10, description: "Lascia una riga vuota tra un paragrafo e l'altro." }),
    defineField({
      name: "galleria",
      title: "Galleria foto",
      type: "array",
      description: "Facoltativa. Le foto si vedono in quest'ordine sotto il testo; un clic le apre grandi.",
      of: [fotoField("foto", "Foto")],
      options: { layout: "grid" },
    }),
    defineField({ name: "crediti", title: "Crediti delle foto", type: "string", description: "Es. «Foto di Mario Rossi»." }),
    defineField({ name: "video", title: "Video YouTube", type: "url", description: "Link al video su YouTube, se c'è." }),
  ],
  orderings: [{ title: "Più recenti", name: "data", by: [{ field: "data", direction: "desc" }] }],
  preview: { select: { title: "titolo", subtitle: "data", media: "foto" } },
});
