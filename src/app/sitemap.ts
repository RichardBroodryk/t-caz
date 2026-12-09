import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { allGrounds } from "@/data/grounds";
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
    "/ipl/",
    "/the-hundred/",
    "/big-bash/",
    "/england-tour-2026-27/",
    "/internationals/men/",
    "/internationals/women/",
    "/about/",
    ...allGrounds.map((g) => `/grounds/${g.slug}/`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
