// =====================================================
// T-CAZ — OVERSEAS LEAGUES (compact guides)
// Each venue: team, ground, how to get there, where to stay.
// verified: false — travel tips still to be checked locally.
// =====================================================

export type LeagueVenue = {
  team: string;
  ground: string;
  city: string;
  gettingThere: string;
  stay: string;
  extra?: { label: string; href: string }; // e.g. T-RAZ city guide
};

export type League = {
  slug: string;
  name: string;
  country: string;
  flag: string;
  datesLabel: string;
  intro: string;
  status: string;
  timeNote: string;
  officialUrl: string;
  venues: LeagueVenue[];
  tips: { title: string; text: string }[];
  sources: { label: string; url: string }[];
};

const traz = (path: string) => `https://www.t-raz.co.za${path}`;

export const leagues: League[] = [
  {
    slug: "the-hundred",
    name: "The Hundred",
    country: "England & Wales",
    flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    datesLabel: "3 – 29 August 2027",
    intro:
      "100-ball cricket in England and Wales, with men's and women's matches played as double-headers at eight famous grounds — Lord's, The Oval, Old Trafford and more.",
    status:
      "2027 runs from 3 to 29 August. New this year: semi-finals on Friday 27 and Saturday 28 August (1st v 4th, 2nd v 3rd) and the Final on Sunday 29 August. The full fixture list and knockout venues are due in January 2027 — book flexible hotels for the last weekend until the venues are named.",
    timeNote: "UK summer time (BST) is one hour behind South Africa",
    officialUrl: "https://www.thehundred.com",
    venues: [
      { team: "London Spirit", ground: "Lord's", city: "London (St John's Wood)", gettingThere: "St John's Wood tube (Jubilee line), about five minutes' walk.", stay: "Marylebone, St John's Wood or Paddington." },
      { team: "MI London", ground: "The Kia Oval", city: "London (Kennington)", gettingThere: "Oval tube (Northern line) is next to the ground; Vauxhall (Victoria line and rail) is a short walk.", stay: "Vauxhall, the South Bank or Westminster." },
      { team: "Birmingham Phoenix", ground: "Edgbaston", city: "Birmingham", gettingThere: "About 2 miles from the city centre — bus, taxi or a 35-minute walk.", stay: "Birmingham city centre (Brindleyplace, Colmore Row)." },
      { team: "Manchester Super Giants", ground: "Emirates Old Trafford", city: "Manchester", gettingThere: "Old Trafford Metrolink tram stop is next to the ground.", stay: "Manchester city centre or Salford Quays, both on the tram." },
      { team: "Sunrisers Leeds", ground: "Headingley", city: "Leeds", gettingThere: "Headingley or Burley Park rail stations are a short walk; buses from the city centre.", stay: "Leeds city centre." },
      { team: "Trent Rockets", ground: "Trent Bridge", city: "Nottingham", gettingThere: "About 25 minutes' walk from Nottingham station across the river, or a short bus ride.", stay: "Nottingham city centre." },
      { team: "Southern Brave", ground: "Utilita Bowl", city: "Southampton (West End)", gettingThere: "Outside the city — taxi, match-day shuttle or park-and-ride; Hedge End is the nearest station.", stay: "Southampton city centre or Winchester." },
      { team: "Welsh Fire", ground: "Sophia Gardens", city: "Cardiff", gettingThere: "A 10–15 minute walk from Cardiff city centre through Bute Park.", stay: "Cardiff city centre." },
    ],
    tips: [
      { title: "Visa / ETA", text: "South African passport holders need a UK visitor visa. Many visa-free nationalities now need an Electronic Travel Authorisation (ETA). Apply only on the official GOV.UK site." },
      { title: "Getting around", text: "Trains link every Hundred city — book advance tickets for big savings. London, Birmingham and Manchester are 1.5–2.5 hours apart by train." },
      { title: "Double-headers", text: "Most days have a women's and a men's match at the same ground — one ticket usually covers both." },
      { title: "Combine with a Test", text: "England's home Test summer runs either side of The Hundred — check the ECB schedule to add a Test to your trip." },
    ],
    sources: [{ label: "The Hundred — 2027 dates and semi-finals", url: "https://www.thehundred.com/news/4616800/the-hundred-confirms-2027-dates-and-move-to-semi-finals" }, { label: "ECB — 2027 dates and semi-finals", url: "https://www.ecb.co.uk/news/4616800/the-hundred-confirms-2027-dates-and-move-to-semi-finals" }],
  },
  {
    slug: "big-bash",
    name: "Big Bash League",
    country: "Australia",
    flag: "🇦🇺",
    datesLabel: "12 December 2026 – 26 January 2027",
    intro:
      "Australia's summer T20 league: eight teams, big crowds and January evenings at the MCG, SCG, Adelaide Oval and Perth's Optus Stadium.",
    status:
      "BBL|16 (44 matches) opened in Chennai, India — the league's first match overseas — and finishes in Australia by 26 January 2027. Check the official schedule for remaining matches and finals.",
    timeNote: "Sydney, Melbourne & Hobart are 9 hours ahead of South Africa in January; Perth 6",
    officialUrl: "https://www.cricket.com.au/big-bash",
    venues: [
      { team: "Sydney Sixers", ground: "Sydney Cricket Ground (SCG)", city: "Sydney", gettingThere: "Light rail to Moore Park, or about 25 minutes' walk from Central station.", stay: "Surry Hills, Darlinghurst or the CBD.", extra: { label: "T-RAZ Sydney guide", href: traz("/cities/sydney/") } },
      { team: "Sydney Thunder", ground: "ENGIE Stadium (Sydney Showground)", city: "Sydney Olympic Park", gettingThere: "Train to Olympic Park station, then a short walk. Some home matches are at Manuka Oval, Canberra.", stay: "Sydney CBD or Parramatta.", extra: { label: "T-RAZ Sydney guide", href: traz("/cities/sydney/") } },
      { team: "Melbourne Stars", ground: "Melbourne Cricket Ground (MCG)", city: "Melbourne", gettingThere: "Walk from Richmond or Jolimont station, or the city centre (about 15 minutes).", stay: "Melbourne CBD, Southbank or Richmond.", extra: { label: "T-RAZ Melbourne guide", href: traz("/cities/melbourne/") } },
      { team: "Melbourne Renegades", ground: "Marvel Stadium", city: "Melbourne (Docklands)", gettingThere: "Next to Southern Cross station. Some matches are at Junction Oval, St Kilda.", stay: "Melbourne CBD or Southbank.", extra: { label: "T-RAZ Marvel Stadium guide", href: traz("/stadiums/docklands-stadium/") } },
      { team: "Brisbane Heat", ground: "The Gabba", city: "Brisbane (Woolloongabba)", gettingThere: "Buses and the busway stop nearby; about 20 minutes' walk from South Bank.", stay: "South Bank, the CBD or Kangaroo Point.", extra: { label: "T-RAZ Brisbane guide", href: traz("/cities/brisbane/") } },
      { team: "Adelaide Strikers", ground: "Adelaide Oval", city: "Adelaide", gettingThere: "About 10 minutes' walk from the city centre over the river footbridge.", stay: "Adelaide CBD or North Adelaide.", extra: { label: "T-RAZ Adelaide Oval guide", href: traz("/stadiums/adelaide-oval/") } },
      { team: "Perth Scorchers", ground: "Optus Stadium (Perth Stadium)", city: "Perth", gettingThere: "Train to Perth Stadium station, or walk over the Matagarup Bridge from East Perth.", stay: "Perth CBD, Northbridge or East Perth.", extra: { label: "T-RAZ Perth Stadium guide", href: traz("/stadiums/perth-stadium/") } },
      { team: "Hobart Hurricanes", ground: "Ninja Stadium (Bellerive Oval)", city: "Hobart", gettingThere: "Across the Derwent from the city — bus, taxi or ferry to Bellerive. Some matches are in Launceston.", stay: "Hobart waterfront or Battery Point." },
    ],
    tips: [
      { title: "Visa", text: "Everyone except New Zealanders needs a visa or ETA for Australia. South Africans apply for a Visitor visa (subclass 600) — allow plenty of time." },
      { title: "Summer heat & sun", text: "January is peak summer: very strong sun — hat, sunscreen and water for every match." },
      { title: "Holiday season", text: "Late December to January is Australia's summer holiday: flights and hotels cost more, so book early." },
      { title: "Rugby fans", text: "Four BBL cities also host the 2027 Rugby World Cup — T-RAZ covers them in depth." },
    ],
    sources: [{ label: "Big Bash League", url: "https://www.cricket.com.au/big-bash" }],
  },
];

export function getLeague(slug: string) {
  return leagues.find((l) => l.slug === slug);
}
