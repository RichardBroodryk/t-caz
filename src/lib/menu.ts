import { grounds, countryFlag } from "@/data/worldCup2027";
import { iplTeams } from "@/data/ipl";

// The main menu. An item without href shows as "Soon" (not a link)
// until its guide is published.
import type { LeagueKey } from "@/data/clubStyles";
export type MenuItem = { label: string; href?: string; note?: string; league?: LeagueKey };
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
    label: "Men's",
    items: [
      { label: "All men's series", href: "/internationals/men/", note: "Dec 2026 – Mar 2027 · Tests, ODIs, T20Is" },
      { label: "🇿🇦 England in South Africa", href: "/england-tour-2026-27/", note: "3 Tests & 3 ODIs · 17 Dec – 15 Jan" },
      { label: "🇦🇺 New Zealand in Australia", href: "/internationals/men/#new-zealand-in-australia", note: "4 Tests · Perth, Adelaide, MCG, SCG" },
      { label: "🇮🇳 Australia in India", href: "/internationals/men/#australia-in-india", note: "5 Tests · 21 Jan – 3 Mar" },
      { label: "🇮🇳 Sri Lanka & Zimbabwe in India", href: "/internationals/men/#sri-lanka-in-india", note: "ODIs & T20Is · Dec – Jan" },
      { label: "🇳🇿 Sri Lanka in New Zealand", href: "/internationals/men/#sri-lanka-in-new-zealand", note: "ODIs, T20Is & Tests · Jan – Feb" },
      { label: "🏆 Upcoming competitions", href: "/internationals/men/#competitions", note: "World Cup Qualifier, PSL, ILT20 and more" },
    ],
  },
  {
    label: "Women's",
    items: [
      { label: "All women's series", href: "/internationals/women/", note: "Dec 2026 – Apr 2027 · Tests, ODIs, T20Is" },
      { label: "🇿🇦 India women in South Africa", href: "/internationals/women/#india-women-in-south-africa", note: "Test, 3 ODIs, 3 T20Is · 9–30 Dec" },
      { label: "🇿🇦 Australia women in South Africa", href: "/internationals/women/#australia-women-in-south-africa", note: "T20Is, ODIs & a Test · 24 Mar – 18 Apr" },
      { label: "🇱🇰 Australia & England women in Sri Lanka", href: "/internationals/women/#australia-women-in-sri-lanka", note: "Dec, Feb & Mar" },
      { label: "🇳🇿 Bangladesh women in New Zealand", href: "/internationals/women/#bangladesh-women-in-new-zealand", note: "T20Is & ODIs · 10–23 Dec" },
      { label: "🌴 Pakistan women in the West Indies", href: "/internationals/women/#pakistan-women-in-west-indies", note: "Dominica · 8–20 Dec" },
      { label: "🏆 Upcoming competitions", href: "/internationals/women/#competitions", note: "WPL, Champions Trophy, U19 World Cup" },
    ],
  },
  {
    label: "Leagues",
    items: [
      { label: "SA20 2027", league: "sa20", href: "/sa20/", note: "All 34 matches · Final at Newlands 21 Feb" },
      { label: "IPL", league: "ipl", href: "/ipl/", note: "India · 10 franchise cities and stadiums" },
      { label: "The Hundred", league: "the-hundred", href: "/the-hundred/", note: "England & Wales · 3–29 Aug 2027" },
      { label: "Big Bash League", league: "big-bash", href: "/big-bash/", note: "Australia · to 26 Jan 2027" },
      { label: "Caribbean Premier League", league: "cpl", note: "West Indies · August – September" },
    ],
  },
  { label: "About", href: "/about/" },
];
