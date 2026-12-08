// =====================================================
// T-CAZ — FOLLOW YOUR TEAM (Cricket World Cup 2027)
// Built from `fixtures` in worldCup2027.ts. Super 7 paths use the
// current seeds (A1 India, A2 Australia, A3 Pakistan, B1 New Zealand,
// B2 South Africa, B3 Sri Lanka, AB4 England) and will change with
// group results.
// =====================================================
import { fixtures, getGround, groups, type Fixture, type Ground } from "@/data/worldCup2027";

export type Team = { slug: string; name: string; flag: string; group: string; seed?: string };

export const teams: Team[] = [
  { slug: "india", name: "India", flag: "🇮🇳", group: "Group A", seed: "A1" },
  { slug: "australia", name: "Australia", flag: "🇦🇺", group: "Group A", seed: "A2" },
  { slug: "pakistan", name: "Pakistan", flag: "🇵🇰", group: "Group A", seed: "A3" },
  { slug: "afghanistan", name: "Afghanistan", flag: "🇦🇫", group: "Group A" },
  { slug: "zimbabwe", name: "Zimbabwe", flag: "🇿🇼", group: "Group A" },
  { slug: "south-africa", name: "South Africa", flag: "🇿🇦", group: "Group B", seed: "B2" },
  { slug: "new-zealand", name: "New Zealand", flag: "🇳🇿", group: "Group B", seed: "B1" },
  { slug: "england", name: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", group: "Group B", seed: "AB4" },
  { slug: "sri-lanka", name: "Sri Lanka", flag: "🇱🇰", group: "Group B", seed: "B3" },
  { slug: "bangladesh", name: "Bangladesh", flag: "🇧🇩", group: "Group B" },
];

export function getTeam(slug: string) {
  return teams.find((t) => t.slug === slug);
}

const playsIn = (f: Fixture, name: string) => f.home === name || f.away === name;
const seedIn = (f: Fixture, seed: string) =>
  [f.home, f.away].some((x) => x?.startsWith(`${seed} (`));

export function groupMatches(t: Team) {
  return fixtures.filter((f) => f.stage === "Group stage" && playsIn(f, t.name));
}

export function super7Matches(t: Team) {
  return t.seed ? fixtures.filter((f) => f.stage === "Super 7" && seedIn(f, t.seed!)) : [];
}

export function knockouts() {
  return fixtures.filter((f) => f.stage === "Semi-final" || f.stage === "Final");
}

export function opponent(f: Fixture, t: Team) {
  const other = f.home === t.name || f.home.startsWith(`${t.seed} (`) ? f.away : f.home;
  return other ?? "";
}

function km(a: Ground, b: Ground) {
  const R = 6371, r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

const days = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);

// A short travel note between two consecutive matches.
export function legNote(from: Fixture, to: Fixture) {
  const a = getGround(from.groundSlug)!, b = getGround(to.groundSlug)!;
  const gap = days(from.date, to.date);
  const gapText = `${gap} day${gap === 1 ? "" : "s"} between matches`;
  if (a.slug === b.slug) return `Same ground · ${gapText}`;
  const pair = [a.city, b.city].sort().join("|");
  if (pair === "Centurion|Johannesburg") return `${a.city} → ${b.city}: about 40 minutes by Gautrain or road · ${gapText}`;
  if (pair === "Cape Town|Paarl") return `${a.city} → ${b.city}: about an hour by road · ${gapText}`;
  const d = km(a, b);
  const border = a.country !== b.country ? " Border crossing: passport needed — check visa rules." : "";
  const hub = ["Johannesburg", "Centurion"];
  const via = hub.includes(a.city) || hub.includes(b.city) ? "" : "; direct or via Johannesburg";
  const roadHours = Math.round((d * 1.25) / 90);
  if (d < 450 && a.country === b.country)
    return `${a.city} → ${b.city}: about ${Math.max(2, roadHours)} hours by road, or fly · ${gapText}`;
  const paarl = b.city === "Paarl" ? ", then about an hour by road from Cape Town airport" : a.city === "Paarl" ? " from Cape Town airport" : "";
  return `${a.city} → ${b.city}: fly${paarl} (${d.toLocaleString("en-ZA")} km away${via}).${border} · ${gapText}`;
}

export function groupOf(t: Team) {
  return groups.find((g) => g.name === t.group)!;
}
