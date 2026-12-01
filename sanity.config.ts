"use client";

import { defineConfig } from "sanity";
import { structureTool, type StructureBuilder } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { schemaTypes, SINGLETON_IDS } from "./sanity/schema";
import { SINGLETONS, type StudioGroup } from "./content/registry";

// The Studio, embedded in the site at /studio (app/studio/[[...tool]]/page.tsx).

const singleton = (S: StructureBuilder, id: string) =>
  S.listItem().title(SINGLETONS[id as keyof typeof SINGLETONS].title).id(id).child(S.document().schemaType(id).documentId(id));

const group = (S: StructureBuilder, g: StudioGroup) =>
  Object.entries(SINGLETONS).filter(([, s]) => s.group === g).map(([id]) => singleton(S, id));

export default defineConfig({
  name: "default",
  title: "Whitefish Bay Farmers Market",
  basePath: "/studio",
  projectId: projectId || "unset",
  dataset,
  schema: {
    types: schemaTypes,
    // Pages and settings are one-offs: they can't be created from the "+" menu.
    templates: (templates) => templates.filter(({ schemaType }) => !SINGLETON_IDS.has(schemaType)),
  },
  document: {
    // ...or duplicated or deleted.
    actions: (actions, { schemaType }) =>
      SINGLETON_IDS.has(schemaType) ? actions.filter(({ action }) => action === "publish" || action === "discardChanges" || action === "restore") : actions,
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            ...group(S, "site"),
            S.documentTypeListItem("event").title("Events"),
            S.documentTypeListItem("market").title("Markets"),
            S.documentTypeListItem("vendor").title("Vendors"),
            S.divider(),
            S.listItem().title("Pages").child(S.list().title("Pages").items(group(S, "pages"))),
            S.listItem().title("Get involved").child(S.list().title("Get involved").items(group(S, "involved"))),
            S.divider(),
            S.listItem().title("Vendor portal").child(
              S.list().title("Vendor portal").items([...group(S, "portal"), S.documentTypeListItem("guide").title("Vendor guides")]),
            ),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
