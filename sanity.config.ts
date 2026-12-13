"use client";
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { SINGLETONS, schemaTypes } from "./src/sanity/schemas";

export default defineConfig({
  name: "castel-venezze",
  title: "Tenuta Castel Venezze",
  basePath: "/studio",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // Testi del sito e menu sono documenti unici: non se ne creano altri.
    templates: (templates) => templates.filter(({ schemaType }) => !SINGLETONS.includes(schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      SINGLETONS.includes(schemaType) ? actions.filter(({ action }) => action !== "delete" && action !== "duplicate") : actions,
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Contenuti")
          .items([
            S.listItem().title("Testi del sito").id("sito").child(S.document().schemaType("sito").documentId("sito")),
            S.documentTypeListItem("sistemazione").title("Camere e cottage"),
            S.documentTypeListItem("offerta").title("Offerte"),
            S.documentTypeListItem("news").title("News ed eventi"),
            S.documentTypeListItem("evento").title("Eventi della Locanda"),
            S.listItem().title("Menu della Locanda").id("menu").child(S.document().schemaType("menu").documentId("menu")),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
