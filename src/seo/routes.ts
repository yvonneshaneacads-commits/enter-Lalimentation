// Public route registry: the single list of pages the site exposes.
//
// Every public page must be registered here with a stable `id`.
// The id keys seo.config.json overrides and stays the same when the URL
// changes. Dynamic paths ("/blog/[slug]") must provide `entries` so the
// static export, sitemap and hreflang alternates know every public URL.
// Use `access: "restricted"` (or `indexing: "noindex"`) for pages that need
// login or should stay out of search results.

import type { RouteDefinition } from "./types.ts";

export const routes = [
  {
    id: "home",
    name: "Home",
    path: "/",
    changeFrequency: "weekly",
    priority: 1,
  },
  {
    id: "recipes",
    name: "Cookbook",
    path: "/recipes",
    access: "restricted",
    indexing: "noindex",
  },
  {
    id: "recipe",
    name: "Recipe",
    path: "/recipe",
    access: "restricted",
    indexing: "noindex",
  },
  {
    id: "fridge",
    name: "Fridge",
    path: "/fridge",
    access: "restricted",
    indexing: "noindex",
  },
  {
    id: "plan",
    name: "Week plan",
    path: "/plan",
    access: "restricted",
    indexing: "noindex",
  },
  {
    id: "journal",
    name: "Journal",
    path: "/journal",
    access: "restricted",
    indexing: "noindex",
  },
  {
    id: "kitchen",
    name: "Kitchen",
    path: "/kitchen",
    access: "restricted",
    indexing: "noindex",
  },
  {
    id: "signin",
    name: "Sign in",
    path: "/signin",
    indexing: "noindex",
  },
] satisfies RouteDefinition[];

export type RouteId = (typeof routes)[number]["id"];
