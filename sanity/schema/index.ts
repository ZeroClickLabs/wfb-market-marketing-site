import { defineType } from "sanity";
import { SINGLETONS } from "@/content/registry";
import { fieldsFrom } from "./generate";
import { documentTypes } from "./documents";

// One document type per singleton, with fields generated from its default copy.
export const singletonTypes = Object.entries(SINGLETONS).map(([id, s]) =>
  defineType({
    name: id,
    title: s.title,
    type: "document",
    fields: fieldsFrom(s.defaults as Record<string, unknown>, s.hints),
    preview: { prepare: () => ({ title: s.title }) },
  }),
);

export const schemaTypes = [...singletonTypes, ...documentTypes];

export const SINGLETON_IDS = new Set(Object.keys(SINGLETONS));
