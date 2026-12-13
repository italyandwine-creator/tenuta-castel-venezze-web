import { defineField, defineType } from "sanity";
import { fotoField, sezione } from "./fields";

export const sito = defineType({
  name: "sito",
  title: "Testi del sito",
  type: "document",
  fields: [
    defineField({ name: "barraInfo", title: "Barra verde in alto", type: "string" }),
    defineField({ name: "telefonoCamere", title: "Telefono camere e cottage", type: "string" }),
    defineField({ name: "telefonoLocanda", title: "Telefono Locanda", type: "string" }),
    defineField({ name: "email", title: "Email", type: "string" }),
    sezione("hero", "Apertura (la foto grande)", [
      defineField({ name: "sottotitolo", title: "Sottotitolo", type: "text", rows: 3 }),
      fotoField(),
    ]),
    sezione("dormire", "Camere e cottage"),
    sezione("locanda", "Locanda Venezze", [
      defineField({ name: "orari", title: "Orari", type: "array", of: [{ type: "string" }] }),
    ]),
    sezione("parco", "Parco e piscina"),
    sezione("matrimoni", "Matrimoni ed eventi", [
      defineField({ name: "dettagli", title: "Riga dei dettagli", type: "string" }),
      fotoField(),
    ]),
    sezione("corsi", "Corsi di cucina", [
      defineField({ name: "dettagli", title: "Riga dei dettagli", type: "string" }),
      defineField({ name: "prezzoDa", title: "Prezzo da, a persona (€)", type: "number" }),
      fotoField(),
    ]),
    sezione("storia", "La storia", [fotoField()]),
  ],
  preview: { prepare: () => ({ title: "Testi del sito" }) },
});
