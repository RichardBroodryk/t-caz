import { grounds, countryFlag } from "@/data/worldCup2027";
import { iplTeams } from "@/data/ipl";

// The main menu. An item without href shows as "Soon" (not a link)
// until its guide is published.
export type MenuItem = { label: string; href?: string; note?: string };
export type MenuSection = { label: string; href?: string; logo?: string; items?: MenuItem[] };

export const menu: MenuSection[] = [
  {
    label: "World Cup 2027",
    logo: "/brand/tcaz-mark.webp",
    items: [
      { label: "World Cup 2027 hub", href: "/world-cup-2027/", note: "SA, Zimbabwe & Namibia · 2 Oct – 21 Nov 2027" },
      { label: "All 57 fixtures", href: "/world-cup-2027/fixtures/", note: "Groups, Super 7, semis, Final · home times" },
      { label: "Follow your team", href: "/world-cup-2027/teams/", note: "Every team's route and travel" },
      { label: "Tickets, visas & money", href: "/world-cup-2027/tickets/", note: "Official tickets only" },
      { label: "Getting between grounds", href: "/world-cup-2027/#travel", note: "Flights and drives" },
    ],
  },
  {
    label: "Grounds",
    logo: "/brand/tcaz-mark.webp",
    items: [
      { label: "All grounds", href: "/grounds/", note: "World Cup, SA20, Tests & IPL" },
      { label: "🇮🇳 IPL stadiums", href: "/ipl/#grounds", note: `${iplTeams.length} franchise homes in India` },
      ...grounds.map((g) => ({ label: `${countryFlag[g.country]} ${g.city}`, href: `/grounds/${g.slug}/`, note: g.name })),
    ],
  },
  {
    label: "International",
    items: [
      { label: "England in South Africa", href: "/england-tour-2026-27/", note: "3 Tests & 3 ODIs · 17 Dec – 15 Jan" },
      { label: "Proteas home Tests & ODIs", note: "More South Africa home series" },
      { label: "Big Test grounds abroad", note: "Lord's, the MCG, Eden Gardens and more" },
    ],
  },
  {
    label: "Leagues",
    items: [
      { label: "SA20 2027", href: "/sa20/", note: "All 34 matches · Final at Newlands 21 Feb" },
      { label: "IPL", href: "/ipl/", note: "India · 10 franchise cities and stadiums" },
      { label: "The Hundred", href: "/the-hundred/", note: "England & Wales · 3–29 Aug 2027" },
      { label: "Big Bash League", href: "/big-bash/", note: "Australia · to 26 Jan 2027" },
      { label: "Caribbean Premier League", note: "West Indies · August – September" },
    ],
  },
  { label: "About", href: "/about/" },
];
