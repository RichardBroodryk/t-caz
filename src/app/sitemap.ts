import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { grounds } from "@/data/worldCup2027";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/world-cup-2027/",
    "/world-cup-2027/fixtures/",
    "/world-cup-2027/tickets/",
    "/grounds/",
    "/sa20/",
    "/about/",
    ...grounds.map((g) => `/grounds/${g.slug}/`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
