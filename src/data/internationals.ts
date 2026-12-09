// International series (men's and women's), December 2026 – April 2027.
//
// Source: Wikipedia "International cricket in 2026–27" (match listings link
// to ESPNcricinfo), checked 9 December 2026. Dates and venues can change:
// the pages tell fans to confirm with the boards before booking.
// Matches at grounds that have a T-CAZ guide carry `groundSlug`; others can
// carry `link` (e.g. a T-RAZ city guide) and a travel `note`.

export type Gender = "men" | "women";

export type IntlMatch = {
  label: string; // "1st Test", "2nd WODI" ...
  start: string; // ISO date
  end?: string; // ISO date (multi-day matches)
  venue: string;
  city: string;
  groundSlug?: string;
  link?: { label: string; href: string };
};

export type Series = {
  slug: string;
  gender: Gender;
  title: string; // "India women in South Africa"
  host: string; // host country
  flag: string;
  summary: string; // "1 Test, 3 ODIs, 3 T20Is"
  guideHref?: string; // a full T-CAZ guide for this series
  intro?: string;
  tips?: { title: string; text: string }[];
  matches: IntlMatch[];
  datesTbc?: boolean;
};

const traz = (path: string) => `https://www.t-raz.co.za${path}`;

export const intlSources = [
  { label: "Wikipedia — International cricket in 2026–27", url: "https://en.wikipedia.org/wiki/International_cricket_in_2026%E2%80%9327" },
  { label: "ESPNcricinfo — 2026/27 season", url: "https://www.espncricinfo.com/ci/engine/series/index.html?season=2026%2F27;view=season" },
];

// Travel notes for South African grounds that have no full T-CAZ guide yet.
export const extraSaVenues: Record<string, { name: string; city: string; note: string }> = {
  benoni: {
    name: "Willowmoore Park",
    city: "Benoni",
    note: "On Johannesburg's East Rand, about 30 minutes from OR Tambo airport. Stay near the airport, in Benoni or Boksburg, or in Johannesburg and drive in.",
  },
  potchefstroom: {
    name: "JB Marks Oval (Senwes Park)",
    city: "Potchefstroom",
    note: "A university town about 1½–2 hours' drive south-west of Johannesburg on the N12. Hire a car, or stay in town for back-to-back matches.",
  },
  kimberley: {
    name: "De Beers Diamond Oval",
    city: "Kimberley",
    note: "In the Northern Cape. Short flights from Johannesburg and Cape Town, or about 5 hours' drive from Johannesburg. Don't miss the Big Hole.",
  },
};

export const series: Series[] = [
  // ---------- Women ----------
  {
    slug: "india-women-in-south-africa",
    gender: "women",
    title: "India women in South Africa",
    host: "South Africa",
    flag: "🇿🇦",
    summary: "1 Test, 3 ODIs, 3 T20Is",
    intro:
      "A full tour over the holidays: a Test in Gqeberha, ODIs in Paarl, Cape Town and Bloemfontein, then T20Is on the Highveld after Christmas.",
    tips: [
      { title: "Cape Town base for the ODIs", text: "Paarl (16 Dec) and Newlands (19 Dec) are an hour apart — one base in Cape Town or the Winelands covers both." },
      { title: "Highveld T20Is", text: "Benoni and Potchefstroom are both an easy drive from Johannesburg — base yourself there for all three T20Is." },
      { title: "Holiday season", text: "Late December is peak travel in South Africa: book flights, hotels and car hire early." },
    ],
    matches: [
      { label: "Only Test", start: "2026-12-09", end: "2026-12-12", venue: "St George's Park", city: "Gqeberha", groundSlug: "st-georges-park-gqeberha" },
      { label: "1st ODI", start: "2026-12-16", venue: "Boland Park", city: "Paarl", groundSlug: "boland-park-paarl" },
      { label: "2nd ODI", start: "2026-12-19", venue: "Newlands", city: "Cape Town", groundSlug: "newlands-cape-town" },
      { label: "3rd ODI", start: "2026-12-22", venue: "Mangaung Oval", city: "Bloemfontein", groundSlug: "mangaung-oval-bloemfontein" },
      { label: "1st T20I", start: "2026-12-26", venue: "Willowmoore Park", city: "Benoni" },
      { label: "2nd T20I", start: "2026-12-29", venue: "JB Marks Oval", city: "Potchefstroom" },
      { label: "3rd T20I", start: "2026-12-30", venue: "JB Marks Oval", city: "Potchefstroom" },
    ],
  },
  {
    slug: "australia-women-in-south-africa",
    gender: "women",
    title: "Australia women in South Africa",
    host: "South Africa",
    flag: "🇿🇦",
    summary: "3 T20Is, 3 ODIs, 1 Test",
    intro:
      "The world champions tour from late March: T20Is inland, ODIs on the coast (Durban, Paarl, Gqeberha) and a Test at Buffalo Park.",
    tips: [
      { title: "Coastal road trip", text: "The ODIs and Test run Durban → Paarl → Gqeberha → KuGompo City (East London): the Garden Route between Gqeberha and Cape Town makes a great add-on." },
      { title: "Autumn weather", text: "Late March and April are mild and settled — good touring weather on the coast." },
    ],
    matches: [
      { label: "1st T20I", start: "2027-03-24", venue: "De Beers Diamond Oval", city: "Kimberley" },
      { label: "2nd T20I", start: "2027-03-27", venue: "Willowmoore Park", city: "Benoni" },
      { label: "3rd T20I", start: "2027-03-30", venue: "JB Marks Oval", city: "Potchefstroom" },
      { label: "1st ODI", start: "2027-04-03", venue: "Kingsmead", city: "Durban", groundSlug: "kingsmead-durban" },
      { label: "2nd ODI", start: "2027-04-07", venue: "Boland Park", city: "Paarl", groundSlug: "boland-park-paarl" },
      { label: "3rd ODI", start: "2027-04-10", venue: "St George's Park", city: "Gqeberha", groundSlug: "st-georges-park-gqeberha" },
      { label: "Only Test", start: "2027-04-15", end: "2027-04-18", venue: "Buffalo Park", city: "KuGompo City (East London)", groundSlug: "buffalo-park-kugompo" },
    ],
  },
  {
    slug: "pakistan-women-in-west-indies",
    gender: "women",
    title: "Pakistan women in the West Indies",
    host: "West Indies",
    flag: "🌴",
    summary: "3 T20Is, 3 ODIs",
    matches: [
      { label: "1st T20I", start: "2026-12-08", venue: "Windsor Park", city: "Roseau, Dominica" },
      { label: "2nd T20I", start: "2026-12-10", venue: "Windsor Park", city: "Roseau, Dominica" },
      { label: "3rd T20I", start: "2026-12-12", venue: "Windsor Park", city: "Roseau, Dominica" },
      { label: "1st ODI", start: "2026-12-15", venue: "Windsor Park", city: "Roseau, Dominica" },
      { label: "2nd ODI", start: "2026-12-17", venue: "Windsor Park", city: "Roseau, Dominica" },
      { label: "3rd ODI", start: "2026-12-20", venue: "Windsor Park", city: "Roseau, Dominica" },
    ],
  },
  {
    slug: "bangladesh-women-in-new-zealand",
    gender: "women",
    title: "Bangladesh women in New Zealand",
    host: "New Zealand",
    flag: "🇳🇿",
    summary: "3 T20Is, 3 ODIs",
    matches: [
      { label: "1st T20I", start: "2026-12-10", venue: "Saxton Oval", city: "Nelson" },
      { label: "2nd T20I", start: "2026-12-12", venue: "Saxton Oval", city: "Nelson" },
      { label: "3rd T20I", start: "2026-12-15", venue: "Basin Reserve", city: "Wellington" },
      { label: "1st ODI", start: "2026-12-18", venue: "Basin Reserve", city: "Wellington" },
      { label: "2nd ODI", start: "2026-12-21", venue: "Bay Oval", city: "Tauranga" },
      { label: "3rd ODI", start: "2026-12-23", venue: "Bay Oval", city: "Tauranga" },
    ],
  },
  {
    slug: "australia-women-in-sri-lanka",
    gender: "women",
    title: "Australia women in Sri Lanka",
    host: "Sri Lanka",
    flag: "🇱🇰",
    summary: "3 ODIs",
    matches: [
      { label: "1st ODI", start: "2026-12-15", venue: "Rangiri Dambulla Stadium", city: "Dambulla" },
      { label: "2nd ODI", start: "2026-12-18", venue: "Rangiri Dambulla Stadium", city: "Dambulla" },
      { label: "3rd ODI", start: "2026-12-20", venue: "Rangiri Dambulla Stadium", city: "Dambulla" },
    ],
  },
  {
    slug: "england-women-in-sri-lanka",
    gender: "women",
    title: "England women in Sri Lanka",
    host: "Sri Lanka",
    flag: "🇱🇰",
    summary: "3 T20Is, 3 ODIs",
    matches: [
      { label: "1st T20I", start: "2027-02-01", venue: "Pallekele Stadium", city: "Kandy" },
      { label: "2nd T20I", start: "2027-02-03", venue: "Pallekele Stadium", city: "Kandy" },
      { label: "3rd T20I", start: "2027-02-05", venue: "Pallekele Stadium", city: "Kandy" },
      { label: "1st ODI", start: "2027-03-04", venue: "Rangiri Dambulla Stadium", city: "Dambulla" },
      { label: "2nd ODI", start: "2027-03-06", venue: "Rangiri Dambulla Stadium", city: "Dambulla" },
      { label: "3rd ODI", start: "2027-03-08", venue: "Rangiri Dambulla Stadium", city: "Dambulla" },
    ],
  },

  // ---------- Men ----------
  {
    slug: "england-in-south-africa",
    gender: "men",
    title: "England in South Africa",
    host: "South Africa",
    flag: "🇿🇦",
    summary: "3 Tests, 3 ODIs",
    guideHref: "/england-tour-2026-27/",
    intro: "Boxing Day at Centurion and the New Year Test at Newlands — the big one this summer.",
    matches: [
      { label: "1st Test", start: "2026-12-17", end: "2026-12-21", venue: "Wanderers", city: "Johannesburg", groundSlug: "wanderers-johannesburg" },
      { label: "2nd Test", start: "2026-12-26", end: "2026-12-30", venue: "SuperSport Park", city: "Centurion", groundSlug: "supersport-park-centurion" },
      { label: "3rd Test", start: "2027-01-03", end: "2027-01-07", venue: "Newlands", city: "Cape Town", groundSlug: "newlands-cape-town" },
      { label: "1st ODI", start: "2027-01-10", venue: "Boland Park", city: "Paarl", groundSlug: "boland-park-paarl" },
      { label: "2nd ODI", start: "2027-01-13", venue: "Mangaung Oval", city: "Bloemfontein", groundSlug: "mangaung-oval-bloemfontein" },
      { label: "3rd ODI", start: "2027-01-15", venue: "Mangaung Oval", city: "Bloemfontein", groundSlug: "mangaung-oval-bloemfontein" },
    ],
  },
  {
    slug: "new-zealand-in-australia",
    gender: "men",
    title: "New Zealand in Australia",
    host: "Australia",
    flag: "🇦🇺",
    summary: "4 Tests",
    intro: "Perth, Adelaide, the Boxing Day Test at the MCG and the New Year Test at the SCG.",
    matches: [
      { label: "1st Test", start: "2026-12-09", end: "2026-12-13", venue: "Optus Stadium", city: "Perth", link: { label: "T-RAZ stadium guide", href: traz("/stadiums/perth-stadium/") } },
      { label: "2nd Test", start: "2026-12-17", end: "2026-12-21", venue: "Adelaide Oval", city: "Adelaide", link: { label: "T-RAZ stadium guide", href: traz("/stadiums/adelaide-oval/") } },
      { label: "3rd Test", start: "2026-12-26", end: "2026-12-30", venue: "MCG", city: "Melbourne", link: { label: "T-RAZ Melbourne guide", href: traz("/cities/melbourne/") } },
      { label: "4th Test", start: "2027-01-04", end: "2027-01-08", venue: "SCG", city: "Sydney", link: { label: "T-RAZ Sydney guide", href: traz("/cities/sydney/") } },
    ],
  },
  {
    slug: "sri-lanka-in-india",
    gender: "men",
    title: "Sri Lanka in India",
    host: "India",
    flag: "🇮🇳",
    summary: "3 ODIs, 3 T20Is",
    matches: [
      { label: "1st ODI", start: "2026-12-13", venue: "ACA–VDCA Stadium", city: "Visakhapatnam" },
      { label: "2nd ODI", start: "2026-12-16", venue: "M. Chinnaswamy Stadium", city: "Bengaluru", groundSlug: "chinnaswamy-bengaluru" },
      { label: "3rd ODI", start: "2026-12-19", venue: "Narendra Modi Stadium", city: "Ahmedabad", groundSlug: "narendra-modi-ahmedabad" },
      { label: "1st T20I", start: "2026-12-22", venue: "Niranjan Shah Stadium", city: "Rajkot" },
      { label: "2nd T20I", start: "2026-12-24", venue: "Barabati Stadium", city: "Cuttack" },
      { label: "3rd T20I", start: "2026-12-27", venue: "MCA Stadium", city: "Pune" },
    ],
  },
  {
    slug: "zimbabwe-in-india",
    gender: "men",
    title: "Zimbabwe in India",
    host: "India",
    flag: "🇮🇳",
    summary: "3 ODIs",
    matches: [
      { label: "1st ODI", start: "2027-01-03", venue: "Eden Gardens", city: "Kolkata", groundSlug: "eden-gardens-kolkata" },
      { label: "2nd ODI", start: "2027-01-06", venue: "Rajiv Gandhi Stadium", city: "Hyderabad", groundSlug: "rajiv-gandhi-hyderabad" },
      { label: "3rd ODI", start: "2027-01-09", venue: "Wankhede Stadium", city: "Mumbai", groundSlug: "wankhede-mumbai" },
    ],
  },
  {
    slug: "sri-lanka-in-new-zealand",
    gender: "men",
    title: "Sri Lanka in New Zealand",
    host: "New Zealand",
    flag: "🇳🇿",
    summary: "3 ODIs, 3 T20Is, 2 Tests",
    matches: [
      { label: "1st ODI", start: "2027-01-16", venue: "McLean Park", city: "Napier" },
      { label: "2nd ODI", start: "2027-01-19", venue: "Basin Reserve", city: "Wellington" },
      { label: "3rd ODI", start: "2027-01-22", venue: "University Oval", city: "Dunedin" },
      { label: "1st T20I", start: "2027-01-26", venue: "Hagley Oval", city: "Christchurch" },
      { label: "2nd T20I", start: "2027-01-29", venue: "Saxton Oval", city: "Nelson" },
      { label: "3rd T20I", start: "2027-01-31", venue: "Saxton Oval", city: "Nelson" },
      { label: "1st Test", start: "2027-02-04", end: "2027-02-08", venue: "Bay Oval", city: "Tauranga" },
      { label: "2nd Test", start: "2027-02-12", end: "2027-02-16", venue: "Seddon Park", city: "Hamilton" },
    ],
  },
  {
    slug: "ireland-in-pakistan",
    gender: "men",
    title: "Ireland in Pakistan",
    host: "Pakistan",
    flag: "🇵🇰",
    summary: "3 ODIs",
    matches: [
      { label: "1st ODI", start: "2027-01-20", venue: "Gaddafi Stadium", city: "Lahore" },
      { label: "2nd ODI", start: "2027-01-22", venue: "Gaddafi Stadium", city: "Lahore" },
      { label: "3rd ODI", start: "2027-01-24", venue: "Gaddafi Stadium", city: "Lahore" },
    ],
  },
  {
    slug: "australia-in-india",
    gender: "men",
    title: "Australia in India",
    host: "India",
    flag: "🇮🇳",
    summary: "5 Tests",
    intro: "A five-Test series across India, finishing at the world's biggest cricket stadium in Ahmedabad.",
    matches: [
      { label: "1st Test", start: "2027-01-21", end: "2027-01-25", venue: "VCA Stadium", city: "Nagpur" },
      { label: "2nd Test", start: "2027-01-29", end: "2027-02-02", venue: "MA Chidambaram Stadium (Chepauk)", city: "Chennai", groundSlug: "chepauk-chennai" },
      { label: "3rd Test", start: "2027-02-11", end: "2027-02-15", venue: "ACA Stadium", city: "Guwahati" },
      { label: "4th Test", start: "2027-02-19", end: "2027-02-23", venue: "JSCA Stadium", city: "Ranchi" },
      { label: "5th Test", start: "2027-02-27", end: "2027-03-03", venue: "Narendra Modi Stadium", city: "Ahmedabad", groundSlug: "narendra-modi-ahmedabad" },
    ],
  },
  {
    slug: "england-in-bangladesh",
    gender: "men",
    title: "England in Bangladesh",
    host: "Bangladesh",
    flag: "🇧🇩",
    summary: "2 Tests",
    matches: [
      { label: "1st Test", start: "2027-02-14", end: "2027-02-18", venue: "Sher-e-Bangla Stadium", city: "Dhaka" },
      { label: "2nd Test", start: "2027-02-22", end: "2027-02-26", venue: "Sylhet International Stadium", city: "Sylhet" },
    ],
  },
  {
    slug: "south-africa-in-sri-lanka",
    gender: "men",
    title: "South Africa in Sri Lanka",
    host: "Sri Lanka",
    flag: "🇱🇰",
    summary: "2 Tests",
    datesTbc: true,
    intro: "The Proteas tour Sri Lanka in February 2027. Dates and venues are still to be announced.",
    matches: [],
  },
];

export function seriesFor(gender: Gender) {
  return series.filter((s) => s.gender === gender);
}

export function seriesStart(s: Series) {
  return s.matches[0]?.start;
}

export function seriesEnd(s: Series) {
  const last = s.matches[s.matches.length - 1];
  return last ? last.end ?? last.start : undefined;
}

const fmt = (iso: string, withYear = false) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    ...(withYear ? { year: "numeric" } : {}),
    timeZone: "UTC",
  });

export function matchDates(m: IntlMatch) {
  if (!m.end) return fmt(m.start);
  const [a, b] = [fmt(m.start), fmt(m.end)];
  const [da, ma] = a.split(" ");
  const [db, mb] = b.split(" ");
  return ma === mb ? `${da}–${db} ${mb}` : `${a} – ${b}`;
}

export function seriesDates(s: Series) {
  const a = seriesStart(s);
  const b = seriesEnd(s);
  if (!a || !b) return "February 2027 · dates to be announced";
  return `${fmt(a, true)} – ${fmt(b, true)}`;
}

// All international matches (men's & women's) at one T-CAZ ground,
// except England's tour, which has its own block on the ground pages.
export function intlMatchesAt(groundSlug: string) {
  return series
    .filter((s) => s.slug !== "england-in-south-africa")
    .flatMap((s) => s.matches.filter((m) => m.groundSlug === groundSlug).map((m) => ({ series: s, match: m })));
}

export function venueNote(city: string) {
  const key = city.toLowerCase();
  return Object.values(extraSaVenues).find((v) => v.city.toLowerCase() === key)?.note;
}

// ---------- Upcoming competitions (listed only; no full guide yet unless href) ----------
// Source: Wikipedia tournament pages, checked 9 December 2026.

export type Competition = {
  gender: Gender;
  name: string;
  flag: string;
  start: string;
  end: string;
  where: string;
  text: string;
  href?: string; // T-CAZ guide, if there is one
  datesLabel?: string; // when dates are not confirmed
};

export const competitions: Competition[] = [
  // Women
  { gender: "women", name: "Women's Premier League (WPL)", flag: "🇮🇳", start: "2027-01-14", end: "2027-02-07", where: "Mumbai & Vadodara, India", text: "India's women's T20 league: five franchises, with matches at the Wankhede and the BCA Stadium in Vadodara." },
  { gender: "women", name: "ICC Under-19 Women's T20 World Cup", flag: "🇧🇩", start: "2027-01-21", end: "2027-02-06", where: "Bangladesh & Nepal", text: "16 teams. Venues in Chattogram and Sylhet (Bangladesh) and Kirtipur and Mulpani near Kathmandu (Nepal)." },
  { gender: "women", name: "ICC Women's Champions Trophy", flag: "🇮🇳", start: "2027-02-14", end: "2027-02-28", where: "Mumbai & Vadodara, India", text: "The first edition: six teams, T20 format, at the Brabourne Stadium in Mumbai and the BCA Stadium in Vadodara." },
  { gender: "women", name: "The Hundred (women's competition)", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", start: "2027-08-03", end: "2027-08-29", where: "England & Wales", text: "Double-headers with the men at eight grounds, with semi-finals on 27–28 August and the Final on 29 August.", href: "/the-hundred/" },
  // Men
  { gender: "men", name: "ILT20 (International League T20)", flag: "🇦🇪", start: "2026-11-22", end: "2026-12-20", where: "Dubai, Abu Dhabi & Sharjah, UAE", text: "The UAE's T20 league, moved earlier this season to avoid clashing with SA20." },
  { gender: "men", name: "Big Bash League", flag: "🇦🇺", start: "2026-12-12", end: "2027-01-26", where: "Australia", text: "Australia's summer T20 league at the MCG, SCG, Adelaide Oval, Optus Stadium and more.", href: "/big-bash/" },
  { gender: "men", name: "SA20", flag: "🇿🇦", start: "2027-01-17", end: "2027-02-21", where: "South Africa", text: "All six franchises and every match, with the Final at Newlands.", href: "/sa20/" },
  { gender: "men", name: "ICC Men's Cricket World Cup Qualifier", flag: "🇿🇦", start: "2027-02-26", end: "2027-03-21", where: "Benoni & Potchefstroom (South Africa), Windhoek (Namibia)", text: "Ten teams play for the last four places at the 2027 World Cup, at Willowmoore Park, JB Marks Oval and the Namibia Cricket Ground." },
  { gender: "men", name: "Pakistan Super League (PSL)", flag: "🇵🇰", start: "2027-03-18", end: "2027-05-02", where: "Pakistan", text: "Eight franchises in Pakistan's T20 league." },
  { gender: "men", name: "IPL 2027", flag: "🇮🇳", start: "2027-03-20", end: "2027-05-31", datesLabel: "Late March – May 2027 (to be confirmed)", where: "India", text: "Expected late March to late May; dates and fixtures not announced yet. Our guide covers all ten franchise cities.", href: "/ipl/" },
  { gender: "men", name: "The Hundred (men's competition)", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", start: "2027-08-03", end: "2027-08-29", where: "England & Wales", text: "Eight teams at Lord's, The Oval, Old Trafford and more; fixtures due in January.", href: "/the-hundred/" },
  { gender: "men", name: "ICC Men's Cricket World Cup 2027", flag: "🇿🇦", start: "2027-10-02", end: "2027-11-21", where: "South Africa, Zimbabwe & Namibia", text: "14 teams, 57 matches, 12 grounds.", href: "/world-cup-2027/" },
];

export function competitionDates(c: Competition) {
  if (c.datesLabel) return c.datesLabel;
  return `${fmt(c.start, true)} – ${fmt(c.end, true)}`;
}

// The two teams in a series, e.g. "India women in South Africa" -> ["India", "South Africa"].
export function seriesTeams(s: Series): [string, string] {
  const visitor = s.title.split(" in ")[0].replace(/ women$/, "");
  return [visitor, s.host];
}
