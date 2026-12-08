import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { grounds } from "@/data/worldCup2027";
import { teams } from "@/data/teams2027";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/world-cup-2027/",
    "/world-cup-2027/fixtures/",
    "/world-cup-2027/tickets/",
    "/world-cup-2027/teams/",
    ...teams.map((t) => `/world-cup-2027/teams/${t.slug}/`),
    "/grounds/",
    "/sa20/",
    "/england-tour-2026-27/",
    "/about/",
    ...grounds.map((g) => `/grounds/${g.slug}/`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
