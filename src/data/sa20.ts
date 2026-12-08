// =====================================================
// T-CAZ — BETWAY SA20 SEASON 5 (2027)
// Dates, opener and playoff venues from the SA20 fixtures
// announcement (see `sa20Sources`). Add the full league-stage
// fixture list only after checking it against sa20.co.za.
// =====================================================

export const sa20Sources = [
  {
    label: "SA20 — Season 5 fixtures announced",
    url: "https://www.sa20.co.za/news/betway-sa20-season-5-fixtures-announced",
  },
];

export const sa20 = {
  name: "Betway SA20",
  season: "Season 5",
  datesLabel: "17 January – 21 February 2027",
  teams: 6,
  officialUrl: "https://www.sa20.co.za",
};

export type Franchise = { name: string; city: string; groundSlug: string };

export const franchises: Franchise[] = [
  { name: "MI Cape Town", city: "Cape Town", groundSlug: "newlands-cape-town" },
  { name: "Paarl Royals", city: "Paarl", groundSlug: "boland-park-paarl" },
  { name: "Joburg Super Kings", city: "Johannesburg", groundSlug: "wanderers-johannesburg" },
  { name: "Pretoria Capitals", city: "Centurion", groundSlug: "supersport-park-centurion" },
  { name: "Durban's Super Giants", city: "Durban", groundSlug: "kingsmead-durban" },
  { name: "Sunrisers Eastern Cape", city: "Gqeberha", groundSlug: "st-georges-park-gqeberha" },
];

export function franchiseAt(groundSlug: string) {
  return franchises.find((f) => f.groundSlug === groundSlug);
}

export const sa20KeyFixtures = [
  { date: "2027-01-17", match: "Sunrisers Eastern Cape v Pretoria Capitals", groundSlug: "st-georges-park-gqeberha", note: "Opening match — rematch of the Season 4 final" },
  { date: "2027-02-17", match: "Eliminator", groundSlug: "wanderers-johannesburg" },
  { date: "2027-02-19", match: "Qualifier 2", groundSlug: "wanderers-johannesburg" },
  { date: "2027-02-21", match: "The Final", groundSlug: "newlands-cape-town" },
];
