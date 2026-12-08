// =====================================================
// T-CAZ — BETWAY SA20 SEASON 5 (2027)
// Full fixture list from the official SA20 Season 5 fixtures
// poster (sa20.co.za). Times are SAST (UTC+2). The home team is
// listed first.
// =====================================================

export const sa20Sources = [
  {
    label: "SA20 — Season 5 fixtures (official poster)",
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

export type Franchise = { code: string; name: string; city: string; groundSlug: string };

export const franchises: Franchise[] = [
  { code: "MICT", name: "MI Cape Town", city: "Cape Town", groundSlug: "newlands-cape-town" },
  { code: "PR", name: "Paarl Royals", city: "Paarl", groundSlug: "boland-park-paarl" },
  { code: "JSK", name: "Joburg Super Kings", city: "Johannesburg", groundSlug: "wanderers-johannesburg" },
  { code: "PC", name: "Pretoria Capitals", city: "Centurion", groundSlug: "supersport-park-centurion" },
  { code: "DSG", name: "Durban's Super Giants", city: "Durban", groundSlug: "kingsmead-durban" },
  { code: "SEC", name: "Sunrisers Eastern Cape", city: "Gqeberha", groundSlug: "st-georges-park-gqeberha" },
];

export function franchiseAt(groundSlug: string) {
  return franchises.find((f) => f.groundSlug === groundSlug);
}

export type Sa20Match = { home: string; away: string; start: string }; // start = SAST

// Home team first; the match is at the home team's ground.
export const sa20Fixtures: Sa20Match[] = [
  { home: "SEC", away: "PC", start: "2027-01-17T15:30" },
  { home: "PR", away: "JSK", start: "2027-01-18T17:30" },
  { home: "PC", away: "DSG", start: "2027-01-19T17:30" },
  { home: "MICT", away: "JSK", start: "2027-01-20T17:30" },
  { home: "DSG", away: "SEC", start: "2027-01-21T17:30" },
  { home: "MICT", away: "PR", start: "2027-01-22T17:30" },
  { home: "DSG", away: "PC", start: "2027-01-23T13:00" },
  { home: "JSK", away: "SEC", start: "2027-01-23T17:30" },
  { home: "PR", away: "MICT", start: "2027-01-24T15:30" },
  { home: "PC", away: "SEC", start: "2027-01-26T17:30" },
  { home: "DSG", away: "PR", start: "2027-01-27T17:30" },
  { home: "SEC", away: "JSK", start: "2027-01-28T17:30" },
  { home: "PR", away: "PC", start: "2027-01-29T17:30" },
  { home: "SEC", away: "MICT", start: "2027-01-30T13:00" },
  { home: "JSK", away: "DSG", start: "2027-01-30T17:30" },
  { home: "PC", away: "PR", start: "2027-01-31T15:30" },
  { home: "MICT", away: "DSG", start: "2027-02-02T17:30" },
  { home: "JSK", away: "PR", start: "2027-02-03T17:30" },
  { home: "MICT", away: "SEC", start: "2027-02-04T17:30" },
  { home: "PC", away: "JSK", start: "2027-02-05T17:30" },
  { home: "DSG", away: "MICT", start: "2027-02-06T13:00" },
  { home: "PR", away: "SEC", start: "2027-02-06T17:30" },
  { home: "JSK", away: "PC", start: "2027-02-07T15:30" },
  { home: "SEC", away: "DSG", start: "2027-02-09T17:30" },
  { home: "JSK", away: "MICT", start: "2027-02-10T17:30" },
  { home: "PR", away: "DSG", start: "2027-02-11T17:30" },
  { home: "PC", away: "MICT", start: "2027-02-12T17:30" },
  { home: "DSG", away: "JSK", start: "2027-02-13T13:00" },
  { home: "SEC", away: "PR", start: "2027-02-13T17:30" },
  { home: "MICT", away: "PC", start: "2027-02-14T15:30" },
];

export const sa20Playoffs = [
  { stage: "Qualifier 1", start: "2027-02-16T17:30", groundSlug: "boland-park-paarl" },
  { stage: "Eliminator", start: "2027-02-17T17:30", groundSlug: "wanderers-johannesburg" },
  { stage: "Qualifier 2", start: "2027-02-19T17:30", groundSlug: "wanderers-johannesburg" },
  { stage: "Final", start: "2027-02-21T15:30", groundSlug: "newlands-cape-town" },
];

export function franchise(code: string) {
  return franchises.find((f) => f.code === code)!;
}

// "Sun 17 Jan" and times for SA, UK and India from a SAST start.
export function sa20When(start: string) {
  const d = new Date(`${start}:00+02:00`);
  const t = (tz: string) => d.toLocaleTimeString("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit" });
  return {
    day: d.toLocaleDateString("en-GB", { timeZone: "Africa/Johannesburg", weekday: "short", day: "numeric", month: "short" }),
    sa: t("Africa/Johannesburg"),
    uk: t("Europe/London"),
    india: t("Asia/Kolkata"),
  };
}
